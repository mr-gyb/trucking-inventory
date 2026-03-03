# Trucking Inventory Backend

Node.js/Express API for inventory management.

## Setup

```bash
cd backend
npm install
npm start
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/health | Health check |
| GET | /api/inventory | List all items |
| GET | /api/inventory/:id | Get single item |
| POST | /api/inventory | Create item |
| PUT | /api/inventory/:id | Update item |
| DELETE | /api/inventory/:id | Delete item |
| GET | /api/inventory/low-stock | Get low stock alerts |

## Data Model

```json
{
  "id": "uuid",
  "name": "Item Name",
  "category": "Parts|Fluids|Tools|Other",
  "quantity": 10,
  "unit": "units|sets|pairs|gallons",
  "location": "Warehouse A",
  "minStock": 5,
  "lastUpdated": "2024-01-01T00:00:00Z"
}
```
