import React, { useState } from 'react';
import { Item, CartItem } from './Item';
import './Counter.css'; // Import the CSS file

const initialItems: Item[] = [
  { id: '1', name: 'Apple', price: 1.50, quantity: 50, category: 'Fruits', description: 'Fresh red apples' },
  { id: '2', name: 'Banana', price: 0.75, quantity: 30, category: 'Fruits', description: 'Ripe yellow bananas' },
  { id: '3', name: 'Milk', price: 3.25, quantity: 20, category: 'Dairy', description: 'Whole milk 1L' },
  { id: '4', name: 'Bread', price: 2.50, quantity: 15, category: 'Bakery', description: 'Whole wheat bread' },
  { id: '5', name: 'Eggs', price: 2.99, quantity: 40, category: 'Dairy', description: 'Free-range eggs 12 pack' },
  { id: '6', name: 'Tomato', price: 2.25, quantity: 25, category: 'Vegetables', description: 'Vine ripened tomatoes' },
  { id: '7', name: 'Cheese', price: 4.50, quantity: 12, category: 'Dairy', description: 'Cheddar cheese block' },
  { id: '8', name: 'Chicken', price: 8.99, quantity: 10, category: 'Meat', description: 'Boneless chicken breast' },
];

const SupermarketInventory: React.FC = () => {
  const [items, setItems] = useState<Item[]>(initialItems);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [newItemName, setNewItemName] = useState('');
  const [newItemPrice, setNewItemPrice] = useState('');
  const [newItemQuantity, setNewItemQuantity] = useState('');
  const [activeTab, setActiveTab] = useState<'inventory' | 'cart'>('inventory');

  const addToCart = (item: Item) => {
    if (item.quantity <= 0) {
      alert(`${item.name} is out of stock!`);
      return;
    }

    setCart(prevCart => {
      const existingItem = prevCart.find(cartItem => cartItem.id === item.id);
      if (existingItem) {
        return prevCart.map(cartItem =>
          cartItem.id === item.id
            ? { ...cartItem, cartQuantity: cartItem.cartQuantity + 1 }
            : cartItem
        );
      } else {
        return [
          ...prevCart,
          { ...item, cartQuantity: 1 }
        ];
      }
    });

    // Update inventory
    setItems(prevItems =>
      prevItems.map(i =>
        i.id === item.id
          ? { ...i, quantity: i.quantity - 1 }
          : i
      )
    );
  };

  const removeFromCart = (itemId: string) => {
    setCart(prevCart => {
      const itemToRemove = prevCart.find(item => item.id === itemId);
      if (!itemToRemove) return prevCart;

      // Return item to inventory
      setItems(prevItems =>
        prevItems.map(i =>
          i.id === itemId
            ? { ...i, quantity: i.quantity + itemToRemove.cartQuantity }
            : i
        )
      );

      return prevCart.filter(item => item.id !== itemId);
    });
  };

  const increaseQuantity = (itemId: string) => {
    setCart(prevCart => {
      const item = prevCart.find(i => i.id === itemId);
      if (!item) return prevCart;
      
      // Check if there's enough stock
      const originalItem = items.find(i => i.id === itemId);
      if (!originalItem || item.cartQuantity >= originalItem.quantity) {
        alert(`Only ${originalItem?.quantity || 0} left in stock`);
        return prevCart;
      }

      return prevCart.map(cartItem =>
        cartItem.id === itemId
          ? { ...cartItem, cartQuantity: cartItem.cartQuantity + 1 }
          : cartItem
      );
    });

    // Update inventory
    setItems(prevItems =>
      prevItems.map(i =>
        i.id === itemId
          ? { ...i, quantity: i.quantity - 1 }
          : i
      )
    );
  };

  const decreaseQuantity = (itemId: string) => {
    setCart(prevCart => {
      const item = prevCart.find(i => i.id === itemId);
      if (!item || item.cartQuantity <= 1) {
        // Remove item if quantity is 1 or less
        removeFromCart(itemId);
        return prevCart.filter(i => i.id !== itemId);
      }

      return prevCart.map(cartItem =>
        cartItem.id === itemId
          ? { ...cartItem, cartQuantity: cartItem.cartQuantity - 1 }
          : cartItem
      );
    });

    // Update inventory
    setItems(prevItems =>
      prevItems.map(i =>
        i.id === itemId
          ? { ...i, quantity: i.quantity + 1 }
          : i
      )
    );
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + (item.price * item.cartQuantity), 0).toFixed(2);
  };

  const getTotalItems = () => {
    return cart.reduce((total, item) => total + item.cartQuantity, 0);
  };

  const addItem = () => {
    if (!newItemName || !newItemPrice || !newItemQuantity) {
      alert('Please fill in all fields');
      return;
    }

    const newItem: Item = {
      id: Date.now().toString(),
      name: newItemName,
      price: parseFloat(newItemPrice),
      quantity: parseInt(newItemQuantity),
      category: 'General',
      description: `${newItemName} - Added to inventory`
    };

    setItems([...items, newItem]);
    setNewItemName('');
    setNewItemPrice('');
    setNewItemQuantity('');
    alert(`${newItemName} added to inventory!`);
  };

  return (
    <div className="supermarket-container">
      <h1 className="title">🛒 Supermarket Pro</h1>
      
      {/* Stats Bar */}
      <div className="stats-bar">
        <div className="stat-item">
          <div className="stat-value">{items.length}</div>
          <div className="stat-label">Products</div>
        </div>
        <div className="stat-item">
          <div className="stat-value">{getTotalItems()}</div>
          <div className="stat-label">In Cart</div>
        </div>
        <div className="stat-item">
          <div className="stat-value">${getTotalPrice()}</div>
          <div className="stat-label">Total</div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="tab-container">
        <button 
          className={`tab ${activeTab === 'inventory' ? 'active-tab' : ''}`}
          onClick={() => setActiveTab('inventory')}
        >
          Inventory
        </button>
        <button 
          className={`tab ${activeTab === 'cart' ? 'active-tab' : ''}`}
          onClick={() => setActiveTab('cart')}
        >
          Cart ({getTotalItems()})
        </button>
      </div>

      {activeTab === 'inventory' ? (
        <>
          {/* Add New Item Form */}
          <div className="add-item-form">
            <h3 className="form-title">Add New Product</h3>
            <input
              type="text"
              className="input"
              placeholder="Product name"
              value={newItemName}
              onChange={(e) => setNewItemName(e.target.value)}
            />
            <input
              type="number"
              className="input"
              placeholder="Price ($)"
              value={newItemPrice}
              onChange={(e) => setNewItemPrice(e.target.value)}
              step="0.01"
            />
            <input
              type="number"
              className="input"
              placeholder="Quantity"
              value={newItemQuantity}
              onChange={(e) => setNewItemQuantity(e.target.value)}
            />
            <button className="add-item-button" onClick={addItem}>
              Add Product
            </button>
          </div>

          {/* Inventory List */}
          <h2 className="section-title">Available Products</h2>
          <div className="inventory-grid">
            {items.map(item => (
              <div key={item.id} className="item-card">
                <div className="item-image-placeholder">
                  <span className="item-image-text">{item.name.charAt(0)}</span>
                </div>
                <div className="item-info">
                  <h3 className="item-name">{item.name}</h3>
                  <p className="item-description">{item.description}</p>
                  <div className="item-meta">
                    <span className="item-price">${item.price.toFixed(2)}</span>
                    <span className="item-category">{item.category}</span>
                  </div>
                  <p className="item-quantity">In Stock: {item.quantity}</p>
                </div>
                <button 
                  className={`add-button ${item.quantity <= 0 ? 'disabled' : ''}`}
                  onClick={() => addToCart(item)}
                  disabled={item.quantity <= 0}
                >
                  Add
                </button>
              </div>
            ))}
          </div>
        </>
      ) : (
        /* Shopping Cart */
        <div className="cart-section">
          <h2 className="section-title">Your Shopping Cart</h2>
          {cart.length === 0 ? (
            <div className="empty-cart-container">
              <div className="empty-cart-icon">🛒</div>
              <h3 className="empty-cart-text">Your cart is empty</h3>
              <p className="empty-cart-subtext">Add some products to your cart</p>
            </div>
          ) : (
            <>
              <div className="cart-list">
                {cart.map(item => (
                  <div key={item.id} className="cart-item">
                    <div className="cart-item-image-placeholder">
                      <span className="item-image-text">{item.name.charAt(0)}</span>
                    </div>
                    <div className="cart-item-info">
                      <h4 className="cart-item-name">{item.name}</h4>
                      <p className="cart-item-price">${item.price.toFixed(2)} × {item.cartQuantity}</p>
                      <p className="cart-subtotal">${(item.price * item.cartQuantity).toFixed(2)}</p>
                    </div>
                    <div className="quantity-controls">
                      <button 
                        className="quantity-button"
                        onClick={() => decreaseQuantity(item.id)}
                      >
                        -
                      </button>
                      <span className="quantity-text">{item.cartQuantity}</span>
                      <button 
                        className="quantity-button"
                        onClick={() => increaseQuantity(item.id)}
                      >
                        +
                      </button>
                    </div>
                    <button 
                      className="remove-button"
                      onClick={() => removeFromCart(item.id)}
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
              <div className="checkout-section">
                <div className="total-row">
                  <span className="total-label">Total:</span>
                  <span className="total-amount">${getTotalPrice()}</span>
                </div>
                <button className="checkout-button">
                  Proceed to Checkout
                </button>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default SupermarketInventory;