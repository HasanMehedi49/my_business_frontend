/**
 * Modern E-Commerce Platform
 * Main JavaScript File
 * Version 2.0
 */

// ============================================
// HEADER AUTO-HIDE ON SCROLL
// ============================================
const HeaderScroll = {
  header: null,
  lastScrollY: 0,
  ticking: false,

  init() {
    this.header = document.querySelector('.header');
    if (!this.header) return;

    window.addEventListener('scroll', () => {
      if (!this.ticking) {
        window.requestAnimationFrame(() => {
          this.handleScroll();
          this.ticking = false;
        });
        this.ticking = true;
      }
    });
  },

  handleScroll() {
    const currentScrollY = window.scrollY;

    // Add shadow when scrolled
    if (currentScrollY > 10) {
      this.header.classList.add('header-scrolled');
    } else {
      this.header.classList.remove('header-scrolled');
    }

    // Hide/show header based on scroll direction
    if (currentScrollY > this.lastScrollY && currentScrollY > 80) {
      // Scrolling down & past threshold
      this.header.classList.add('header-hidden');
    } else {
      // Scrolling up
      this.header.classList.remove('header-hidden');
    }

    this.lastScrollY = currentScrollY;
  }
};

// ============================================
// THEME MANAGEMENT
// ============================================
const ThemeManager = {
  init() {
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const theme = savedTheme || (systemPrefersDark ? 'dark' : 'light');
    this.setTheme(theme);

    // Listen for system theme changes
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
      if (!localStorage.getItem('theme')) {
        this.setTheme(e.matches ? 'dark' : 'light');
      }
    });
  },

  setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);

    // Update toggle button state
    const toggles = document.querySelectorAll('.theme-toggle');
    toggles.forEach(toggle => {
      toggle.setAttribute('data-theme', theme);
    });
  },

  toggle() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    this.setTheme(newTheme);
  },

  getTheme() {
    return document.documentElement.getAttribute('data-theme') || 'light';
  }
};

