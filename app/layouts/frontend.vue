<template>
  <div class="min-h-screen" :data-theme="theme">
    <!-- Header -->
    <header class="header">
      <!-- Top Bar -->
      <div class="header-top">
        <div class="container flex items-center justify-between">
          <div class="flex items-center gap-4">
            <span><i class="fas fa-truck"></i> Free shipping on orders $50+</span>
          </div>
          <div class="flex items-center gap-4">
            <a href="#">Help</a>
            <a href="#">Track Order</a>
            <div class="theme-toggle" :class="{ active: theme === 'dark' }" title="Toggle theme" @click="toggleTheme">
              <div class="theme-toggle-track">
                <i class="fas fa-sun"></i>
                <i class="fas fa-moon"></i>
              </div>
              <div class="theme-toggle-thumb"></div>
            </div>
          </div>
        </div>
      </div>

      <!-- Main Header -->
      <div class="header-main">
        <div class="container">
          <div class="header-content">
            <!-- Logo -->
            <NuxtLink to="/" class="logo">
              <div class="logo-icon">
                <i class="fas fa-bolt"></i>
              </div>
              <span>ShopVibe</span>
            </NuxtLink>

            <!-- Search -->
            <div class="header-search search-wrapper">
              <i class="fas fa-search search-icon"></i>
              <input type="text" class="search-input" placeholder="Search products, brands, categories...">
            </div>

            <!-- Navigation -->
            <nav class="nav-main">
              <ul class="nav-list">
                <li><NuxtLink to="/" class="nav-link" :class="{ active: route.path === '/' }">Home</NuxtLink></li>
                <li><NuxtLink to="/products" class="nav-link" :class="{ active: route.path.startsWith('/products') }">Shop</NuxtLink></li>
                <li><NuxtLink to="/videos" class="nav-link" :class="{ active: route.path === '/videos' }">Videos</NuxtLink></li>
                <li><NuxtLink to="/reviews" class="nav-link" :class="{ active: route.path === '/reviews' }">Reviews</NuxtLink></li>
              </ul>
            </nav>

            <!-- Actions -->
            <div class="header-actions">
              <button class="btn btn-ghost btn-icon mobile-menu-btn" @click="mobileMenuOpen = true">
                <i class="fas fa-bars"></i>
              </button>
              <button class="btn btn-ghost btn-icon" title="Search">
                <i class="fas fa-search"></i>
              </button>
              <NuxtLink to="/dashboard" class="btn btn-ghost btn-icon" title="Account">
                <i class="fas fa-user"></i>
              </NuxtLink>
              <a href="#" class="btn btn-ghost btn-icon" title="Wishlist">
                <i class="fas fa-heart"></i>
              </a>
              <NuxtLink to="/cart" class="btn btn-ghost btn-icon cart-btn" title="Cart">
                <i class="fas fa-shopping-bag"></i>
                <span class="cart-count">3</span>
              </NuxtLink>
            </div>
          </div>
        </div>
      </div>
    </header>

    <!-- Mobile Menu -->
    <div class="mobile-menu" :class="{ active: mobileMenuOpen }">
      <div class="mobile-menu-header">
        <NuxtLink to="/" class="logo">
          <div class="logo-icon">
            <i class="fas fa-bolt"></i>
          </div>
          <span>ShopVibe</span>
        </NuxtLink>
        <button class="btn btn-ghost btn-icon mobile-menu-close" @click="mobileMenuOpen = false">
          <i class="fas fa-times"></i>
        </button>
      </div>
      <div class="mobile-menu-nav">
        <div class="search-wrapper mb-4">
          <i class="fas fa-search search-icon"></i>
          <input type="text" class="search-input" placeholder="Search...">
        </div>
        <NuxtLink to="/" class="mobile-nav-link" @click="mobileMenuOpen = false">
          <i class="fas fa-home"></i> Home
        </NuxtLink>
        <NuxtLink to="/products" class="mobile-nav-link" @click="mobileMenuOpen = false">
          <i class="fas fa-store"></i> Shop
        </NuxtLink>
        <NuxtLink to="/videos" class="mobile-nav-link" @click="mobileMenuOpen = false">
          <i class="fas fa-play-circle"></i> Videos
        </NuxtLink>
        <NuxtLink to="/reviews" class="mobile-nav-link" @click="mobileMenuOpen = false">
          <i class="fas fa-star"></i> Reviews
        </NuxtLink>
        <NuxtLink to="/cart" class="mobile-nav-link" @click="mobileMenuOpen = false">
          <i class="fas fa-shopping-bag"></i> Cart
        </NuxtLink>
        <NuxtLink to="/dashboard" class="mobile-nav-link" @click="mobileMenuOpen = false">
          <i class="fas fa-user"></i> My Account
        </NuxtLink>
        <hr style="margin: 1rem 0; border-color: var(--border-color);">
        <NuxtLink to="/admin" class="mobile-nav-link" @click="mobileMenuOpen = false">
          <i class="fas fa-cog"></i> Admin Panel
        </NuxtLink>
      </div>
    </div>

    <!-- Main Content -->
    <main>
      <slot />
    </main>

    <!-- Footer -->
    <footer class="footer">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            <NuxtLink to="/" class="logo">
              <div class="logo-icon">
                <i class="fas fa-bolt"></i>
              </div>
              <span>ShopVibe</span>
            </NuxtLink>
            <p>Your destination for the latest trends in fashion, electronics, and more. Shop with confidence.</p>
            <div class="footer-social">
              <a href="#" class="social-link"><i class="fab fa-facebook-f"></i></a>
              <a href="#" class="social-link"><i class="fab fa-twitter"></i></a>
              <a href="#" class="social-link"><i class="fab fa-instagram"></i></a>
              <a href="#" class="social-link"><i class="fab fa-youtube"></i></a>
            </div>
          </div>
          <div class="footer-column">
            <h4>Shop</h4>
            <nav class="footer-links">
              <a href="#" class="footer-link">New Arrivals</a>
              <a href="#" class="footer-link">Best Sellers</a>
              <a href="#" class="footer-link">Sale Items</a>
              <a href="#" class="footer-link">Gift Cards</a>
            </nav>
          </div>
          <div class="footer-column">
            <h4>Support</h4>
            <nav class="footer-links">
              <a href="#" class="footer-link">Contact Us</a>
              <a href="#" class="footer-link">FAQs</a>
              <a href="#" class="footer-link">Shipping Info</a>
              <a href="#" class="footer-link">Returns</a>
            </nav>
          </div>
          <div class="footer-column">
            <h4>Company</h4>
            <nav class="footer-links">
              <a href="#" class="footer-link">About Us</a>
              <a href="#" class="footer-link">Careers</a>
              <a href="#" class="footer-link">Press</a>
              <a href="#" class="footer-link">Blog</a>
            </nav>
          </div>
          <div class="footer-column">
            <h4>Legal</h4>
            <nav class="footer-links">
              <a href="#" class="footer-link">Privacy Policy</a>
              <a href="#" class="footer-link">Terms of Service</a>
              <a href="#" class="footer-link">Cookie Policy</a>
            </nav>
          </div>
        </div>
        <div class="footer-bottom">
          <p class="footer-copyright">2024 ShopVibe. All rights reserved.</p>
          <div class="footer-payments">
            <div class="payment-icon" style="background: #1A1F71;"></div>
            <div class="payment-icon" style="background: #FF5F00;"></div>
            <div class="payment-icon" style="background: #003087;"></div>
            <div class="payment-icon" style="background: #000;"></div>
          </div>
        </div>
      </div>
    </footer>

    <!-- Chat Widget -->
    <div class="chat-widget" :class="{ open: chatOpen }">
      <div class="chat-box">
        <div class="chat-header">
          <div class="chat-header-info">
            <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop" alt="Support" class="chat-avatar">
            <div>
              <div class="font-semibold">Support Team</div>
              <div class="chat-status">
                <span class="chat-status-dot"></span>
                Online
              </div>
            </div>
          </div>
          <button class="btn btn-ghost btn-icon btn-sm" style="color: white;" @click="chatOpen = false">
            <i class="fas fa-times"></i>
          </button>
        </div>
        <div class="chat-messages">
          <div class="chat-message incoming">
            Welcome to ShopVibe. How can I help you today?
          </div>
        </div>
        <div class="chat-quick-actions">
          <button class="quick-action-btn">Track Order</button>
          <button class="quick-action-btn">Returns</button>
          <button class="quick-action-btn">Product Help</button>
        </div>
        <div class="chat-input-area">
          <input type="text" class="chat-input" placeholder="Type a message...">
          <button class="chat-send-btn">
            <i class="fas fa-paper-plane"></i>
          </button>
        </div>
      </div>
      <button class="chat-toggle" @click="chatOpen = !chatOpen">
        <i class="fas fa-comment-dots"></i>
        <span class="badge" v-if="!chatOpen">1</span>
      </button>
    </div>
  </div>
