// js/components.js
// Reusable UI components

// ========================================
// MODAL COMPONENT
// ========================================

class Modal {
  constructor(options = {}) {
    this.title = options.title || '';
    this.content = options.content || '';
    this.buttons = options.buttons || [];
    this.onClose = options.onClose || null;
    this.closeOnOverlayClick = options.closeOnOverlayClick !== false;
    this.modal = null;
  }

  create() {
    const modalHTML = `
      <div class="modal-overlay" id="modal-overlay">
        <div class="modal-content">
          <div class="modal-header">
            <h3>${this.title}</h3>
            <button class="modal-close" id="modal-close">&times;</button>
          </div>
          <div class="modal-body">
            ${this.content}
          </div>
          <div class="modal-footer">
            ${this.buttons.map((btn, idx) => `
              <button class="btn ${btn.class || 'btn-primary'}" data-modal-btn="${idx}">
                ${btn.text}
              </button>
            `).join('')}
          </div>
        </div>
      </div>
    `;

    const div = document.createElement('div');
    div.innerHTML = modalHTML;
    this.modal = div.firstElementChild;
    document.body.appendChild(this.modal);

    this.attachEvents();
    return this;
  }

  attachEvents() {
    // Close button
    const closeBtn = this.modal.querySelector('#modal-close');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => this.close());
    }

    // Overlay click
    if (this.closeOnOverlayClick) {
      this.modal.addEventListener('click', (e) => {
        if (e.target === this.modal) {
          this.close();
        }
      });
    }

    // Button clicks
    this.buttons.forEach((btn, idx) => {
      const btnElement = this.modal.querySelector(`[data-modal-btn="${idx}"]`);
      if (btnElement && btn.onClick) {
        btnElement.addEventListener('click', () => {
          btn.onClick();
          if (btn.closeOnClick !== false) {
            this.close();
          }
        });
      }
    });
  }

  open() {
    if (this.modal) {
      this.modal.style.display = 'flex';
    }
    return this;
  }

  close() {
    if (this.modal) {
      this.modal.style.display = 'none';
      if (this.onClose) {
        this.onClose();
      }
    }
    return this;
  }

  destroy() {
    if (this.modal) {
      this.modal.remove();
      this.modal = null;
    }
  }

  static confirm(message, onConfirm, onCancel) {
    const modal = new Modal({
      title: 'Confirm',
      content: `<p>${message}</p>`,
      buttons: [
        {
          text: 'Cancel',
          class: 'btn-secondary',
          onClick: onCancel || (() => {})
        },
        {
          text: 'Confirm',
          class: 'btn-primary',
          onClick: onConfirm
        }
      ]
    });

    modal.create().open();
    return modal;
  }

  static alert(message, onClose) {
    const modal = new Modal({
      title: 'Alert',
      content: `<p>${message}</p>`,
      buttons: [
        {
          text: 'OK',
          class: 'btn-primary',
          onClick: onClose || (() => {})
        }
      ]
    });

    modal.create().open();
    return modal;
  }
}

// ========================================
// LOADING SPINNER
// ========================================

class LoadingSpinner {
  static show(containerId) {
    const container = document.getElementById(containerId);
    if (container) {
      container.innerHTML = '<div class="spinner"></div>';
    }
  }

  static hide(containerId) {
    const container = document.getElementById(containerId);
    if (container) {
      const spinner = container.querySelector('.spinner');
      if (spinner) {
        spinner.remove();
      }
    }
  }

  static showOverlay(message = 'Loading...') {
    const overlay = document.createElement('div');
    overlay.id = 'loading-overlay';
    overlay.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0, 0, 0, 0.7);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      z-index: 9999;
    `;
    overlay.innerHTML = `
      <div class="spinner"></div>
      <p style="color: white; margin-top: 1rem;">${message}</p>
    `;
    document.body.appendChild(overlay);
  }

  static hideOverlay() {
    const overlay = document.getElementById('loading-overlay');
    if (overlay) {
      overlay.remove();
    }
  }
}

// ========================================
// TOAST NOTIFICATIONS
// ========================================

class Toast {
  static show(message, type = 'info', duration = 3000) {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.textContent = message;
    toast.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      padding: 1rem 1.5rem;
      background-color: ${this.getColor(type)};
      color: white;
      border-radius: 5px;
      box-shadow: 0 5px 15px rgba(0,0,0,0.2);
      z-index: 9999;
      animation: slideIn 0.3s ease-out;
    `;

    document.body.appendChild(toast);

    setTimeout(() => {
      toast.style.animation = 'slideOut 0.3s ease-in';
      setTimeout(() => toast.remove(), 300);
    }, duration);
  }

  static getColor(type) {
    const colors = {
      success: '#27ae60',
      error: '#e74c3c',
      warning: '#f39c12',
      info: '#3498db'
    };
    return colors[type] || colors.info;
  }

  static success(message, duration) {
    this.show(message, 'success', duration);
  }

  static error(message, duration) {
    this.show(message, 'error', duration);
  }

  static warning(message, duration) {
    this.show(message, 'warning', duration);
  }

  static info(message, duration) {
    this.show(message, 'info', duration);
  }
}

// ========================================
// PAGINATION COMPONENT
// ========================================

class Pagination {
  constructor(containerId, options = {}) {
    this.container = document.getElementById(containerId);
    this.currentPage = options.currentPage || 1;
    this.totalPages = options.totalPages || 1;
    this.onPageChange = options.onPageChange || (() => {});
    this.maxButtons = options.maxButtons || 5;
  }