// ============================================
// CHAT WIDGET (Draggable for PC, Fixed for Mobile)
// ============================================
const ChatWidget = {
  widget: null,
  toggle: null,
  chatBox: null,
  closeBtn: null,
  isDragging: false,
  currentX: 0,
  currentY: 0,
  initialX: 0,
  initialY: 0,
  xOffset: 0,
  yOffset: 0,

  init() {
    this.widget = document.querySelector('.chat-widget');
    this.toggle = document.querySelector('.chat-toggle');
    this.chatBox = document.querySelector('.chat-box');
    this.closeBtn = document.querySelector('.chat-header .btn-icon');

    if (!this.widget) return;

    // Toggle chat box
    this.toggle?.addEventListener('click', (e) => {
      if (!this.isDragging) {
        this.toggleChat();
      }
    });

    // Close chat button
    this.closeBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      this.closeChat();
    });

    // Initialize draggable on desktop
    if (window.innerWidth >= 1024) {
      this.initDraggable();
    }

    // Handle resize
    window.addEventListener('resize', () => {
      if (window.innerWidth >= 1024) {
        this.initDraggable();
      } else {
        this.removeDraggable();
        this.resetPosition();
      }
    });

    // Close chat on outside click
    document.addEventListener('click', (e) => {
      if (this.chatBox?.classList.contains('active') &&
          !this.widget.contains(e.target)) {
        this.closeChat();
      }
    });
  },

  toggleChat() {
    this.chatBox?.classList.toggle('active');
    this.toggle?.setAttribute('aria-expanded',
      this.chatBox?.classList.contains('active'));
  },

  closeChat() {
    this.chatBox?.classList.remove('active');
    this.toggle?.setAttribute('aria-expanded', 'false');
  },

  initDraggable() {
    this.toggle?.addEventListener('mousedown', this.dragStart.bind(this));
    document.addEventListener('mousemove', this.drag.bind(this));
    document.addEventListener('mouseup', this.dragEnd.bind(this));

    // Touch events
    this.toggle?.addEventListener('touchstart', this.dragStart.bind(this), { passive: false });
    document.addEventListener('touchmove', this.drag.bind(this), { passive: false });
    document.addEventListener('touchend', this.dragEnd.bind(this));
  },

  removeDraggable() {
    this.toggle?.removeEventListener('mousedown', this.dragStart.bind(this));
    document.removeEventListener('mousemove', this.drag.bind(this));
    document.removeEventListener('mouseup', this.dragEnd.bind(this));
  },

  dragStart(e) {
    if (window.innerWidth < 1024) return;

    if (e.type === 'touchstart') {
      this.initialX = e.touches[0].clientX - this.xOffset;
      this.initialY = e.touches[0].clientY - this.yOffset;
    } else {
      this.initialX = e.clientX - this.xOffset;
      this.initialY = e.clientY - this.yOffset;
    }

    if (e.target === this.toggle || this.toggle?.contains(e.target)) {
      this.isDragging = true;
      this.toggle?.classList.add('dragging');
    }
  },

  drag(e) {
    if (!this.isDragging) return;

    e.preventDefault();

    if (e.type === 'touchmove') {
      this.currentX = e.touches[0].clientX - this.initialX;
      this.currentY = e.touches[0].clientY - this.initialY;
    } else {
      this.currentX = e.clientX - this.initialX;
      this.currentY = e.clientY - this.initialY;
    }

    this.xOffset = this.currentX;
    this.yOffset = this.currentY;

    this.setTranslate(this.currentX, this.currentY, this.widget);
  },

  dragEnd(e) {
    if (!this.isDragging) return;

    this.initialX = this.currentX;
    this.initialY = this.currentY;

    // Small delay to prevent click event
    setTimeout(() => {
      this.isDragging = false;
      this.toggle?.classList.remove('dragging');
    }, 10);
  },

  setTranslate(xPos, yPos, el) {
    if (!el) return;
    el.style.transform = `translate3d(${xPos}px, ${yPos}px, 0)`;
  },

  resetPosition() {
    if (!this.widget) return;
    this.widget.style.transform = '';
    this.xOffset = 0;
    this.yOffset = 0;
    this.currentX = 0;
    this.currentY = 0;
  }
};

// ============================================
// MOBILE MENU
// ============================================
const MobileMenu = {
  menu: null,
  openBtn: null,
  closeBtn: null,

  init() {
    this.menu = document.querySelector('.mobile-menu');
    this.openBtn = document.querySelector('.mobile-menu-btn');
    this.closeBtn = document.querySelector('.mobile-menu-close');

    this.openBtn?.addEventListener('click', () => this.open());
    this.closeBtn?.addEventListener('click', () => this.close());

    // Close on backdrop click
    this.menu?.addEventListener('click', (e) => {
      if (e.target === this.menu) {
        this.close();
      }
    });

    // Close on escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.menu?.classList.contains('active')) {
        this.close();
      }
    });
  },

  open() {
    this.menu?.classList.add('active');
    document.body.style.overflow = 'hidden';
  },

  close() {
    this.menu?.classList.remove('active');
    document.body.style.overflow = '';
  }
};

// ============================================
// ADMIN SIDEBAR
// ============================================
const AdminSidebar = {
  sidebar: null,
  toggleBtn: null,

  init() {
    this.sidebar = document.querySelector('.admin-sidebar');
    this.toggleBtn = document.querySelector('.admin-menu-btn');

    this.toggleBtn?.addEventListener('click', () => this.toggle());

    // Close on outside click (mobile)
    document.addEventListener('click', (e) => {
      if (window.innerWidth < 1024 &&
          this.sidebar?.classList.contains('active') &&
          !this.sidebar.contains(e.target) &&
          !this.toggleBtn?.contains(e.target)) {
        this.close();
      }
    });
  },

  toggle() {
    this.sidebar?.classList.toggle('active');
  },

  close() {
    this.sidebar?.classList.remove('active');
  }
};

