import React, { useState, useEffect, useMemo } from 'react';
import './App.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001/api';

const categoryColors = {
  Parts: '#6366f1',
  Fluids: '#06b6d4',
  Tools: '#8b5cf6',
  Other: '#64748b'
};

function App() {
  const [inventory, setInventory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('All');
  const [sortBy, setSortBy] = useState('name');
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
    if (!window.confirm('Are you sure you want to delete this item?')) return;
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

  const filteredInventory = useMemo(() => {
    let filtered = inventory;
    
    if (searchTerm) {
      filtered = filtered.filter(item => 
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.location.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    if (filterCategory !== 'All') {
      filtered = filtered.filter(item => item.category === filterCategory);
    }
    
    return filtered.sort((a, b) => {
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      if (sortBy === 'quantity') return b.quantity - a.quantity;
      if (sortBy === 'category') return a.category.localeCompare(b.category);
      return 0;
    });
  }, [inventory, searchTerm, filterCategory, sortBy]);

  const lowStockCount = inventory.filter(i => i.quantity <= i.minStock).length;
  const categories = ['All', ...new Set(inventory.map(i => i.category))];

  return (
    <div className="app">
      <header className="header">
        <div className="header-content">
          <div className="logo">
            <div className="logo-icon">🚛</div>
            <div>
              <h1>Trucking Inventory</h1>
              <p className="subtitle">Manage your fleet parts & supplies</p>
            </div>
          </div>
          <button className="btn-primary" onClick={() => setShowForm(true)}>
            <span>+</span> Add Item
          </button>
        </div>
      </header>

      <main className="main">
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">📦</div>
            <div className="stat-info">
              <span className="stat-value">{inventory.length}</span>
              <span className="stat-label">Total Items</span>
            </div>
          </div>
          <div className="stat-card warning">
            <div className="stat-icon">⚠️</div>
            <div className="stat-info">
              <span className="stat-value">{lowStockCount}</span>
              <span className="stat-label">Low Stock Alert</span>
            </div>
          </div>
          <div className="stat-card success">
            <div className="stat-icon">✓</div>
            <div className="stat-info">
              <span className="stat-value">{inventory.length - lowStockCount}</span>
              <span className="stat-label">In Stock</span>
            </div>
          </div>
        </div>

        <div className="filters-bar">
          <div className="search-box">
            <span className="search-icon">🔍</span>
            <input 
              type="text" 
              placeholder="Search items or location..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="filter-group">
            <select value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)}>
              {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
            </select>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="name">Sort by Name</option>
              <option value="quantity">Sort by Quantity</option>
              <option value="category">Sort by Category</option>
            </select>
          </div>
        </div>

        {loading ? (
          <div className="loading">
            <div className="spinner"></div>
            <p>Loading inventory...</p>
          </div>
        ) : (
          <div className="inventory-grid">
            {filteredInventory.map(item => (
              <div 
                key={item.id} 
                className={`inventory-card ${item.quantity <= item.minStock ? 'low-stock' : ''}`}
              >
                <div className="card-header">
                  <span 
                    className="category-badge"
                    style={{ backgroundColor: categoryColors[item.category] || '#64748b' }}
                  >
                    {item.category}
                  </span>
                  {item.quantity <= item.minStock && (
                    <span className="alert-pill">Low Stock</span>
                  )}
                </div>
                
                <h3 className="item-name">{item.name}</h3>
                
                <div className="quantity-bar">
                  <div className="quantity-info">
                    <span className="quantity-value">{item.quantity}</span>
                    <span className="quantity-unit">{item.unit}</span>
                  </div>
                  <div className="stock-bar">
                    <div 
                      className="stock-fill"
                      style={{ 
                        width: `${Math.min(100, (item.quantity / (item.minStock * 2 || 1)) * 100)}%`,
                        backgroundColor: item.quantity <= item.minStock ? '#ef4444' : '#10b981'
                      }}
                    ></div>
                  </div>
                </div>

                <div className="card-details">
                  <div className="detail">
                    <span className="detail-icon">📍</span>
                    <span>{item.location || 'No location'}</span>
                  </div>
                  <div className="detail">
                    <span className="detail-icon">🔔</span>
                    <span>Min: {item.minStock}</span>
                  </div>
                </div>

                <div className="card-actions">
                  <button className="btn-edit" onClick={() => handleEdit(item)}>
                    ✏️ Edit
                  </button>
                  <button className="btn-delete" onClick={() => handleDelete(item.id)}>
                    🗑️ Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {!loading && filteredInventory.length === 0 && (
          <div className="empty-state">
            <div className="empty-icon">📭</div>
            <h3>No items found</h3>
            <p>Try adjusting your search or add a new item.</p>
          </div>
        )}
      </main>

      {showForm && (
        <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && resetForm()}>
          <div className="modal">
            <div className="modal-header">
              <h2>{editingItem ? 'Edit Item' : 'Add New Item'}</h2>
              <button className="btn-close" onClick={resetForm}>×</button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Item Name</label>
                <input 
                  placeholder="e.g., Brake Pads"
                  value={formData.name} 
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  required
                />
              </div>
              
              <div className="form-row">
                <div className="form-group">
                  <label>Category</label>
                  <select value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})}>
                    <option>Parts</option>
                    <option>Fluids</option>
                    <option>Tools</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Location</label>
                  <input 
                    placeholder="e.g., Warehouse A"
                    value={formData.location} 
                    onChange={e => setFormData({...formData, location: e.target.value})}
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Quantity</label>
                  <input 
                    type="number" 
                    placeholder="0"
                    value={formData.quantity} 
                    onChange={e => setFormData({...formData, quantity: e.target.value})}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Unit</label>
                  <input 
                    placeholder="e.g., sets, gallons"
                    value={formData.unit} 
                    onChange={e => setFormData({...formData, unit: e.target.value})}
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Minimum Stock Alert Level</label>
                <input 
                  type="number" 
                  placeholder="Alert when below this number"
                  value={formData.minStock} 
                  onChange={e => setFormData({...formData, minStock: e.target.value})}
                />
              </div>

              <div className="form-actions">
                <button type="button" className="btn-secondary" onClick={resetForm}>Cancel</button>
                <button type="submit" className="btn-primary">
                  {editingItem ? 'Update Item' : 'Create Item'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
