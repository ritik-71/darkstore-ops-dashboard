# ER Diagram

```mermaid
erDiagram
    USERS ||--o{ ROLES : "has"
    USERS {
        Long id
        String email
        String password
        Long role_id
    }
    ROLES {
        Long id
        String name
    }
    CATEGORIES ||--o{ PRODUCTS : "contains"
    CATEGORIES {
        Long id
        String name
    }
    SUPPLIERS ||--o{ PRODUCTS : "supplies"
    SUPPLIERS {
        Long id
        String name
    }
    PRODUCTS ||--|| INVENTORY : "tracked in"
    PRODUCTS {
        Long id
        String sku_code
        String name
        Long category_id
        Long supplier_id
    }
    INVENTORY {
        Long id
        Long product_id
        Integer quantity
    }
    ORDERS ||--o{ ORDER_ITEMS : "contains"
    ORDERS {
        Long id
        String order_number
        String status
    }
    ORDER_ITEMS {
        Long id
        Long order_id
        Long product_id
        Integer quantity
    }
    PRODUCTS ||--o{ ORDER_ITEMS : "sold as"
```
