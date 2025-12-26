// js/constants.js
// Application constants and configuration

// ========================================
// APPLICATION INFO
// ========================================

const APP_INFO = {
  name: 'SuperMall',
  version: '1.0.0',
  description: 'Manage Shop\'s Offer, Products & Location',
  organization: 'Unified Mentor',
  tagline: 'Your Skill, Success & Journey'
};

// ========================================
// ROUTES
// ========================================

const ROUTES = {
  home: '../index.html',
  login: 'login.html',
  adminDashboard: 'admin-dashboard.html',
  createShop: 'create-shop.html',
  manageShops: 'manage-shops.html',
  manageCategories: 'manage-categories.html',
  manageOffers: 'manage-offers.html',
  userDashboard: 'user-dashboard.html',
  categoryDetails: 'category-details.html',
  shopDetails: 'shop-details.html',
  productComparison: 'product-comparison.html'
};

// ========================================
// API ENDPOINTS (Supabase Tables)
// ========================================

const TABLES = {
  shops: 'shops',
  categories: 'categories',
  floors: 'floors',
  products: 'products',
  offers: 'offers',
  shopCategories: 'shop_categories',
  shopFloors: 'shop_floors'
};

// ========================================
// STATUS CODES
// ========================================

const STATUS = {
  active: 'active',
  inactive: 'inactive',
  pending: 'pending',
  approved: 'approved',
  rejected: 'rejected'
};

// ========================================
// USER ROLES
// ========================================

const ROLES = {
  admin: 'admin',
  merchant: 'merchant',
  customer: 'customer'
};

// ========================================
// VALIDATION RULES
// ========================================

const VALIDATION_RULES = {
  shop: {
    shop_name: {
      required: true,
      minLength: 3,
      maxLength: 255
    },
    owner_name: {
      required: true,
      minLength: 3,
      maxLength: 255
    },
    email: {
      required: true,
      email: true
    },
    phone: {
      phone: true
    },
    pincode: {
      minLength: 5,
      maxLength: 10
    }
  },
  product: {
    product_name: {
      required: true,
      minLength: 3,
      maxLength: 255
    },
    price: {
      required: true,
      positive: true,
      number: true
    },
    stock_quantity: {
      required: true,
      integer: true,
      min: 0
    }
  },
  category: {
    category_name: {
      required: true,
      minLength: 3,
      maxLength: 255
    }
  },
  floor: {
    floor_name: {
      required: true,
      minLength: 3,
      maxLength: 255
    },
    floor_number: {
      required: true,
      integer: true
    }
  },
  offer: {
    offer_title: {
      required: true,
      minLength: 5,
      maxLength: 255
    },
    discount_percentage: {
      required: true,
      number: true,
      min: 0,
      max: 100
    },
    start_date: {
      required: true,
      date: true
    },
    end_date: {
      required: true,
      date: true
    }
  }
};

// ========================================
// SORT OPTIONS
// ========================================

const SORT_OPTIONS = {
  shops: [
    { value: 'name_asc', label: 'Name (A-Z)' },
    { value: 'name_desc', label: 'Name (Z-A)' },
    { value: 'newest', label: 'Newest First' },
    { value: 'oldest', label: 'Oldest First' }
  ],
  products: [
    { value: 'price_low', label: 'Price: Low to High' },
    { value: 'price_high', label: 'Price: High to Low' },
    { value: 'name_asc', label: 'Name (A-Z)' },
    { value: 'name_desc', label: 'Name (Z-A)' },
    { value: 'newest', label: 'Newest First' }
  ]
};

// ========================================
// PAGINATION
// ========================================

const PAGINATION = {
  defaultPageSize: 12,
  pageSizeOptions: [12, 24, 48, 96],
  maxVisiblePages: 5
};

// ========================================
// IMAGE SETTINGS
// ========================================

const IMAGE_SETTINGS = {
  maxFileSize: 5 * 1024 * 1024, // 5MB
  allowedTypes: ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'],
  placeholders: {
    shop: 'https://via.placeholder.com/300x200?text=Shop+Image',
    product: 'https://via.placeholder.com/220x180?text=Product+Image',
    category: 'https://via.placeholder.com/280x200?text=Category+Image',
    user: 'https://via.placeholder.com/100x100?text=User'
  }
};

// ========================================
// ALERT MESSAGES
// ========================================

const MESSAGES = {
  success: {
    shopCreated: 'Shop created successfully!',
    shopUpdated: 'Shop updated successfully!',
    shopDeleted: 'Shop deleted successfully!',
    productCreated: 'Product added successfully!',
    productUpdated: 'Product updated successfully!',
    productDeleted: 'Product deleted successfully!',
    categoryCreated: 'Category created successfully!',
    categoryDeleted: 'Category deleted successfully!',
    floorCreated: 'Floor created successfully!',
    floorDeleted: 'Floor deleted successfully!',
    offerCreated: 'Offer created successfully!',
    offerUpdated: 'Offer updated successfully!',
    offerDeleted: 'Offer deleted successfully!',
    loginSuccess: 'Login successful!',
    signupSuccess: 'Account created successfully!',
    logoutSuccess: 'Logged out successfully!'
  },
  error: {
    generic: 'An error occurred. Please try again.',
    loginFailed: 'Invalid email or password.',
    signupFailed: 'Failed to create account.',
    notFound: 'Item not found.',
    unauthorized: 'You are not authorized to perform this action.',
    networkError: 'Network error. Please check your connection.',
    validationFailed: 'Please check your input and try again.',
    imageUploadFailed: 'Failed to upload image.',
    fileTooLarge: 'File size exceeds the maximum limit.',
    invalidFileType: 'Invalid file type.'
  },
  confirm: {
    deleteShop: 'Are you sure you want to delete this shop? This action cannot be undone.',
    deleteProduct: 'Are you sure you want to delete this product?',
    deleteCategory: 'Are you sure you want to delete this category?',
    deleteFloor: 'Are you sure you want to delete this floor?',
    deleteOffer: 'Are you sure you want to delete this offer?',
    logout: 'Are you sure you want to logout?',
    clearCart: 'Are you sure you want to clear your cart?'
  }
};