</template>

<script setup>
const route = useRoute()
const mobileMenuOpen = ref(false)
const chatOpen = ref(false)

// Theme management
const theme = ref('light')

const applyTheme = (newTheme) => {
  document.documentElement.setAttribute('data-theme', newTheme)
  document.body.setAttribute('data-theme', newTheme)
}

const toggleTheme = () => {
  theme.value = theme.value === 'light' ? 'dark' : 'light'
  localStorage.setItem('theme', theme.value)
  applyTheme(theme.value)
}

// Load saved theme on mount
onMounted(() => {
  const savedTheme = localStorage.getItem('theme')
  if (savedTheme) {
    theme.value = savedTheme
  } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
    theme.value = 'dark'
  }
  applyTheme(theme.value)
})

// Watch for theme changes
watch(theme, (newTheme) => {
  applyTheme(newTheme)
})
</script>

<style>
.footer {
  background-color: var(--bg-secondary);
  padding: 3rem 0 1.5rem;
  margin-top: 2rem;
}
.footer-grid {
  display: grid;
  gap: 2rem;
  margin-bottom: 2rem;
}
@media (min-width: 768px) {
  .footer-grid {
    grid-template-columns: 2fr repeat(4, 1fr);
  }
}
.footer-brand p {
  color: var(--text-secondary);
  margin: 1rem 0;
  font-size: 0.9375rem;
}
.footer-social {
  display: flex;
  gap: 0.75rem;
}
.social-link {
  width: 2.25rem;
  height: 2.25rem;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--bg-tertiary);
  border-radius: var(--radius-full);
  color: var(--text-secondary);
  transition: all 0.2s;
}
.social-link:hover {
  background-color: var(--primary);
  color: white;
}
.footer-column h4 {
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 1rem;
}
.footer-links {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}
.footer-link {
  color: var(--text-secondary);
  font-size: 0.9375rem;
  transition: color 0.2s;
}
.footer-link:hover {
  color: var(--primary);
}
.footer-bottom {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding-top: 1.5rem;
  border-top: 1px solid var(--border-color);
}
.footer-copyright {
  color: var(--text-tertiary);
  font-size: 0.875rem;
}
.footer-payments {
  display: flex;
  gap: 0.5rem;
}
.payment-icon {
  width: 40px;
  height: 25px;
  border-radius: 4px;
}