// ============================================
// PRODUCT GALLERY
// ============================================
const ProductGallery = {
  mainImage: null,
  thumbnails: null,

  init() {
    this.mainImage = document.querySelector('.product-main-image img');
    this.thumbnails = document.querySelectorAll('.product-thumbnail');

    this.thumbnails.forEach(thumb => {
      thumb.addEventListener('click', () => {
        this.setActive(thumb);
      });
    });
  },

  setActive(thumb) {
    // Remove active class from all
    this.thumbnails.forEach(t => t.classList.remove('active'));

    // Add active to clicked
    thumb.classList.add('active');

    // Update main image
    const newSrc = thumb.querySelector('img')?.src;
    if (this.mainImage && newSrc) {
      this.mainImage.src = newSrc;
    }
  }
};

// ============================================
// QUANTITY SELECTOR
// ============================================
const QuantitySelector = {
  init() {
    document.querySelectorAll('.quantity-selector').forEach(selector => {
      const minusBtn = selector.querySelector('.quantity-btn:first-child');
      const plusBtn = selector.querySelector('.quantity-btn:last-child');
      const input = selector.querySelector('.quantity-input');

      const min = parseInt(input?.getAttribute('min')) || 1;
      const max = parseInt(input?.getAttribute('max')) || 999;

      minusBtn?.addEventListener('click', () => {
        let value = parseInt(input?.value) || 1;
        if (value > min) {
          input.value = value - 1;
          this.updateButtons(selector, min, max);
        }
      });

      plusBtn?.addEventListener('click', () => {
        let value = parseInt(input?.value) || 1;
        if (value < max) {
          input.value = value + 1;
          this.updateButtons(selector, min, max);
        }
      });

      input?.addEventListener('change', () => {
        let value = parseInt(input.value) || min;
        value = Math.max(min, Math.min(max, value));
        input.value = value;
        this.updateButtons(selector, min, max);
      });

      this.updateButtons(selector, min, max);
    });
  },

  updateButtons(selector, min, max) {
    const input = selector.querySelector('.quantity-input');
    const minusBtn = selector.querySelector('.quantity-btn:first-child');
    const plusBtn = selector.querySelector('.quantity-btn:last-child');
    const value = parseInt(input?.value) || 1;

    minusBtn.disabled = value <= min;
    plusBtn.disabled = value >= max;
  }
};

// ============================================
// VIDEO VIEWS (TikTok Style)
// ============================================
const VideoViews = {
  container: null,
  videos: null,
  currentIndex: 0,

  init() {
    this.container = document.querySelector('.video-slider');
    this.videos = document.querySelectorAll('.video-item');

    if (!this.container) return;

    // Intersection Observer for auto-play
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        const video = entry.target.querySelector('video');
        if (entry.isIntersecting) {
          video?.play();
        } else {
          video?.pause();
        }
      });
    }, { threshold: 0.7 });

    this.videos.forEach(video => observer.observe(video));

    // Like functionality
    document.querySelectorAll('.video-action.like').forEach(btn => {
      btn.addEventListener('click', () => this.toggleLike(btn));
    });
  },

  toggleLike(btn) {
    btn.classList.toggle('liked');
    const countEl = btn.querySelector('.video-action-count');
    if (countEl) {
      let count = this.parseCount(countEl.textContent);
      count = btn.classList.contains('liked') ? count + 1 : count - 1;
      countEl.textContent = this.formatCount(count);
    }
  },

  parseCount(str) {
    const num = parseFloat(str);
    if (str.includes('K')) return num * 1000;
    if (str.includes('M')) return num * 1000000;
    return num;
  },

  formatCount(num) {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
    return num.toString();
  }
};

