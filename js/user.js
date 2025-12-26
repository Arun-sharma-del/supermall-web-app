// js/user.js
// User-facing functionality

class UserService {
  constructor() {
    this.supabase = supabase;
  }

  // ========== SHOP BROWSING ==========
  
  async getAllShops(filters = {}) {
    try {
      let query = this.supabase
        .from('shops')
        .select(`
          *,
          shop_categories (
            category_id,
            categories (id, category_name)
          ),
          shop_floors (
            floor_id,
            floors (id, floor_name, floor_number)
          )
        `)
        .eq('is_active', true);

      if (filters.search) {
        query = query.or(`shop_name.ilike.%${filters.search}%,description.ilike.%${filters.search}%`);
      }

      if (filters.city) {
        query = query.eq('city', filters.city);
      }

      const { data, error } = await query.order('created_at', { ascending: false });

      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  async getShopById(shopId) {
    try {
      const { data, error } = await this.supabase
        .from('shops')
        .select(`
          *,
          shop_categories (
            categories (*)
          ),
          shop_floors (
            floors (*)
          )
        `)
        .eq('id', shopId)
        .single();

      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  async getShopsByCategory(categoryId) {
    try {
      const { data, error } = await this.supabase
        .from('shop_categories')
        .select(`
          shops (
            *,
            shop_categories (
              categories (*)
            )
          )
        `)
        .eq('category_id', categoryId);

      if (error) throw error;
      const shops = data.map(item => item.shops);
      return { success: true, data: shops };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  async getShopsByFloor(floorId) {
    try {
      const { data, error } = await this.supabase
        .from('shop_floors')
        .select(`
          shops (
            *,
            shop_categories (
              categories (*)
            )
          )
        `)
        .eq('floor_id', floorId);

      if (error) throw error;
      const shops = data.map(item => item.shops);
      return { success: true, data: shops };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  // ========== PRODUCT BROWSING ==========
  
  async getProductsByShop(shopId) {
    try {
      const { data, error } = await this.supabase
        .from('products')
        .select(`
          *,
          categories (*),
          shops (shop_name, city)
        `)
        .eq('shop_id', shopId)
        .eq('is_available', true)
        .order('created_at', { ascending: false });

      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  async getProductById(productId) {
    try {
      const { data, error } = await this.supabase
        .from('products')
        .select(`
          *,
          categories (*),
          shops (*)
        `)
        .eq('id', productId)
        .single();

      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  async searchProducts(searchTerm, filters = {}) {
    try {
      let query = this.supabase
        .from('products')
        .select(`
          *,
          categories (*),
          shops (shop_name, city)
        `)
        .eq('is_available', true);

      if (searchTerm) {
        query = query.or(`product_name.ilike.%${searchTerm}%,description.ilike.%${searchTerm}%`);
      }

      if (filters.categoryId) {
        query = query.eq('category_id', filters.categoryId);
      }

      if (filters.minPrice) {
        query = query.gte('price', filters.minPrice);
      }

      if (filters.maxPrice) {
        query = query.lte('price', filters.maxPrice);
      }

      const { data, error } = await query.order('created_at', { ascending: false });

      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  async compareProducts(productIds) {
    try {
      const { data, error } = await this.supabase
        .from('products')
        .select(`
          *,
          categories (*),
          shops (shop_name)
        `)
        .in('id', productIds);

      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  // ========== CATEGORY BROWSING ==========
  
  async getAllCategories() {
    try {
      const { data, error } = await this.supabase
        .from('categories')
        .select(`
          *,
          shop_categories (
            shop_id
          )
        `)
        .order('category_name');

      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  async getCategoryById(categoryId) {
    try {
      const { data, error } = await this.supabase
        .from('categories')
        .select('*')
        .eq('id', categoryId)
        .single();

      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  // ========== FLOOR BROWSING ==========
  
  async getAllFloors() {
    try {
      const { data, error } = await this.supabase
        .from('floors')
        .select(`
          *,
          shop_floors (
            shop_id
          )
        `)
        .order('floor_number');

      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  // ========== OFFERS ==========
  
  async getActiveOffers(shopId = null) {
    try {
      let query = this.supabase
        .from('offers')
        .select(`
          *,
          shops (shop_name, city)
        `)
        .eq('is_active', true)
        .gte('end_date', new Date().toISOString().split('T')[0]);

      if (shopId) {
        query = query.eq('shop_id', shopId);
      }

      const { data, error } = await query.order('discount_percentage', { ascending: false });

      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  // ========== UTILITY FUNCTIONS ==========
  
  calculateDiscountedPrice(originalPrice, discountPercentage) {
    return originalPrice - (originalPrice * discountPercentage / 100);
  }

  getUniqueCities(shops) {
    const cities = shops.map(shop => shop.city).filter(Boolean);
    return [...new Set(cities)].sort();
  }

  sortProducts(products, sortBy) {
    switch (sortBy) {
      case 'price_low':
        return products.sort((a, b) => {
          const priceA = a.discount_price || a.price;
          const priceB = b.discount_price || b.price;
          return priceA - priceB;
        });
      case 'price_high':
        return products.sort((a, b) => {
          const priceA = a.discount_price || a.price;
          const priceB = b.discount_price || b.price;
          return priceB - priceA;
        });
      case 'name':
        return products.sort((a, b) => a.product_name.localeCompare(b.product_name));
      case 'newest':
        return products.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
      default:
        return products;
    }
  }

  filterShopsByCategory(shops, categoryId) {
    if (!categoryId) return shops;
    
    return shops.filter(shop => 
      shop.shop_categories?.some(sc => sc.category_id === categoryId)
    );
  }

  filterShopsByFloor(shops, floorId) {
    if (!floorId) return shops;
    
    return shops.filter(shop => 
      shop.shop_floors?.some(sf => sf.floor_id === floorId)
    );
  }
}

// Create global user service instance
const userService = new UserService();

// Utility functions for user interface
function displayShopCard(shop) {
  const categories = shop.shop_categories?.map(sc => sc.categories?.category_name).filter(Boolean) || [];
  const categoryTags = categories.length > 0 
    ? categories.map(c => `<span class="tag">${c}</span>`).join('')
    : '';

  return `
    <div class="shop-card" onclick="viewShopDetails('${shop.id}')">
      <img src="${shop.image_url || 'https://via.placeholder.com/300x200'}" 
           alt="${shop.shop_name}"
           onerror="this.src='https://via.placeholder.com/300x200'">
      <div class="shop-card-content">
        <h3>${shop.shop_name}</h3>
        <p class="shop-item-location">${shop.city || 'Location'}, ${shop.state || ''}</p>
        <p class="shop-item-description">${shop.description || 'Discover amazing products'}</p>
        <div class="shop-item-tags">${categoryTags}</div>
        <button class="btn btn-primary btn-small">View Shop</button>
      </div>
    </div>
  `;
}

function displayProductCard(product) {
  const hasDiscount = product.discount_price && product.discount_price < product.price;
  const displayPrice = hasDiscount ? product.discount_price : product.price;
  const discount = hasDiscount ? Math.round(((product.price - product.discount_price) / product.price) * 100) : 0;

  return `
    <div class="product-card" onclick="viewProductDetails('${product.id}')">
      <img src="${product.image_url || 'https://via.placeholder.com/220x180'}" 
           alt="${product.product_name}"
           class="product-image"
           onerror="this.src='https://via.placeholder.com/220x180'">
      <div class="product-info">
        <div class="product-name">${product.product_name}</div>
        <div>
          <span class="product-price">$${displayPrice.toFixed(2)}</span>
          ${hasDiscount ? `
            <span class="product-original-price">$${product.price.toFixed(2)}</span>
            <span class="product-discount">${discount}% OFF</span>
          ` : ''}
        </div>
        ${product.shops?.shop_name ? `<small>${product.shops.shop_name}</small>` : ''}
      </div>
    </div>
  `;
}

function viewShopDetails(shopId) {
  window.location.href = `shop-details.html?id=${shopId}`;
}

function viewProductDetails(productId) {
  // Could open a modal or navigate to product page
  console.log('View product:', productId);
}

function showUserAlert(message, type = 'success') {
  const alertDiv = document.createElement('div');
  alertDiv.className = `alert alert-${type}`;
  alertDiv.textContent = message;
  alertDiv.style.position = 'fixed';
  alertDiv.style.top = '20px';
  alertDiv.style.right = '20px';
  alertDiv.style.zIndex = '1000';
  
  document.body.appendChild(alertDiv);
  
  setTimeout(() => {
    alertDiv.remove();
  }, 3000);
}

function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}
