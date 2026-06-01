package com.darkstore;

import com.darkstore.entity.*;
import com.darkstore.repository.*;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Component
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final CategoryRepository categoryRepository;
    private final SupplierRepository supplierRepository;
    private final ProductRepository productRepository;
    private final InventoryRepository inventoryRepository;
    private final PasswordEncoder passwordEncoder;

    public DataInitializer(UserRepository userRepository, RoleRepository roleRepository,
                           CategoryRepository categoryRepository, SupplierRepository supplierRepository,
                           ProductRepository productRepository, InventoryRepository inventoryRepository,
                           PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.roleRepository = roleRepository;
        this.categoryRepository = categoryRepository;
        this.supplierRepository = supplierRepository;
        this.productRepository = productRepository;
        this.inventoryRepository = inventoryRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) throws Exception {
        if (roleRepository.count() == 0) {
            Role adminRole = new Role();
            adminRole.setName("ADMIN");
            roleRepository.save(adminRole);

            Role managerRole = new Role();
            managerRole.setName("MANAGER");
            roleRepository.save(managerRole);

            Role staffRole = new Role();
            staffRole.setName("STAFF");
            roleRepository.save(staffRole);
        }

        if (userRepository.count() == 0) {
            Role adminRole = roleRepository.findByName("ADMIN").orElseThrow();
            User admin = new User();
            admin.setEmail("admin@darkstore.com");
            admin.setPassword(passwordEncoder.encode("Admin@123"));
            admin.setRole(adminRole);
            userRepository.save(admin);

            Role managerRole = roleRepository.findByName("MANAGER").orElseThrow();
            User manager = new User();
            manager.setEmail("manager@darkstore.com");
            manager.setPassword(passwordEncoder.encode("Manager@123"));
            manager.setRole(managerRole);
            userRepository.save(manager);

            Role staffRole = roleRepository.findByName("STAFF").orElseThrow();
            User staff = new User();
            staff.setEmail("staff@darkstore.com");
            staff.setPassword(passwordEncoder.encode("Staff@123"));
            staff.setRole(staffRole);
            userRepository.save(staff);
        }

        if (categoryRepository.count() == 0) {
            String[] catNames = {"Groceries", "Beverages", "Snacks", "Dairy", "Personal Care", "Cleaning", "Electronics", "Stationery", "Frozen", "Bakery"};
            List<Category> categories = new ArrayList<>();
            for (String name : catNames) {
                Category c = new Category();
                c.setName(name);
                c.setDescription(name + " items");
                categories.add(categoryRepository.save(c));
            }

            Supplier s = new Supplier();
            s.setName("Global Wholesale");
            s.setContactEmail("supply@global.com");
            s.setContactPhone("1234567890");
            s = supplierRepository.save(s);

            for (int i = 1; i <= 50; i++) {
                Product p = new Product();
                p.setSkuCode("SKU-100" + i);
                p.setName("Product " + i);
                p.setCategory(categories.get(i % 10));
                p.setSupplier(s);
                p.setCostPrice(new BigDecimal(10 + (i % 5)));
                p.setSellingPrice(new BigDecimal(15 + (i % 5)));
                p.setReorderLevel(10);
                p = productRepository.save(p);

                Inventory inv = new Inventory();
                inv.setProduct(p);
                inv.setQuantity(50 + (i % 50));
                inv.setLocation("Aisle " + (i % 5 + 1));
                inventoryRepository.save(inv);
            }
        }
    }
}