/* Chat Widget Styles */
.chat-widget { position: fixed; bottom: 24px; right: 24px; z-index: 9999; }
.chat-toggle { width: 60px; height: 60px; border-radius: 50%; background: var(--gradient-primary); border: none; color: white; font-size: 1.5rem; cursor: pointer; box-shadow: 0 4px 20px rgba(102, 126, 234, 0.4); transition: all 0.3s ease; display: flex; align-items: center; justify-content: center; position: relative; }
.chat-toggle:hover { transform: scale(1.1); }
.chat-toggle .badge { position: absolute; top: -5px; right: -5px; background: #ff4757; color: white; font-size: 0.75rem; width: 22px; height: 22px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: 700; }
.chat-box { position: absolute; bottom: 75px; right: 0; width: 360px; max-width: calc(100vw - 48px); background: var(--bg-primary); border-radius: 16px; box-shadow: 0 10px 40px rgba(0,0,0,0.2); overflow: hidden; transform: scale(0) translateY(20px); transform-origin: bottom right; opacity: 0; visibility: hidden; transition: all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55); }
.chat-widget.open .chat-box { transform: scale(1) translateY(0); opacity: 1; visibility: visible; }
.chat-header { background: var(--gradient-primary); color: white; padding: 1rem; display: flex; align-items: center; justify-content: space-between; }
.chat-header-info { display: flex; align-items: center; gap: 0.75rem; }
.chat-avatar { width: 45px; height: 45px; border-radius: 50%; object-fit: cover; border: 2px solid rgba(255,255,255,0.3); }
.chat-status { display: flex; align-items: center; gap: 0.5rem; font-size: 0.8rem; opacity: 0.9; }
.chat-status-dot { width: 8px; height: 8px; background: #2ecc71; border-radius: 50%; }
.chat-messages { height: 300px; overflow-y: auto; padding: 1rem; display: flex; flex-direction: column; gap: 0.75rem; background: var(--bg-secondary); }
.chat-message { max-width: 80%; padding: 0.75rem 1rem; border-radius: 16px; font-size: 0.9rem; line-height: 1.4; }
.chat-message.incoming { background: var(--bg-primary); align-self: flex-start; border-bottom-left-radius: 4px; box-shadow: 0 2px 8px rgba(0,0,0,0.08); }
.chat-input-area { display: flex; align-items: center; gap: 0.75rem; padding: 1rem; border-top: 1px solid var(--border-color); background: var(--bg-primary); }
.chat-input { flex: 1; border: 1px solid var(--border-color); border-radius: 25px; padding: 0.75rem 1rem; font-size: 0.9rem; outline: none; }
.chat-send-btn { width: 45px; height: 45px; border-radius: 50%; background: var(--gradient-primary); border: none; color: white; cursor: pointer; display: flex; align-items: center; justify-content: center; }
.chat-quick-actions { display: flex; gap: 0.5rem; padding: 0 1rem 1rem; flex-wrap: wrap; }
.quick-action-btn { background: var(--bg-secondary); border: 1px solid var(--border-color); border-radius: 20px; padding: 0.5rem 1rem; font-size: 0.8rem; cursor: pointer; }

/* Theme Toggle Styles */
.theme-toggle {
  position: relative;
  width: 60px;
  height: 28px;
  cursor: pointer;
}
.theme-toggle-track {
  position: absolute;
  inset: 0;
  background: var(--bg-tertiary);
  border-radius: 9999px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 6px;
  transition: background 0.3s;
}
.theme-toggle-track i {
  font-size: 12px;
  color: var(--text-secondary);
  transition: color 0.3s;
}
.theme-toggle-track .fa-sun {
  color: #f59e0b;
}
.theme-toggle-track .fa-moon {
  color: #6366f1;
}
.theme-toggle-thumb {
  position: absolute;
  top: 2px;
  left: 2px;
  width: 24px;
  height: 24px;
  background: white;
  border-radius: 50%;
  box-shadow: 0 2px 4px rgba(0,0,0,0.2);
  transition: transform 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55);
}
.theme-toggle.active .theme-toggle-thumb {
  transform: translateX(32px);
}
.theme-toggle.active .theme-toggle-track {
  background: #374151;
}
</style>