// ============================================
// SEARCH FUNCTIONALITY
// ============================================
const Search = {
  input: null,
  resultsContainer: null,

  init() {
    this.input = document.querySelector('.search-input');

    this.input?.addEventListener('input', this.debounce((e) => {
      this.search(e.target.value);
    }, 300));

    this.input?.addEventListener('focus', () => {
      // Show recent searches or suggestions
    });
  },

  search(query) {
    if (query.length < 2) {
      this.hideResults();
      return;
    }
    // Implement search logic
    console.log('Searching for:', query);
  },

  hideResults() {
    if (this.resultsContainer) {
      this.resultsContainer.classList.remove('active');
    }
  },

  debounce(func, wait) {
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
};

// ============================================
// CART MANAGEMENT
// ============================================
const Cart = {
  items: [],
  countEl: null,

  init() {
    this.countEl = document.querySelector('.cart-count');
    this.load();
    this.updateUI();
  },

  load() {
    const saved = localStorage.getItem('cart');
    this.items = saved ? JSON.parse(saved) : [];
  },

  save() {
    localStorage.setItem('cart', JSON.stringify(this.items));
  },

  add(product, quantity = 1) {
    const existingIndex = this.items.findIndex(
      item => item.id === product.id && item.variant === product.variant
    );

    if (existingIndex > -1) {
      this.items[existingIndex].quantity += quantity;
    } else {
      this.items.push({ ...product, quantity });
    }

    this.save();
    this.updateUI();
    this.showNotification('Added to cart!');
  },

  remove(index) {
    this.items.splice(index, 1);
    this.save();
    this.updateUI();
  },

  updateQuantity(index, quantity) {
    if (quantity <= 0) {
      this.remove(index);
    } else {
      this.items[index].quantity = quantity;
      this.save();
      this.updateUI();
    }
  },

  getTotal() {
    return this.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  },

  getCount() {
    return this.items.reduce((sum, item) => sum + item.quantity, 0);
  },

  updateUI() {
    const count = this.getCount();
    if (this.countEl) {
      this.countEl.textContent = count;
      this.countEl.style.display = count > 0 ? 'flex' : 'none';
    }
  },

  showNotification(message) {
    // Implement toast notification
    console.log(message);
  }
};

// ============================================
// WISHLIST MANAGEMENT
// ============================================
const Wishlist = {
  items: [],

  init() {
    this.load();

    document.querySelectorAll('.wishlist-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const productId = btn.dataset.productId;
        this.toggle(productId);
        btn.classList.toggle('active');
      });
    });
  },

  load() {
    const saved = localStorage.getItem('wishlist');
    this.items = saved ? JSON.parse(saved) : [];
  },

  save() {
    localStorage.setItem('wishlist', JSON.stringify(this.items));
  },

  toggle(productId) {
    const index = this.items.indexOf(productId);
    if (index > -1) {
      this.items.splice(index, 1);
    } else {
      this.items.push(productId);
    }
    this.save();
  },

  has(productId) {
    return this.items.includes(productId);
  }
};

// ============================================
// LAZY LOADING
// ============================================
const LazyLoad = {
  init() {
    if ('IntersectionObserver' in window) {
      const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src;
            img.classList.remove('lazy');
            observer.unobserve(img);
          }
        });
      });

      document.querySelectorAll('img.lazy').forEach(img => {
        imageObserver.observe(img);
      });
    }
  }
};

// ============================================
// TABS
// ============================================
const Tabs = {
  init() {
    document.querySelectorAll('[data-tabs]').forEach(tabGroup => {
      const tabs = tabGroup.querySelectorAll('[data-tab]');
      const panels = tabGroup.querySelectorAll('[data-panel]');

      tabs.forEach(tab => {
        tab.addEventListener('click', () => {
          const target = tab.dataset.tab;

          tabs.forEach(t => t.classList.remove('active'));
          panels.forEach(p => p.classList.remove('active'));

          tab.classList.add('active');
          tabGroup.querySelector(`[data-panel="${target}"]`)?.classList.add('active');
        });
      });
    });
  }
};

