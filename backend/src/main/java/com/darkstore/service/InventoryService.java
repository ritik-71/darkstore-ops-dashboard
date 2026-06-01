package com.darkstore.service;

import com.darkstore.entity.Inventory;
import com.darkstore.entity.StockMovement;
import com.darkstore.entity.Product;
import com.darkstore.repository.InventoryRepository;
import com.darkstore.repository.StockMovementRepository;
import com.darkstore.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class InventoryService {

    @Autowired
    private InventoryRepository inventoryRepository;

    @Autowired
    private StockMovementRepository stockMovementRepository;
    
    @Autowired
    private ProductRepository productRepository;

    public List<Inventory> getAllInventory() {
        return inventoryRepository.findAll();
    }

    public Inventory getInventoryByProductId(Long productId) {
        return inventoryRepository.findByProductId(productId)
                .orElseThrow(() -> new RuntimeException("Inventory not found for product id: " + productId));
    }

    @Transactional
    public Inventory updateStock(Long productId, int quantityChange, String type, String remarks) {
        Inventory inventory = inventoryRepository.findByProductId(productId)
                .orElseGet(() -> {
                    Inventory newInv = new Inventory();
                    Product product = productRepository.findById(productId)
                            .orElseThrow(() -> new RuntimeException("Product not found"));
                    newInv.setProduct(product);
                    newInv.setQuantity(0);
                    return newInv;
                });

        int newQuantity = inventory.getQuantity() + quantityChange;
        if (newQuantity < 0) {
            throw new RuntimeException("Insufficient stock");
        }
        
        inventory.setQuantity(newQuantity);
        Inventory savedInventory = inventoryRepository.save(inventory);

        StockMovement movement = new StockMovement();
        movement.setProduct(inventory.getProduct());
        movement.setType(type); // IN, OUT
        movement.setQuantity(Math.abs(quantityChange));
        movement.setRemarks(remarks);
        stockMovementRepository.save(movement);

        return savedInventory;
    }
}
