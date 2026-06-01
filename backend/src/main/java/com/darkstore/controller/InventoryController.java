package com.darkstore.controller;

import com.darkstore.entity.Inventory;
import com.darkstore.service.InventoryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/inventory")
public class InventoryController {

    @Autowired
    private InventoryService inventoryService;

    @GetMapping
    public ResponseEntity<List<Inventory>> getAllInventory() {
        return ResponseEntity.ok(inventoryService.getAllInventory());
    }

    @GetMapping("/{productId}")
    public ResponseEntity<Inventory> getInventoryByProductId(@PathVariable Long productId) {
        return ResponseEntity.ok(inventoryService.getInventoryByProductId(productId));
    }

    @PostMapping("/stock-in/{productId}")
    public ResponseEntity<Inventory> stockIn(@PathVariable Long productId, @RequestBody Map<String, Object> payload) {
        int quantity = (Integer) payload.get("quantity");
        String remarks = (String) payload.getOrDefault("remarks", "Stock In");
        return ResponseEntity.ok(inventoryService.updateStock(productId, quantity, "IN", remarks));
    }

    @PostMapping("/stock-out/{productId}")
    public ResponseEntity<Inventory> stockOut(@PathVariable Long productId, @RequestBody Map<String, Object> payload) {
        int quantity = (Integer) payload.get("quantity");
        String remarks = (String) payload.getOrDefault("remarks", "Stock Out");
        return ResponseEntity.ok(inventoryService.updateStock(productId, -quantity, "OUT", remarks));
    }
}
