// js/admin.js
// Admin functionality and helpers

class AdminService {
  constructor() {
    this.supabase = supabase;
  }

  // ========== SHOP OPERATIONS ==========
  
  async createShop(shopData) {
    try {
      const { data, error } = await this.supabase
        .from('shops')
        .insert([shopData])
        .select()
        .single();

      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  async updateShop(shopId, updates) {
    try {
      const { data, error } = await this.supabase
        .from('shops')
        .update(updates)
        .eq('id', shopId)
        .select()
        .single();

      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  async deleteShop(shopId) {
    try {
      const { error } = await this.supabase
        .from('shops')
        .delete()
        .eq('id', shopId);

      if (error) throw error;
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  async getShops(filters = {}) {
    try {
      let query = this.supabase
        .from('shops')
        .select('*');

      if (filters.isActive !== undefined) {
        query = query.eq('is_active', filters.isActive);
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

  // ========== PRODUCT OPERATIONS ==========
  
  async createProduct(productData) {
    try {
      const { data, error } = await this.supabase
        .from('products')
        .insert([productData])
        .select()
        .single();

      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  async updateProduct(productId, updates) {
    try {
      const { data, error } = await this.supabase
        .from('products')
        .update(updates)
        .eq('id', productId)
        .select()
        .single();

      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  async deleteProduct(productId) {
    try {
      const { error } = await this.supabase
        .from('products')
        .delete()
        .eq('id', productId);

      if (error) throw error;
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  async getProductsByShop(shopId) {
    try {
      const { data, error } = await this.supabase
        .from('products')
        .select('*')
        .eq('shop_id', shopId)
        .order('created_at', { ascending: false });

      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  // ========== CATEGORY OPERATIONS ==========
  
  async createCategory(categoryData) {
    try {
      const { data, error } = await this.supabase
        .from('categories')
        .insert([categoryData])
        .select()
        .single();

      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  async updateCategory(categoryId, updates) {
    try {
      const { data, error } = await this.supabase
        .from('categories')
        .update(updates)
        .eq('id', categoryId)
        .select()
        .single();

      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  async deleteCategory(categoryId) {
    try {
      const { error } = await this.supabase
        .from('categories')
        .delete()
        .eq('id', categoryId);

      if (error) throw error;
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  async getCategories() {
    try {
      const { data, error } = await this.supabase
        .from('categories')
        .select('*')
        .order('category_name');

      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  // ========== FLOOR OPERATIONS ==========
  
  async createFloor(floorData) {
    try {
      const { data, error } = await this.supabase
        .from('floors')
        .insert([floorData])
        .select()
        .single();

      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  async updateFloor(floorId, updates) {
    try {
      const { data, error } = await this.supabase
        .from('floors')
        .update(updates)
        .eq('id', floorId)
        .select()
        .single();

      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  async deleteFloor(floorId) {
    try {
      const { error } = await this.supabase
        .from('floors')
        .delete()
        .eq('id', floorId);

      if (error) throw error;
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  async getFloors() {
    try {
      const { data, error } = await this.supabase
        .from('floors')
        .select('*')
        .order('floor_number');

      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  // ========== OFFER OPERATIONS ==========
  
  async createOffer(offerData) {
    try {
      const { data, error } = await this.supabase
        .from('offers')
        .insert([offerData])
        .select()
        .single();

      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  async updateOffer(offerId, updates) {
    try {
      const { data, error } = await this.supabase
        .from('offers')
        .update(updates)
        .eq('id', offerId)
        .select()
        .single();

      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  async deleteOffer(offerId) {
    try {
      const { error } = await this.supabase
        .from('offers')
        .delete()
        .eq('id', offerId);

      if (error) throw error;
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  async getOffers(filters = {}) {
    try {
      let query = this.supabase
        .from('offers')
        .select('*, shops(shop_name)');

      if (filters.shopId) {
        query = query.eq('shop_id', filters.shopId);
      }

      if (filters.isActive !== undefined) {
        query = query.eq('is_active', filters.isActive);
      }

      const { data, error } = await query.order('created_at', { ascending: false });

      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  // ========== STATISTICS ==========
  
  async getStatistics() {
    try {
      const [shopsCount, productsCount, offersCount, categoriesCount] = await Promise.all([
        this.supabase.from('shops').select('*', { count: 'exact', head: true }),
        this.supabase.from('products').select('*', { count: 'exact', head: true }),
        this.supabase.from('offers').select('*', { count: 'exact', head: true }).eq('is_active', true),
        this.supabase.from('categories').select('*', { count: 'exact', head: true })
      ]);

      return {
        success: true,
        data: {
          totalShops: shopsCount.count || 0,
          totalProducts: productsCount.count || 0,
          activeOffers: offersCount.count || 0,
          totalCategories: categoriesCount.count || 0
        }
      };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  // ========== RELATIONSHIP OPERATIONS ==========
  
  async linkShopToCategory(shopId, categoryId) {
    try {
      const { error } = await this.supabase
        .from('shop_categories')
        .insert([{ shop_id: shopId, category_id: categoryId }]);

      if (error) throw error;
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  async unlinkShopFromCategory(shopId, categoryId) {
    try {
      const { error } = await this.supabase
        .from('shop_categories')
        .delete()
        .eq('shop_id', shopId)
        .eq('category_id', categoryId);

      if (error) throw error;
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  async linkShopToFloor(shopId, floorId) {
    try {
      const { error } = await this.supabase
        .from('shop_floors')
        .insert([{ shop_id: shopId, floor_id: floorId }]);

      if (error) throw error;
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  async unlinkShopFromFloor(shopId, floorId) {
    try {
      const { error } = await this.supabase
        .from('shop_floors')
        .delete()
        .eq('shop_id', shopId)
        .eq('floor_id', floorId);

      if (error) throw error;
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }
}

// Create global admin service instance
const adminService = new AdminService();

// Utility functions
function showAdminAlert(message, type = 'success') {
  const alertContainer = document.getElementById('alert-container');
  if (alertContainer) {
    alertContainer.innerHTML = `<div class="alert alert-${type}">${message}</div>`;
    setTimeout(() => {
      alertContainer.innerHTML = '';
    }, 5000);
  }
}

function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
}

function formatCurrency(amount) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(amount);
}