  render() {
    if (!this.container) return;

    const buttons = [];

    // Previous button
    buttons.push(`
      <button class="pagination-btn" ${this.currentPage === 1 ? 'disabled' : ''} 
              data-page="${this.currentPage - 1}">
        &laquo; Previous
      </button>
    `);

    // Page numbers
    const startPage = Math.max(1, this.currentPage - Math.floor(this.maxButtons / 2));
    const endPage = Math.min(this.totalPages, startPage + this.maxButtons - 1);

    if (startPage > 1) {
      buttons.push(`<button class="pagination-btn" data-page="1">1</button>`);
      if (startPage > 2) {
        buttons.push(`<span class="pagination-ellipsis">...</span>`);
      }
    }

    for (let i = startPage; i <= endPage; i++) {
      buttons.push(`
        <button class="pagination-btn ${i === this.currentPage ? 'active' : ''}" 
                data-page="${i}">
          ${i}
        </button>
      `);
    }

    if (endPage < this.totalPages) {
      if (endPage < this.totalPages - 1) {
        buttons.push(`<span class="pagination-ellipsis">...</span>`);
      }
      buttons.push(`
        <button class="pagination-btn" data-page="${this.totalPages}">
          ${this.totalPages}
        </button>
      `);
    }

    // Next button
    buttons.push(`
      <button class="pagination-btn" ${this.currentPage === this.totalPages ? 'disabled' : ''} 
              data-page="${this.currentPage + 1}">
        Next &raquo;
      </button>
    `);

    this.container.innerHTML = `<div class="pagination">${buttons.join('')}</div>`;

    // Attach event listeners
    this.container.querySelectorAll('.pagination-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const page = parseInt(e.target.dataset.page);
        if (page && page !== this.currentPage && page >= 1 && page <= this.totalPages) {
          this.currentPage = page;
          this.onPageChange(page);
          this.render();
        }
      });
    });
  }
}

// ========================================
// TABS COMPONENT
// ========================================

class Tabs {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    this.activeTab = null;
    this.init();
  }

  init() {
    if (!this.container) return;

    const tabs = this.container.querySelectorAll('.tab-btn');
    const panels = this.container.querySelectorAll('.tab-panel');

    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => {
        this.activateTab(index, tabs, panels);
      });
    });

    // Activate first tab
    if (tabs.length > 0) {
      this.activateTab(0, tabs, panels);
    }
  }

  activateTab(index, tabs, panels) {
    tabs.forEach(tab => tab.classList.remove('active'));
    panels.forEach(panel => panel.classList.remove('active'));

    tabs[index].classList.add('active');
    panels[index].classList.add('active');
    this.activeTab = index;
  }
}

// ========================================
// DROPDOWN COMPONENT
// ========================================

class Dropdown {
  constructor(triggerId, menuId) {
    this.trigger = document.getElementById(triggerId);
    this.menu = document.getElementById(menuId);
    this.isOpen = false;
    this.init();
  }

  init() {
    if (!this.trigger || !this.menu) return;

    this.trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      this.toggle();
    });

    document.addEventListener('click', () => {
      this.close();
    });

    this.menu.addEventListener('click', (e) => {
      e.stopPropagation();
    });
  }

  toggle() {
    this.isOpen ? this.close() : this.open();
  }

  open() {
    this.menu.classList.add('active');
    this.isOpen = true;
  }

  close() {
    this.menu.classList.remove('active');
    this.isOpen = false;
  }
}

// ========================================
// CARD COMPONENT GENERATOR
// ========================================

const CardGenerator = {
  shopCard(shop) {
    return `
      <div class="shop-card" data-id="${shop.id}">
        <img src="${shop.image_url || 'https://via.placeholder.com/300x200'}" 
             alt="${shop.shop_name}"
             onerror="this.src='https://via.placeholder.com/300x200'">
        <div class="shop-card-content">
          <h3>${shop.shop_name}</h3>
          <p>${shop.city || 'Location'}, ${shop.state || ''}</p>
          <p>${shop.description || ''}</p>
          <button class="btn btn-primary btn-small">View Shop</button>
        </div>
      </div>
    `;
  },

  productCard(product) {
    const price = product.discount_price || product.price;
    const hasDiscount = product.discount_price && product.discount_price < product.price;
    
    return `
      <div class="product-card" data-id="${product.id}">
        <img src="${product.image_url || 'https://via.placeholder.com/220x180'}" 
             alt="${product.product_name}"
             onerror="this.src='https://via.placeholder.com/220x180'">
        <div class="product-info">
          <div class="product-name">${product.product_name}</div>
          <div class="product-price">$${price.toFixed(2)}</div>
          ${hasDiscount ? `<div class="product-original-price">$${product.price.toFixed(2)}</div>` : ''}
        </div>
      </div>
    `;
  },

  categoryCard(category) {
    return `
      <div class="category-card" data-id="${category.id}">
        <img src="${category.image_url || 'https://via.placeholder.com/280x200'}" 
             alt="${category.category_name}"
             onerror="this.src='https://via.placeholder.com/280x200'">
        <div class="category-card-content">
          <h3>${category.category_name}</h3>
          <p>${category.description || ''}</p>
        </div>
      </div>
    `;
  }
};

// Add animations CSS
const style = document.createElement('style');
style.textContent = `
  @keyframes slideIn {
    from {
      transform: translateX(100%);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }

  @keyframes slideOut {
    from {
      transform: translateX(0);
      opacity: 1;
    }
    to {
      transform: translateX(100%);
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);

// Export
if (typeof window !== 'undefined') {
  window.Modal = Modal;
  window.LoadingSpinner = LoadingSpinner;
  window.Toast = Toast;
  window.Pagination = Pagination;
  window.Tabs = Tabs;
  window.Dropdown = Dropdown;
  window.CardGenerator = CardGenerator;
}
