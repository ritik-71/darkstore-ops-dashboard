# System Architecture

```mermaid
graph TD
    Client[React 19 Vite Client] --> |REST API + JWT| LB[API Gateway / Spring Boot Controller]
    
    subgraph Spring Boot Backend
        LB --> Security[Spring Security JWT Filter]
        Security --> ControllerLayer[Controllers]
        
        ControllerLayer --> DashboardCtrl[DashboardController]
        ControllerLayer --> AuthCtrl[AuthController]
        ControllerLayer --> ProductCtrl[ProductController]
        ControllerLayer --> InvCtrl[InventoryController]
        ControllerLayer --> OrderCtrl[OrderController]
        
        DashboardCtrl --> ServiceLayer[Service Layer]
        AuthCtrl --> ServiceLayer
        ProductCtrl --> ServiceLayer
        InvCtrl --> ServiceLayer
        OrderCtrl --> ServiceLayer
        
        ServiceLayer --> RepositoryLayer[Spring Data JPA Repositories]
    end
    
    RepositoryLayer --> DB[(MySQL Database)]
```
