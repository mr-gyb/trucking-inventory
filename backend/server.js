const express = require('express');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// In-memory inventory storage (replace with database in production)
let inventory = [
  { id: '1', name: 'Truck Tires (Set)', category: 'Parts', quantity: 12, unit: 'sets', location: 'Warehouse A', minStock: 5, lastUpdated: new Date().toISOString() },
  { id: '2', name: 'Engine Oil (15W-40)', category: 'Fluids', quantity: 48, unit: 'gallons', location: 'Warehouse A', minStock: 20, lastUpdated: new Date().toISOString() },
  { id: '3', name: 'Brake Pads', category: 'Parts', quantity: 8, unit: 'pairs', location: 'Warehouse B', minStock: 10, lastUpdated: new Date().toISOString() },
];

// GET all inventory items
app.get('/api/inventory', (req, res) => {
  res.json(inventory);
});

// GET single inventory item
app.get('/api/inventory/:id', (req, res) => {
  const item = inventory.find(i => i.id === req.params.id);
  if (!item) return res.status(404).json({ error: 'Item not found' });
  res.json(item);
});

// POST create new inventory item
app.post('/api/inventory', (req, res) => {
  const { name, category, quantity, unit, location, minStock } = req.body;
  
  if (!name || quantity === undefined) {
    return res.status(400).json({ error: 'Name and quantity are required' });
  }

  const newItem = {
    id: uuidv4(),
    name,
    category: category || 'Uncategorized',
    quantity: parseInt(quantity) || 0,
    unit: unit || 'units',
    location: location || 'Unknown',
    minStock: parseInt(minStock) || 0,
    lastUpdated: new Date().toISOString()
  };

  inventory.push(newItem);
  res.status(201).json(newItem);
});

// PUT update inventory item
app.put('/api/inventory/:id', (req, res) => {
  const index = inventory.findIndex(i => i.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: 'Item not found' });

  const { name, category, quantity, unit, location, minStock } = req.body;
  
  inventory[index] = {
    ...inventory[index],
    name: name || inventory[index].name,
    category: category || inventory[index].category,
    quantity: quantity !== undefined ? parseInt(quantity) : inventory[index].quantity,
    unit: unit || inventory[index].unit,
    location: location || inventory[index].location,
    minStock: minStock !== undefined ? parseInt(minStock) : inventory[index].minStock,
    lastUpdated: new Date().toISOString()
  };

  res.json(inventory[index]);
});

// DELETE inventory item
app.delete('/api/inventory/:id', (req, res) => {
  const index = inventory.findIndex(i => i.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: 'Item not found' });

  inventory.splice(index, 1);
  res.status(204).send();
});

// GET low stock items (below minStock)
app.get('/api/inventory/low-stock', (req, res) => {
  const lowStock = inventory.filter(item => item.quantity <= item.minStock);
  res.json(lowStock);
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`Trucking Inventory API running on port ${PORT}`);
});
