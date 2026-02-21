import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  StyleSheet,
  FlatList,
  TextInput,
  Alert,
  Image,
  ScrollView
} from 'react-native';
import { Item, CartItem } from './Item';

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
      Alert.alert('Out of Stock', `${item.name} is out of stock!`);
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
        Alert.alert('Limited Stock', `Only ${originalItem?.quantity || 0} left in stock`);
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
      Alert.alert('Error', 'Please fill in all fields');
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
    Alert.alert('Success', `${newItemName} added to inventory!`);
  };

  const renderItem = ({ item }: { item: Item }) => (
    <View style={styles.itemCard}>
      <View style={styles.itemImagePlaceholder}>
        <Text style={styles.itemImageText}>{item.name.charAt(0)}</Text>
      </View>
      <View style={styles.itemInfo}>
        <Text style={styles.itemName}>{item.name}</Text>
        <Text style={styles.itemDescription}>{item.description}</Text>
        <View style={styles.itemMeta}>
          <Text style={styles.itemPrice}>${item.price.toFixed(2)}</Text>
          <Text style={styles.itemCategory}>{item.category}</Text>
        </View>
        <Text style={styles.itemQuantity}>In Stock: {item.quantity}</Text>
      </View>
      <TouchableOpacity 
        style={[styles.addButton, item.quantity <= 0 && styles.addButtonDisabled]} 
        onPress={() => addToCart(item)}
        disabled={item.quantity <= 0}
      >
        <Text style={styles.addButtonText}>Add</Text>
      </TouchableOpacity>
    </View>
  );

  const renderCartItem = ({ item }: { item: CartItem }) => (
    <View style={styles.cartItem}>
      <View style={styles.cartItemImagePlaceholder}>
        <Text style={styles.itemImageText}>{item.name.charAt(0)}</Text>
      </View>
      <View style={styles.cartItemInfo}>
        <Text style={styles.cartItemName}>{item.name}</Text>
        <Text style={styles.cartItemPrice}>${item.price.toFixed(2)} × {item.cartQuantity}</Text>
        <Text style={styles.cartSubtotal}>${(item.price * item.cartQuantity).toFixed(2)}</Text>
      </View>
      <View style={styles.quantityControls}>
        <TouchableOpacity 
          style={styles.quantityButton} 
          onPress={() => decreaseQuantity(item.id)}
        >
          <Text style={styles.quantityButtonText}>-</Text>
        </TouchableOpacity>
        <Text style={styles.quantityText}>{item.cartQuantity}</Text>
        <TouchableOpacity 
          style={styles.quantityButton} 
          onPress={() => increaseQuantity(item.id)}
        >
          <Text style={styles.quantityButtonText}>+</Text>
        </TouchableOpacity>
      </View>
      <TouchableOpacity 
        style={styles.removeButton} 
        onPress={() => removeFromCart(item.id)}
      >
        <Text style={styles.removeButtonText}>✕</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>🛒 Supermarket Pro</Text>
      
      {/* Stats Bar */}
      <View style={styles.statsBar}>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{items.length}</Text>
          <Text style={styles.statLabel}>Products</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{getTotalItems()}</Text>
          <Text style={styles.statLabel}>In Cart</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>${getTotalPrice()}</Text>
          <Text style={styles.statLabel}>Total</Text>
        </View>
      </View>

      {/* Tab Navigation */}
      <View style={styles.tabContainer}>
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'inventory' && styles.activeTab]}
          onPress={() => setActiveTab('inventory')}
        >
          <Text style={[styles.tabText, activeTab === 'inventory' && styles.activeTabText]}>Inventory</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'cart' && styles.activeTab]}
          onPress={() => setActiveTab('cart')}
        >
          <Text style={[styles.tabText, activeTab === 'cart' && styles.activeTabText]}>Cart ({getTotalItems()})</Text>
        </TouchableOpacity>
      </View>

      {activeTab === 'inventory' ? (
        <>
          {/* Add New Item Form */}
          <View style={styles.addItemForm}>
            <Text style={styles.formTitle}>Add New Product</Text>
            <TextInput
              style={styles.input}
              placeholder="Product name"
              value={newItemName}
              onChangeText={setNewItemName}
            />
            <TextInput
              style={styles.input}
              placeholder="Price ($)"
              value={newItemPrice}
              onChangeText={setNewItemPrice}
              keyboardType="numeric"
            />
            <TextInput
              style={styles.input}
              placeholder="Quantity"
              value={newItemQuantity}
              onChangeText={setNewItemQuantity}
              keyboardType="numeric"
            />
            <TouchableOpacity style={styles.addItemButton} onPress={addItem}>
              <Text style={styles.addItemButtonText}>Add Product</Text>
            </TouchableOpacity>
          </View>

          {/* Inventory List */}
          <Text style={styles.sectionTitle}>Available Products</Text>
          <FlatList
            data={items}
            renderItem={renderItem}
            keyExtractor={(item) => item.id}
            scrollEnabled={false}
            showsVerticalScrollIndicator={false}
          />
        </>
      ) : (
        /* Shopping Cart */
        <View style={styles.cartSection}>
          <Text style={styles.sectionTitle}>Your Shopping Cart</Text>
          {cart.length === 0 ? (
            <View style={styles.emptyCartContainer}>
              <Text style={styles.emptyCartIcon}>🛒</Text>
              <Text style={styles.emptyCartText}>Your cart is empty</Text>
              <Text style={styles.emptyCartSubtext}>Add some products to your cart</Text>
            </View>
          ) : (
            <>
              <FlatList
                data={cart}
                renderItem={renderCartItem}
                keyExtractor={(item) => item.id}
                scrollEnabled={false}
              />
              <View style={styles.checkoutSection}>
                <View style={styles.totalRow}>
                  <Text style={styles.totalLabel}>Total:</Text>
                  <Text style={styles.totalAmount}>${getTotalPrice()}</Text>
                </View>
                <TouchableOpacity style={styles.checkoutButton}>
                  <Text style={styles.checkoutButtonText}>Proceed to Checkout</Text>
                </TouchableOpacity>
              </View>
            </>
          )}
        </View>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 20,
    marginBottom: 10,
    color: '#2c3e50',
  },
  statsBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#fff',
    marginHorizontal: 16,
    borderRadius: 12,
    paddingVertical: 12,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#3498db',
  },
  statLabel: {
    fontSize: 12,
    color: '#7f8c8d',
    marginTop: 2,
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    marginHorizontal: 16,
    borderRadius: 12,
    padding: 4,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 8,
  },
  activeTab: {
    backgroundColor: '#3498db',
  },
  tabText: {
    fontSize: 16,
    color: '#7f8c8d',
  },
  activeTabText: {
    color: '#fff',
    fontWeight: '600',
  },
  addItemForm: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  formTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
    color: '#2c3e50',
  },
  input: {
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
    fontSize: 16,
    backgroundColor: '#f8f9fa',
  },
  addItemButton: {
    backgroundColor: '#2ecc71',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  addItemButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginHorizontal: 16,
    marginBottom: 12,
    color: '#2c3e50',
  },
  itemCard: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginBottom: 12,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  itemImagePlaceholder: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#3498db',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  itemImageText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  itemInfo: {
    flex: 1,
  },
  itemName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 4,
  },
  itemDescription: {
    fontSize: 14,
    color: '#7f8c8d',
    marginBottom: 6,
  },
  itemMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  itemPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#27ae60',
  },
  itemCategory: {
    fontSize: 12,
    color: '#95a5a6',
    backgroundColor: '#ecf0f1',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  itemQuantity: {
    fontSize: 14,
    color: '#e74c3c',
    fontWeight: '600',
  },
  addButton: {
    backgroundColor: '#3498db',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
  },
  addButtonDisabled: {
    backgroundColor: '#bdc3c7',
  },
  addButtonText: {
    color: '#fff',
    fontWeight: '600',
  },
  cartSection: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginBottom: 16,
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  cartItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  cartItemImagePlaceholder: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#3498db',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  cartItemInfo: {
    flex: 1,
  },
  cartItemName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2c3e50',
  },
  cartItemPrice: {
    fontSize: 14,
    color: '#7f8c8d',
  },
  cartSubtotal: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#27ae60',
  },
  quantityControls: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 12,
  },
  quantityButton: {
    backgroundColor: '#ecf0f1',
    width: 30,
    height: 30,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  quantityButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#3498db',
  },
  quantityText: {
    marginHorizontal: 8,
    fontSize: 16,
    fontWeight: '600',
    minWidth: 20,
    textAlign: 'center',
  },
  removeButton: {
    backgroundColor: '#e74c3c',
    width: 30,
    height: 30,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  removeButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  emptyCartContainer: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyCartIcon: {
    fontSize: 60,
    marginBottom: 16,
  },
  emptyCartText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#7f8c8d',
    marginBottom: 4,
  },
  emptyCartSubtext: {
    fontSize: 14,
    color: '#95a5a6',
  },
  checkoutSection: {
    marginTop: 20,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2c3e50',
  },
  totalAmount: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#27ae60',
  },
  checkoutButton: {
    backgroundColor: '#e67e22',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  checkoutButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
});

export default SupermarketInventory;