// ============================================
// ACCORDION
// ============================================
const Accordion = {
  init() {
    document.querySelectorAll('.accordion-header').forEach(header => {
      header.addEventListener('click', () => {
        const item = header.parentElement;
        const content = item.querySelector('.accordion-content');
        const isOpen = item.classList.contains('active');

        // Close all in same accordion
        const accordion = item.parentElement;
        accordion.querySelectorAll('.accordion-item.active').forEach(openItem => {
          openItem.classList.remove('active');
          openItem.querySelector('.accordion-content').style.maxHeight = null;
        });

        // Open clicked if it was closed
        if (!isOpen) {
          item.classList.add('active');
          content.style.maxHeight = content.scrollHeight + 'px';
        }
      });
    });
  }
};

// ============================================
// SMOOTH SCROLL
// ============================================
const SmoothScroll = {
  init() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.querySelector(anchor.getAttribute('href'));
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }
};

// ============================================
// FORM VALIDATION
// ============================================
const FormValidation = {
  init() {
    document.querySelectorAll('form[data-validate]').forEach(form => {
      form.addEventListener('submit', (e) => {
        if (!this.validateForm(form)) {
          e.preventDefault();
        }
      });

      // Real-time validation
      form.querySelectorAll('input, textarea, select').forEach(field => {
        field.addEventListener('blur', () => this.validateField(field));
      });
    });
  },

  validateForm(form) {
    let isValid = true;
    form.querySelectorAll('[required]').forEach(field => {
      if (!this.validateField(field)) {
        isValid = false;
      }
    });
    return isValid;
  },

  validateField(field) {
    const value = field.value.trim();
    let isValid = true;
    let message = '';

    // Required check
    if (field.required && !value) {
      isValid = false;
      message = 'This field is required';
    }

    // Email check
    if (field.type === 'email' && value) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value)) {
        isValid = false;
        message = 'Please enter a valid email';
      }
    }

    // Update UI
    this.showFieldState(field, isValid, message);
    return isValid;
  },

  showFieldState(field, isValid, message) {
    const formGroup = field.closest('.form-group');
    const errorEl = formGroup?.querySelector('.form-error');

    if (isValid) {
      field.classList.remove('error');
      if (errorEl) errorEl.textContent = '';
    } else {
      field.classList.add('error');
      if (errorEl) errorEl.textContent = message;
    }
  }
};

