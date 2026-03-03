# 🚛 Trucking Inventory

A modern inventory management system for trucking operations. Built with React and Node.js.

![UI Preview](https://via.placeholder.com/800x400/4f46e5/ffffff?text=Trucking+Inventory+UI)

## ✨ Features

- **Modern UI/UX** — Clean, responsive design with card-based layout
- **Search & Filter** — Quickly find items by name or location
- **Smart Sorting** — Sort by name, quantity, or category
- **Visual Stock Indicators** — Color-coded stock levels with progress bars
- **Low Stock Alerts** — Automatic warnings when inventory runs low
- **Category Management** — Organize items by parts, fluids, tools, and more
- **Fully Responsive** — Works on desktop, tablet, and mobile

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ and npm

### Backend Setup
```bash
cd backend
npm install
npm start
# API runs on http://localhost:3001
```

### Frontend Setup
```bash
cd frontend
npm install
npm start
# App runs on http://localhost:3000
```

## 📁 Project Structure

```
trucking-inventory/
├── backend/              # Node.js/Express API
│   ├── server.js
│   └── package.json
└── frontend/             # React app
    ├── public/
    │   └── index.html
    └── src/
        ├── App.js        # Main app component
        ├── App.css       # Modern styling
        └── index.js
```

## 🎨 UI Improvements (Latest Update)

### Design System
- **Color Palette:** Professional indigo primary with semantic colors (success, warning, danger)
- **Typography:** Inter font family for modern readability
- **Shadows & Depth:** Subtle shadows for visual hierarchy
- **Rounded Corners:** Consistent 8-16px border radius throughout

### New Components
- **Card Layout:** Grid-based inventory cards instead of tables
- **Stock Progress Bars:** Visual representation of stock levels
- **Stats Dashboard:** Overview cards with icons and animations
- **Search & Filter Bar:** Combined search with category filter and sorting
- **Enhanced Modal:** Improved form layout with better UX

### Interactive Features
- Hover effects on all interactive elements
- Smooth animations and transitions
- Loading spinner during data fetch
- Empty state when no items match filters
- Pulse animation on low stock alerts

## 🔧 Environment Variables

Create a `.env` file in the frontend directory:

```env
REACT_APP_API_URL=http://localhost:3001/api
```

## 🛠️ API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/inventory` | Get all items |
| POST | `/api/inventory` | Create new item |
| PUT | `/api/inventory/:id` | Update item |
| DELETE | `/api/inventory/:id` | Delete item |

## 📱 Screenshots

### Dashboard View
- Stats cards showing total items, low stock alerts, and in-stock count
- Search and filter controls
- Responsive grid of inventory cards

### Item Card
- Category badge with color coding
- Stock level progress bar
- Location and minimum stock info
- Quick edit/delete actions

### Add/Edit Modal
- Clean form layout with grouped fields
- Category dropdown
- Number inputs for quantity and alerts

## 📝 Data Schema

```json
{
  "id": 1,
  "name": "Brake Pads",
  "category": "Parts",
  "quantity": 24,
  "unit": "sets",
  "location": "Warehouse A",
  "minStock": 10
}
```

## 🐛 Troubleshooting

**CORS errors?** Make sure the backend is running and CORS is properly configured.

**Port conflicts?** Change ports in the respective configuration files.

## 📄 License

MIT License — feel free to use for your trucking business!

---

Built with ❤️ for the trucking industry
