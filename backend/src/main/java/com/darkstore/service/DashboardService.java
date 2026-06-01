package com.darkstore.service;

import com.darkstore.entity.Inventory;
import com.darkstore.entity.Order;
import com.darkstore.repository.InventoryRepository;
import com.darkstore.repository.OrderRepository;
import com.darkstore.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class DashboardService {

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private InventoryRepository inventoryRepository;

    @Autowired
    private OrderRepository orderRepository;

    public Map<String, Object> getDashboardKpis() {
        Map<String, Object> kpis = new HashMap<>();
        
        long totalProducts = productRepository.count();
        kpis.put("totalProducts", totalProducts);

        List<Inventory> allInventory = inventoryRepository.findAll();
        BigDecimal totalInventoryValue = allInventory.stream()
                .map(inv -> inv.getProduct().getCostPrice().multiply(new BigDecimal(inv.getQuantity())))
                .reduce(BigDecimal.ZERO, BigDecimal::add);
        kpis.put("totalInventoryValue", totalInventoryValue);

        List<Order> allOrders = orderRepository.findAll();
        kpis.put("totalOrders", allOrders.size());

        long fulfilledOrders = allOrders.stream().filter(o -> "DELIVERED".equals(o.getStatus())).count();
        long pendingOrders = allOrders.stream().filter(o -> "PENDING".equals(o.getStatus())).count();
        kpis.put("fulfilledOrders", fulfilledOrders);
        kpis.put("pendingOrders", pendingOrders);

        BigDecimal revenue = allOrders.stream()
                .filter(o -> !"CANCELLED".equals(o.getStatus()))
                .map(Order::getTotalAmount)
                .reduce(BigDecimal.ZERO, BigDecimal::add);
        kpis.put("revenue", revenue);
        
        long lowStockItems = allInventory.stream()
                .filter(inv -> inv.getQuantity() <= inv.getProduct().getReorderLevel())
                .count();
        kpis.put("lowStockItems", lowStockItems);

        return kpis;
    }
}