// ============================================
// NOTIFICATION / TOAST
// ============================================
const Toast = {
  container: null,

  init() {
    this.container = document.createElement('div');
    this.container.className = 'toast-container';
    this.container.style.cssText = `
      position: fixed;
      top: 1rem;
      right: 1rem;
      z-index: 9999;
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    `;
    document.body.appendChild(this.container);
  },

  show(message, type = 'info', duration = 3000) {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.style.cssText = `
      padding: 1rem 1.5rem;
      background: var(--bg-card);
      border: 1px solid var(--border-color);
      border-radius: var(--radius);
      box-shadow: var(--shadow-lg);
      color: var(--text-primary);
      font-size: 0.9375rem;
      animation: slideUp 0.3s ease;
    `;
    toast.textContent = message;

    this.container.appendChild(toast);

    setTimeout(() => {
      toast.style.animation = 'fadeOut 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, duration);
  },

  success(message) {
    this.show(message, 'success');
  },

  error(message) {
    this.show(message, 'error');
  },

  warning(message) {
    this.show(message, 'warning');
  }
};

// ============================================
// DELETE CONFIRMATION MODAL
// ============================================
const DeleteModal = {
  backdrop: null,
  modal: null,
  titleEl: null,
  itemEl: null,
  confirmBtn: null,
  activeTrigger: null,

  init() {
    const triggers = document.querySelectorAll('[data-delete-trigger]');
    if (!triggers.length) return;

    this.createModal();
    this.bindEvents();

    triggers.forEach(trigger => {
      trigger.addEventListener('click', (e) => {
        e.preventDefault();
        this.open(trigger);
      });
    });
  },

  createModal() {
    this.backdrop = document.createElement('div');
    this.backdrop.className = 'modal-backdrop';
    this.backdrop.id = 'globalDeleteModalBackdrop';

    this.modal = document.createElement('div');
    this.modal.className = 'modal';
    this.modal.id = 'globalDeleteModal';
    this.modal.innerHTML = `
      <div class="modal-header">
        <h3 class="modal-title" data-delete-title>Confirm Deletion</h3>
        <button class="modal-close" type="button" data-delete-close aria-label="Close">
          <i class="fas fa-times"></i>
        </button>
      </div>
      <div class="modal-body">
        <div class="delete-modal-content">
          <div class="delete-modal-icon">
            <i class="fas fa-trash"></i>
          </div>
          <p class="text-secondary">
            Are you sure you want to delete this
            <span class="delete-modal-item" data-delete-item-name>item</span>?
            This action cannot be undone.
          </p>
        </div>
      </div>
      <div class="modal-footer">
        <button class="btn btn-secondary" type="button" data-delete-close>Cancel</button>
        <button class="btn btn-danger" type="button" data-delete-confirm>
          <i class="fas fa-trash"></i> Delete
        </button>
      </div>
    `;

    document.body.appendChild(this.backdrop);
    document.body.appendChild(this.modal);

    this.titleEl = this.modal.querySelector('[data-delete-title]');
    this.itemEl = this.modal.querySelector('[data-delete-item-name]');
    this.confirmBtn = this.modal.querySelector('[data-delete-confirm]');
  },

  bindEvents() {
    this.backdrop?.addEventListener('click', () => this.close());

    this.modal?.querySelectorAll('[data-delete-close]').forEach(btn => {
      btn.addEventListener('click', () => this.close());
    });

    this.confirmBtn?.addEventListener('click', () => this.confirm());

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.modal?.classList.contains('active')) {
        this.close();
      }
    });
  },

  open(trigger) {
    const itemName = (trigger.getAttribute('data-delete-item') || 'item').trim();
    const modalTitle = trigger.getAttribute('data-delete-title') || 'Confirm Deletion';

    this.activeTrigger = trigger;
    if (this.titleEl) this.titleEl.textContent = modalTitle;
    if (this.itemEl) this.itemEl.textContent = itemName;

    this.backdrop?.classList.add('active');
    this.modal?.classList.add('active');
    document.body.style.overflow = 'hidden';
  },

  close() {
    this.backdrop?.classList.remove('active');
    this.modal?.classList.remove('active');
    document.body.style.overflow = '';
    this.activeTrigger = null;
  },

  confirm() {
    const itemName = (this.activeTrigger?.getAttribute('data-delete-item') || 'item').trim();
    const itemLabel = itemName.charAt(0).toUpperCase() + itemName.slice(1);
    Toast.warning(`${itemLabel} deleted (demo action).`);
    this.close();
  }
};

const AdminPageEnhancements = {
  init() {
    this.prefillEditForms();
  },

  prefillEditForms() {
    document.querySelectorAll('textarea[data-initial-value]').forEach((textarea) => {
      textarea.value = textarea.dataset.initialValue || '';
    });
  }
};

// ============================================
// INITIALIZE APP
// ============================================
document.addEventListener('DOMContentLoaded', () => {
  // Core functionality
  HeaderScroll.init();
  ThemeManager.init();
  ChatWidget.init();
  MobileMenu.init();
  AdminSidebar.init();

  // Product related
  ProductGallery.init();
  QuantitySelector.init();
  VideoViews.init();

  // E-commerce
  Cart.init();
  Wishlist.init();
  Search.init();

  // UI Components
  Tabs.init();
  Accordion.init();
  LazyLoad.init();
  SmoothScroll.init();
  FormValidation.init();
  Toast.init();
  DeleteModal.init();
  AdminPageEnhancements.init();

  // Theme toggle buttons
  document.querySelectorAll('.theme-toggle').forEach(toggle => {
    toggle.addEventListener('click', () => ThemeManager.toggle());
  });

  console.log('E-Commerce App Initialized');
});

// Export for global access
window.App = {
  HeaderScroll,
  ThemeManager,
  ChatWidget,
  Cart,
  Wishlist,
  Toast,
  Search,
  DeleteModal
};
