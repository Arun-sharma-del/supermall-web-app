// js/api.js
// API wrapper for Supabase operations

class SupabaseAPI {
  constructor() {
    this.client = supabase;
  }

  // ========================================
  // GENERIC CRUD OPERATIONS
  // ========================================

  async create(table, data) {
    try {
      const { data: result, error } = await this.client
        .from(table)
        .insert([data])
        .select()
        .single();

      if (error) throw error;
      return { success: true, data: result };
    } catch (error) {
      console.error(`Error creating in ${table}:`, error);
      return { success: false, error: error.message };
    }
  }

  async read(table, filters = {}) {
    try {
      let query = this.client.from(table).select('*');

      // Apply filters
      Object.keys(filters).forEach(key => {
        if (filters[key] !== undefined && filters[key] !== null) {
          query = query.eq(key, filters[key]);
        }
      });

      const { data, error } = await query;

      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      console.error(`Error reading from ${table}:`, error);
      return { success: false, error: error.message };
    }
  }

  async readById(table, id) {
    try {
      const { data, error } = await this.client
        .from(table)
        .select('*')
        .eq('id', id)
        .single();

      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      console.error(`Error reading from ${table}:`, error);
      return { success: false, error: error.message };
    }
  }

  async update(table, id, updates) {
    try {
      const { data, error } = await this.client
        .from(table)
        .update(updates)
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      console.error(`Error updating ${table}:`, error);
      return { success: false, error: error.message };
    }
  }

  async delete(table, id) {
    try {
      const { error } = await this.client
        .from(table)
        .delete()
        .eq('id', id);

      if (error) throw error;
      return { success: true };
    } catch (error) {
      console.error(`Error deleting from ${table}:`, error);
      return { success: false, error: error.message };
    }
  }

  // ========================================
  // ADVANCED QUERIES
  // ========================================

  async search(table, column, searchTerm) {
    try {
      const { data, error } = await this.client
        .from(table)
        .select('*')
        .ilike(column, `%${searchTerm}%`);

      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      console.error(`Error searching ${table}:`, error);
      return { success: false, error: error.message };
    }
  }

  async searchMultiple(table, columns, searchTerm) {
    try {
      const conditions = columns.map(col => `${col}.ilike.%${searchTerm}%`).join(',');
      
      const { data, error } = await this.client
        .from(table)
        .select('*')
        .or(conditions);

      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      console.error(`Error searching ${table}:`, error);
      return { success: false, error: error.message };
    }
  }

  async count(table, filters = {}) {
    try {
      let query = this.client.from(table).select('*', { count: 'exact', head: true });

      Object.keys(filters).forEach(key => {
        if (filters[key] !== undefined && filters[key] !== null) {
          query = query.eq(key, filters[key]);
        }
      });

      const { count, error } = await query;

      if (error) throw error;
      return { success: true, count };
    } catch (error) {
      console.error(`Error counting ${table}:`, error);
      return { success: false, error: error.message };
    }
  }

  async paginate(table, page = 1, pageSize = 10, orderBy = 'created_at', ascending = false) {
    try {
      const from = (page - 1) * pageSize;
      const to = from + pageSize - 1;

      const { data, error, count } = await this.client
        .from(table)
        .select('*', { count: 'exact' })
        .order(orderBy, { ascending })
        .range(from, to);

      if (error) throw error;

      return {
        success: true,
        data,
        pagination: {
          page,
          pageSize,
          total: count,
          totalPages: Math.ceil(count / pageSize)
        }
      };
    } catch (error) {
      console.error(`Error paginating ${table}:`, error);
      return { success: false, error: error.message };
    }
  }

  // ========================================
  // RELATIONSHIP OPERATIONS
  // ========================================

  async readWithRelations(table, relations, filters = {}) {
    try {
      let selectQuery = '*';
      
      if (relations && relations.length > 0) {
        const relationQueries = relations.map(rel => {
          if (typeof rel === 'string') {
            return `${rel}(*)`;
          }
          return `${rel.table}(${rel.columns || '*'})`;
        });
        selectQuery = `*, ${relationQueries.join(', ')}`;
      }

      let query = this.client.from(table).select(selectQuery);

      Object.keys(filters).forEach(key => {
        if (filters[key] !== undefined && filters[key] !== null) {
          query = query.eq(key, filters[key]);
        }
      });

      const { data, error } = await query;

      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      console.error(`Error reading with relations from ${table}:`, error);
      return { success: false, error: error.message };
    }
  }

  // ========================================
  // BATCH OPERATIONS
  // ========================================

  async batchCreate(table, dataArray) {
    try {
      const { data, error } = await this.client
        .from(table)
        .insert(dataArray)
        .select();

      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      console.error(`Error batch creating in ${table}:`, error);
      return { success: false, error: error.message };
    }
  }

  async batchUpdate(table, updates) {
    try {
      const promises = updates.map(({ id, data }) =>
        this.update(table, id, data)
      );

      const results = await Promise.all(promises);
      const failures = results.filter(r => !r.success);

      if (failures.length > 0) {
        return { success: false, failures };
      }

      return { success: true };
    } catch (error) {
      console.error(`Error batch updating ${table}:`, error);
      return { success: false, error: error.message };
    }
  }

  async batchDelete(table, ids) {
    try {
      const { error } = await this.client
        .from(table)
        .delete()
        .in('id', ids);

      if (error) throw error;
      return { success: true };
    } catch (error) {
      console.error(`Error batch deleting from ${table}:`, error);
      return { success: false, error: error.message };
    }
  }

  // ========================================
  // REALTIME SUBSCRIPTIONS
  // ========================================

  subscribe(table, callback, filter = '*') {
    return this.client
      .channel(`${table}_changes`)
      .on(
        'postgres_changes',
        { event: filter, schema: 'public', table: table },
        callback
      )
      .subscribe();
  }

  unsubscribe(subscription) {
    if (subscription) {
      this.client.removeChannel(subscription);
    }
  }

  // ========================================
  // STORAGE OPERATIONS
  // ========================================

  async uploadFile(bucket, path, file) {
    try {
      const { data, error } = await this.client.storage
        .from(bucket)
        .upload(path, file);

      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      console.error('Error uploading file:', error);
      return { success: false, error: error.message };
    }
  }

  async getFileUrl(bucket, path) {
    try {
      const { data } = this.client.storage
        .from(bucket)
        .getPublicUrl(path);

      return { success: true, url: data.publicUrl };
    } catch (error) {
      console.error('Error getting file URL:', error);
      return { success: false, error: error.message };
    }
  }

  async deleteFile(bucket, path) {
    try {
      const { error } = await this.client.storage
        .from(bucket)
        .remove([path]);

      if (error) throw error;
      return { success: true };
    } catch (error) {
      console.error('Error deleting file:', error);
      return { success: false, error: error.message };
    }
  }

  // ========================================
  // UTILITY METHODS
  // ========================================

  async executeRPC(functionName, params = {}) {
    try {
      const { data, error } = await this.client.rpc(functionName, params);

      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      console.error(`Error executing RPC ${functionName}:`, error);
      return { success: false, error: error.message };
    }
  }

  async rawQuery(query) {
    try {
      const { data, error } = await this.client.rpc('execute_sql', { query });

      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      console.error('Error executing raw query:', error);
      return { success: false, error: error.message };
    }
  }
}

// Create global API instance
const api = new SupabaseAPI();

// Export
if (typeof window !== 'undefined') {
  window.api = api;
  window.SupabaseAPI = SupabaseAPI;
}
