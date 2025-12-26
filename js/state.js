// js/state.js
// Simple state management for the application

class StateManager {
  constructor() {
    this.state = {
      user: null,
      session: null,
      currentShop: null,
      cart: [],
      favorites: [],
      filters: {},
      theme: 'light'
    };
    this.listeners = {};
    this.loadFromStorage();
  }

  // Get state
  getState(key) {
    if (key) {
      return this.state[key];
    }
    return { ...this.state };
  }

  // Set state
  setState(key, value) {
    const oldValue = this.state[key];
    this.state[key] = value;
    
    // Save to storage
    this.saveToStorage(key, value);
    
    // Notify listeners
    this.notify(key, value, oldValue);
    
    return this;
  }

  // Update state (merge objects)
  updateState(key, updates) {
    if (typeof this.state[key] === 'object' && !Array.isArray(this.state[key])) {
      this.setState(key, { ...this.state[key], ...updates });
    } else {
      this.setState(key, updates);
    }
    return this;
  }

  // Subscribe to state changes
  subscribe(key, callback) {
    if (!this.listeners[key]) {
      this.listeners[key] = [];
    }
    this.listeners[key].push(callback);
    
    // Return unsubscribe function
    return () => {
      this.listeners[key] = this.listeners[key].filter(cb => cb !== callback);
    };
  }

  // Notify listeners
  notify(key, newValue, oldValue) {
    if (this.listeners[key]) {
      this.listeners[key].forEach(callback => {
        callback(newValue, oldValue);
      });
    }
  }

  // Save to localStorage
  saveToStorage(key, value) {
    try {
      const storageKey = `supermall_${key}`;
      localStorage.setItem(storageKey, JSON.stringify(value));
    } catch (error) {
      console.error('Error saving to storage:', error);
    }
  }

  // Load from localStorage
  loadFromStorage() {
    try {
      Object.keys(this.state).forEach(key => {
        const storageKey = `supermall_${key}`;
        const stored = localStorage.getItem(storageKey);
        if (stored) {
          this.state[key] = JSON.parse(stored);
        }
      });
    } catch (error) {
      console.error('Error loading from storage:', error);
    }
  }

  // Clear storage
  clearStorage() {
    try {
      Object.keys(this.state).forEach(key => {
        const storageKey = `supermall_${key}`;
        localStorage.removeItem(storageKey);
      });
    } catch (error) {
      console.error('Error clearing storage:', error);
    }
  }

  // Reset state
  reset() {
    this.state = {
      user: null,
      session: null,
      currentShop: null,
      cart: [],
      favorites: [],
      filters: {},
      theme: 'light'
    };
    this.clearStorage();
    this.notify('reset', this.state);
  }

  // ========================================
  // USER METHODS
  // ========================================

  setUser(user) {
    this.setState('user', user);
  }

  getUser() {
    return this.getState('user');
  }

  clearUser() {
    this.setState('user', null);
    this.setState('session', null);
  }

  // ========================================
  // CART METHODS
  // ========================================

  addToCart(product, quantity = 1) {
    const cart = this.getState('cart');
    const existingItem = cart.find(item => item.id === product.id);

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cart.push({ ...product, quantity });
    }

    this.setState('cart', cart);
  }

  removeFromCart(productId) {
    const cart = this.getState('cart').filter(item => item.id !== productId);
    this.setState('cart', cart);
  }

  updateCartQuantity(productId, quantity) {
    const cart = this.getState('cart');
    const item = cart.find(item => item.id === productId);
    
    if (item) {
      item.quantity = quantity;
      if (quantity <= 0) {
        return this.removeFromCart(productId);
      }
    }

    this.setState('cart', cart);
  }

  clearCart() {
    this.setState('cart', []);
  }

  getCartTotal() {
    const cart = this.getState('cart');
    return cart.reduce((total, item) => {
      const price = item.discount_price || item.price;
      return total + (price * item.quantity);
    }, 0);
  }

  getCartCount() {
    const cart = this.getState('cart');
    return cart.reduce((count, item) => count + item.quantity, 0);
  }

  // ========================================
  // FAVORITES METHODS
  // ========================================

  addToFavorites(product) {
    const favorites = this.getState('favorites');
    if (!favorites.find(item => item.id === product.id)) {
      favorites.push(product);
      this.setState('favorites', favorites);
    }
  }

  removeFromFavorites(productId) {
    const favorites = this.getState('favorites').filter(item => item.id !== productId);
    this.setState('favorites', favorites);
  }

  isFavorite(productId) {
    const favorites = this.getState('favorites');
    return favorites.some(item => item.id === productId);
  }

  clearFavorites() {
    this.setState('favorites', []);
  }

  // ========================================
  // FILTER METHODS
  // ========================================

  setFilter(key, value) {
    const filters = this.getState('filters');
    filters[key] = value;
    this.setState('filters', filters);
  }

  removeFilter(key) {
    const filters = this.getState('filters');
    delete filters[key];
    this.setState('filters', filters);
  }

  clearFilters() {
    this.setState('filters', {});
  }

  getFilters() {
    return this.getState('filters');
  }

  // ========================================
  // THEME METHODS
  // ========================================

  setTheme(theme) {
    this.setState('theme', theme);
    document.body.classList.remove('light-theme', 'dark-theme');
    document.body.classList.add(`${theme}-theme`);
  }

  toggleTheme() {
    const currentTheme = this.getState('theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    this.setTheme(newTheme);
  }

  getTheme() {
    return this.getState('theme');
  }
}

// Create global state instance
const state = new StateManager();

// ========================================
// REACTIVE UI HELPERS
// ========================================

// Bind element to state
function bindToState(elementId, stateKey, transformer) {
  const element = document.getElementById(elementId);
  if (!element) return;

  // Initial render
  const initialValue = state.getState(stateKey);
  element.textContent = transformer ? transformer(initialValue) : initialValue;

  // Subscribe to changes
  return state.subscribe(stateKey, (newValue) => {
    element.textContent = transformer ? transformer(newValue) : newValue;
  });
}

// Bind form to state
function bindFormToState(formId, stateKey) {
  const form = document.getElementById(formId);
  if (!form) return;

  // Load initial values
  const initialState = state.getState(stateKey);
  if (initialState) {
    Object.keys(initialState).forEach(key => {
      const input = form.querySelector(`[name="${key}"]`);
      if (input) {
        input.value = initialState[key];
      }
    });
  }

  // Update state on input change
  form.addEventListener('input', (e) => {
    const formData = new FormData(form);
    const data = {};
    for (const [key, value] of formData.entries()) {
      data[key] = value;
    }
    state.setState(stateKey, data);
  });
}

// Render list from state
function renderListFromState(containerId, stateKey, renderItem) {
  const container = document.getElementById(containerId);
  if (!container) return;

  function render() {
    const items = state.getState(stateKey);
    if (!items || items.length === 0) {
      container.innerHTML = '<p class="empty-state">No items found</p>';
      return;
    }

    container.innerHTML = items.map(renderItem).join('');
  }

  // Initial render
  render();

  // Subscribe to changes
  return state.subscribe(stateKey, render);
}

// Export
if (typeof window !== 'undefined') {
  window.state = state;
  window.StateManager = StateManager;
  window.bindToState = bindToState;
  window.bindFormToState = bindFormToState;
  window.renderListFromState = renderListFromState;
}