// ========================================
// LOCAL STORAGE KEYS
// ========================================

const STORAGE_KEYS = {
  user: 'supermall_user',
  session: 'supermall_session',
  cart: 'supermall_cart',
  favorites: 'supermall_favorites',
  filters: 'supermall_filters',
  theme: 'supermall_theme',
  recentSearches: 'supermall_recent_searches'
};

// ========================================
// THEMES
// ========================================

const THEMES = {
  light: {
    primary: '#2c3e50',
    secondary: '#3498db',
    accent: '#e74c3c',
    success: '#27ae60',
    warning: '#f39c12',
    background: '#ecf0f1',
    text: '#2c3e50'
  },
  dark: {
    primary: '#34495e',
    secondary: '#2980b9',
    accent: '#c0392b',
    success: '#229954',
    warning: '#d68910',
    background: '#1c1c1c',
    text: '#ecf0f1'
  }
};

// ========================================
// ANIMATION DURATIONS
// ========================================

const ANIMATION = {
  fast: 200,
  normal: 300,
  slow: 500,
  verySlow: 1000
};

// ========================================
// DEBOUNCE DELAYS
// ========================================

const DEBOUNCE_DELAY = {
  search: 500,
  input: 300,
  scroll: 150
};

// ========================================
// DATE FORMATS
// ========================================

const DATE_FORMATS = {
  short: 'MM/DD/YYYY',
  long: 'MMMM DD, YYYY',
  withTime: 'MM/DD/YYYY HH:mm',
  iso: 'YYYY-MM-DD'
};

// ========================================
// CURRENCY
// ========================================

const CURRENCY = {
  code: 'USD',
  symbol: '$',
  locale: 'en-US'
};

// ========================================
// FILTERS
// ========================================

const FILTER_TYPES = {
  priceRanges: [
    { label: 'Under $10', min: 0, max: 10 },
    { label: '$10 - $25', min: 10, max: 25 },
    { label: '$25 - $50', min: 25, max: 50 },
    { label: '$50 - $100', min: 50, max: 100 },
    { label: 'Over $100', min: 100, max: 999999 }
  ],
  availability: [
    { value: true, label: 'In Stock' },
    { value: false, label: 'Out of Stock' }
  ]
};

// ========================================
// REGEX PATTERNS
// ========================================

const PATTERNS = {
  email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  phone: /^[\d\s\-\+\(\)]+$/,
  url: /^https?:\/\/.+/,
  zipCode: /^\d{5}(-\d{4})?$/,
  alphanumeric: /^[a-zA-Z0-9]+$/,
  alphabetic: /^[a-zA-Z]+$/,
  numeric: /^\d+$/
};

// ========================================
// ERROR CODES
// ========================================

const ERROR_CODES = {
  AUTH_FAILED: 'AUTH_001',
  NOT_FOUND: 'DATA_001',
  VALIDATION_ERROR: 'VAL_001',
  NETWORK_ERROR: 'NET_001',
  SERVER_ERROR: 'SRV_001',
  PERMISSION_DENIED: 'PERM_001'
};

// ========================================
// FEATURE FLAGS
// ========================================

const FEATURES = {
  enableCart: true,
  enableFavorites: true,
  enableReviews: false,
  enableChat: false,
  enableNotifications: true,
  enableAnalytics: false,
  enablePayments: false
};

// Export all constants
if (typeof window !== 'undefined') {
  window.APP_INFO = APP_INFO;
  window.ROUTES = ROUTES;
  window.TABLES = TABLES;
  window.STATUS = STATUS;
  window.ROLES = ROLES;
  window.VALIDATION_RULES = VALIDATION_RULES;
  window.SORT_OPTIONS = SORT_OPTIONS;
  window.PAGINATION = PAGINATION;
  window.IMAGE_SETTINGS = IMAGE_SETTINGS;
  window.MESSAGES = MESSAGES;
  window.STORAGE_KEYS = STORAGE_KEYS;
  window.THEMES = THEMES;
  window.ANIMATION = ANIMATION;
  window.DEBOUNCE_DELAY = DEBOUNCE_DELAY;
  window.DATE_FORMATS = DATE_FORMATS;
  window.CURRENCY = CURRENCY;
  window.FILTER_TYPES = FILTER_TYPES;
  window.PATTERNS = PATTERNS;
  window.ERROR_CODES = ERROR_CODES;
  window.FEATURES = FEATURES;
}
