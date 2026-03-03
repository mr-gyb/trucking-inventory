import React, { useState, useEffect } from 'react';
import './App.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001/api';

function App() {
  const [inventory, setInventory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    category: 'Parts',
    quantity: '',
    unit: 'units',
    location: '',
    minStock: ''
  });

  useEffect(() => {
    fetchInventory();
  }, []);

  const fetchInventory = async () => {
    try {
      const res = await fetch(`${API_URL}/inventory`);
      const data = await res.json();
      setInventory(data);
    } catch (err) {
      console.error('Failed to fetch inventory:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const url = editingItem 
      ? `${API_URL}/inventory/${editingItem.id}`
      : `${API_URL}/inventory`;
    const method = editingItem ? 'PUT' : 'POST';

    try {
      await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      fetchInventory();
      resetForm();
    } catch (err) {
      console.error('Failed to save item:', err);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this item?')) return;
    try {
      await fetch(`${API_URL}/inventory/${id}`, { method: 'DELETE' });
      fetchInventory();
    } catch (err) {
      console.error('Failed to delete:', err);
    }
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setFormData({
      name: item.name,
      category: item.category,
      quantity: item.quantity,
      unit: item.unit,
      location: item.location,
      minStock: item.minStock
    });
    setShowForm(true);
  };

  const resetForm = () => {
    setFormData({ name: '', category: 'Parts', quantity: '', unit: 'units', location: '', minStock: '' });
    setEditingItem(null);
    setShowForm(false);
  };

  const lowStockCount = inventory.filter(i => i.quantity <= i.minStock).length;

  return (
    <div className="app">
      <header>
        <h1>🚛 Trucking Inventory</h1>
        <button className="btn-primary" onClick={() => setShowForm(true)}>
          + Add Item
        </button>
      </header>

      <div className="stats">
        <div className="stat-card">
          <span className="stat-value">{inventory.length}</span>
          <span className="stat-label">Total Items</span>
        </div>
        <div className="stat-card warning">
          <span className="stat-value">{lowStockCount}</span>
          <span className="stat-label">Low Stock</span>
        </div>
      </div>

      {showForm && (
        <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && resetForm()}>
          <div className="modal">
            <h2>{editingItem ? 'Edit Item' : 'Add New Item'}</h2>
            <form onSubmit={handleSubmit}>
              <input 
                placeholder="Item Name" 
                value={formData.name} 
                onChange={e => setFormData({...formData, name: e.target.value})}
                required
              />
              <select value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})}>
                <option>Parts</option>
                <option>Fluids</option>
                <option>Tools</option>
                <option>Other</option>
              </select>
              <div className="form-row">
                <input 
                  type="number" 
                  placeholder="Quantity" 
                  value={formData.quantity} 
                  onChange={e => setFormData({...formData, quantity: e.target.value})}
                  required
                />
                <input 
                  placeholder="Unit (e.g., sets, gallons)" 
                  value={formData.unit} 
                  onChange={e => setFormData({...formData, unit: e.target.value})}
                />
              </div>
              <input 
                placeholder="Location" 
                value={formData.location} 
                onChange={e => setFormData({...formData, location: e.target.value})}
              />
              <input 
                type="number" 
                placeholder="Min Stock Alert Level" 
                value={formData.minStock} 
                onChange={e => setFormData({...formData, minStock: e.target.value})}
              />
              <div className="form-actions">
                <button type="button" className="btn-secondary" onClick={resetForm}>Cancel</button>
                <button type="submit" className="btn-primary">{editingItem ? 'Update' : 'Create'}</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {loading ? (
        <div className="loading">Loading...</div>
      ) : (
        <table className="inventory-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Category</th>
              <th>Quantity</th>
              <th>Location</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {inventory.map(item => (
              <tr key={item.id} className={item.quantity <= item.minStock ? 'low-stock' : ''}>
                <td><strong>{item.name}</strong></td>
                <td><span className="badge">{item.category}</span></td>
                <td>{item.quantity} {item.unit}</td>
                <td>{item.location}</td>
                <td>
                  {item.quantity <= item.minStock ? (
                    <span className="alert-badge">⚠️ Low</span>
                  ) : (
                    <span className="ok-badge">✓ OK</span>
                  )}
                </td>
                <td>
                  <button className="btn-icon" onClick={() => handleEdit(item)}>✏️</button>
                  <button className="btn-icon" onClick={() => handleDelete(item.id)}>🗑️</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default App;
