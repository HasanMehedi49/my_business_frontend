<template>
  <div class="admin-layout">
    <!-- Sidebar -->
    <aside class="admin-sidebar" :class="{ open: sidebarOpen }">
      <div class="admin-sidebar-header">
        <NuxtLink to="/" class="logo">
          <div class="logo-icon"><i class="fas fa-bolt"></i></div>
          <span>ShopVibe</span>
        </NuxtLink>
      </div>

      <nav class="admin-sidebar-nav">
        <div class="admin-nav-section">
          <div class="admin-nav-title">Main</div>
          <NuxtLink to="/admin" class="admin-nav-link" :class="{ active: route.path === '/admin' }">
            <span class="admin-nav-icon"><i class="fas fa-home"></i></span>
            Dashboard
          </NuxtLink>
        </div>

        <div class="admin-nav-section">
          <div class="admin-nav-title">E-Commerce</div>
          <NuxtLink to="/admin/products" class="admin-nav-link" :class="{ active: route.path.startsWith('/admin/products') }">
            <span class="admin-nav-icon"><i class="fas fa-box"></i></span>
            Products
          </NuxtLink>
          <NuxtLink to="/admin/categories" class="admin-nav-link" :class="{ active: route.path.startsWith('/admin/categories') }">
            <span class="admin-nav-icon"><i class="fas fa-tags"></i></span>
            Categories
          </NuxtLink>
          <NuxtLink to="/admin/orders" class="admin-nav-link" :class="{ active: route.path.startsWith('/admin/orders') }">
            <span class="admin-nav-icon"><i class="fas fa-shopping-cart"></i></span>
            Orders
          </NuxtLink>
          <NuxtLink to="/admin/customers" class="admin-nav-link" :class="{ active: route.path.startsWith('/admin/customers') }">
            <span class="admin-nav-icon"><i class="fas fa-users"></i></span>
            Customers
          </NuxtLink>
        </div>

        <div class="admin-nav-section">
          <div class="admin-nav-title">Marketing</div>
          <NuxtLink to="/admin/banners" class="admin-nav-link" :class="{ active: route.path.startsWith('/admin/banners') }">
            <span class="admin-nav-icon"><i class="fas fa-images"></i></span>
            Banners
          </NuxtLink>
          <NuxtLink to="/admin/flash-sales" class="admin-nav-link" :class="{ active: route.path.startsWith('/admin/flash-sales') }">
            <span class="admin-nav-icon"><i class="fas fa-bolt"></i></span>
            Flash Sales
          </NuxtLink>
          <NuxtLink to="/admin/promotions" class="admin-nav-link" :class="{ active: route.path.startsWith('/admin/promotions') }">
            <span class="admin-nav-icon"><i class="fas fa-percent"></i></span>
            Promotions
          </NuxtLink>
          <NuxtLink to="/admin/coupons" class="admin-nav-link" :class="{ active: route.path.startsWith('/admin/coupons') }">
            <span class="admin-nav-icon"><i class="fas fa-ticket-alt"></i></span>
            Coupons
          </NuxtLink>
        </div>

        <div class="admin-nav-section">
          <div class="admin-nav-title">Content</div>
          <NuxtLink to="/admin/videos" class="admin-nav-link" :class="{ active: route.path.startsWith('/admin/videos') }">
            <span class="admin-nav-icon"><i class="fas fa-play-circle"></i></span>
            Videos
          </NuxtLink>
          <NuxtLink to="/admin/reviews" class="admin-nav-link" :class="{ active: route.path.startsWith('/admin/reviews') }">
            <span class="admin-nav-icon"><i class="fas fa-star"></i></span>
            Reviews
          </NuxtLink>
          <NuxtLink to="/admin/features" class="admin-nav-link" :class="{ active: route.path.startsWith('/admin/features') }">
            <span class="admin-nav-icon"><i class="fas fa-gem"></i></span>
            Features
          </NuxtLink>
        </div>

        <div class="admin-nav-section">
          <div class="admin-nav-title">Support</div>
          <NuxtLink to="/admin/messages" class="admin-nav-link" :class="{ active: route.path.startsWith('/admin/messages') }">
            <span class="admin-nav-icon"><i class="fas fa-envelope"></i></span>
            Messages
          </NuxtLink>
          <NuxtLink to="/admin/subscribers" class="admin-nav-link" :class="{ active: route.path.startsWith('/admin/subscribers') }">
            <span class="admin-nav-icon"><i class="fas fa-bell"></i></span>
            Subscribers
          </NuxtLink>
        </div>

        <div class="admin-nav-section">
          <div class="admin-nav-title">Reports</div>
          <NuxtLink to="/admin/reports" class="admin-nav-link" :class="{ active: route.path === '/admin/reports' }">
            <span class="admin-nav-icon"><i class="fas fa-chart-bar"></i></span>
            Reports
          </NuxtLink>
          <NuxtLink to="/admin/analytics" class="admin-nav-link" :class="{ active: route.path === '/admin/analytics' }">
            <span class="admin-nav-icon"><i class="fas fa-chart-line"></i></span>
            Analytics
          </NuxtLink>
        </div>

        <div class="admin-nav-section">
          <div class="admin-nav-title">Settings</div>
          <NuxtLink to="/admin/settings" class="admin-nav-link" :class="{ active: route.path === '/admin/settings' }">
            <span class="admin-nav-icon"><i class="fas fa-cog"></i></span>
            Settings
          </NuxtLink>
        </div>
      </nav>
    </aside>

    <!-- Sidebar Overlay -->
    <div class="admin-sidebar-overlay" :class="{ visible: sidebarOpen }" @click="sidebarOpen = false"></div>

    <!-- Main Content -->
    <div class="admin-content">
      <!-- Header -->
      <header class="admin-header">
        <div class="admin-header-left">
          <button class="admin-menu-btn" @click="sidebarOpen = !sidebarOpen">
            <i class="fas fa-bars"></i>
          </button>
          <h1 class="admin-page-title">{{ pageTitle }}</h1>
        </div>
        
        <div class="admin-header-center">
          <div class="admin-search">
            <i class="fas fa-search"></i>
            <input type="text" placeholder="Search anything..." v-model="searchQuery">
            <kbd>⌘K</kbd>
          </div>
        </div>

        <div class="admin-header-right">
          <!-- Theme Toggle -->
          <button class="header-icon-btn theme-btn" @click="toggleTheme" :title="theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'">
            <i :class="theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon'"></i>
          </button>

          <!-- Notifications -->
          <button class="header-icon-btn notification-btn">
            <i class="fas fa-bell"></i>
            <span class="notification-badge">3</span>
          </button>

          <!-- Messages -->
          <button class="header-icon-btn">
            <i class="fas fa-envelope"></i>
          </button>

          <!-- Fullscreen -->
          <button class="header-icon-btn desktop-only" @click="toggleFullscreen">
            <i :class="isFullscreen ? 'fas fa-compress' : 'fas fa-expand'"></i>
          </button>

          <!-- User Profile Dropdown -->
          <div class="admin-user-dropdown" @click="userDropdownOpen = !userDropdownOpen" v-click-outside="closeUserDropdown">
            <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop" alt="Admin" class="admin-user-avatar">
            <div class="admin-user-info">
              <span class="admin-user-name">{{ user?.name || 'Admin' }}</span>
              <span class="admin-user-role">Administrator</span>
            </div>
            <i class="fas fa-chevron-down"></i>
            
            <!-- Dropdown Menu -->
            <div class="user-dropdown-menu" :class="{ open: userDropdownOpen }">
              <NuxtLink to="/admin/profile" class="dropdown-item">
                <i class="fas fa-user"></i> My Profile
              </NuxtLink>
              <NuxtLink to="/admin/settings" class="dropdown-item">
                <i class="fas fa-cog"></i> Settings
              </NuxtLink>
              <div class="dropdown-divider"></div>
              <button class="dropdown-item logout" @click="handleLogout">
                <i class="fas fa-sign-out-alt"></i> Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      <!-- Main -->
      <main class="admin-main">
        <slot />
      </main>
    </div>
  </div>
</template>

<script setup>
const route = useRoute()
const { user, logout } = useAuth()

const sidebarOpen = ref(false)
const theme = ref('light')
const searchQuery = ref('')
const userDropdownOpen = ref(false)
const isFullscreen = ref(false)

const pageTitle = computed(() => {
  const path = route.path
  if (path === '/admin') return 'Dashboard'
  if (path.startsWith('/admin/products')) return 'Products'
  if (path.startsWith('/admin/categories')) return 'Categories'
  if (path.startsWith('/admin/orders')) return 'Orders'
  if (path.startsWith('/admin/customers')) return 'Customers'
  if (path.startsWith('/admin/banners')) return 'Banners'
  if (path.startsWith('/admin/flash-sales')) return 'Flash Sales'
  if (path.startsWith('/admin/promotions')) return 'Promotions'
  if (path.startsWith('/admin/coupons')) return 'Coupons'
  if (path.startsWith('/admin/videos')) return 'Videos'
  if (path.startsWith('/admin/reviews')) return 'Reviews'
  if (path.startsWith('/admin/features')) return 'Features'
  if (path.startsWith('/admin/messages')) return 'Messages'
  if (path.startsWith('/admin/subscribers')) return 'Subscribers'
  if (path === '/admin/reports') return 'Reports'
  if (path === '/admin/analytics') return 'Analytics'
  if (path === '/admin/settings') return 'Settings'
  if (path === '/admin/profile') return 'Profile'
  return 'Admin'
})

const applyTheme = (newTheme) => {
  document.documentElement.setAttribute('data-theme', newTheme)
  document.body.setAttribute('data-theme', newTheme)
}

const toggleTheme = () => {
  theme.value = theme.value === 'light' ? 'dark' : 'light'
  localStorage.setItem('theme', theme.value)
  applyTheme(theme.value)
}

const toggleFullscreen = () => {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen()
    isFullscreen.value = true
  } else {
    document.exitFullscreen()
    isFullscreen.value = false
  }
}

const closeUserDropdown = () => {
  userDropdownOpen.value = false
}

const handleLogout = async () => {
  await logout()
}

// Custom directive for click outside
const vClickOutside = {
  mounted(el, binding) {
    el._clickOutside = (event) => {
      if (!(el === event.target || el.contains(event.target))) {
        binding.value()
      }
    }
    document.addEventListener('click', el._clickOutside)
  },
  unmounted(el) {
    document.removeEventListener('click', el._clickOutside)
  }
}

onMounted(() => {
  const savedTheme = localStorage.getItem('theme')
  if (savedTheme) {
    theme.value = savedTheme
  } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
    theme.value = 'dark'
  }
  applyTheme(theme.value)

  document.addEventListener('fullscreenchange', () => {
    isFullscreen.value = !!document.fullscreenElement
  })
})

// Close sidebar on route change (mobile)
watch(() => route.path, () => {
  sidebarOpen.value = false
})
</script>

<style scoped>
.admin-sidebar-overlay {
  display: none;
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  z-index: 99;
}

.admin-sidebar-overlay.visible {
  display: block;
}

@media (max-width: 1024px) {
  .admin-sidebar {
    transform: translateX(-100%);
    transition: transform 0.3s ease;
  }

  .admin-sidebar.open {
    transform: translateX(0);
  }
}

/* Header Styles */
.admin-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.75rem 1.5rem;
  background: var(--bg-card);
  border-bottom: 1px solid var(--border-color);
  position: sticky;
  top: 0;
  z-index: 50;
  backdrop-filter: blur(10px);
}

.admin-header-left {
  display: flex;
  align-items: center;
  gap: 1rem;
  min-width: 200px;
}

.admin-menu-btn {
  display: none;
  width: 40px;
  height: 40px;
  border: none;
  background: var(--bg-secondary);
  border-radius: 10px;
  color: var(--text-secondary);
  cursor: pointer;
  transition: all 0.2s;
}

.admin-menu-btn:hover {
  background: var(--primary);
  color: white;
}

@media (max-width: 1024px) {
  .admin-menu-btn {
    display: flex;
    align-items: center;
    justify-content: center;
  }
}

.admin-page-title {
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--text-primary);
  margin: 0;
}

.admin-header-center {
  flex: 1;
  max-width: 500px;
  display: none;
}

@media (min-width: 768px) {
  .admin-header-center {
    display: block;
  }
}

.admin-search {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.625rem 1rem;
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: 12px;
  transition: all 0.2s;
}

.admin-search:focus-within {
  border-color: var(--primary);
  box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
}

.admin-search i {
  color: var(--text-tertiary);
  font-size: 0.875rem;
}

.admin-search input {
  flex: 1;
  border: none;
  background: none;
  outline: none;
  font-size: 0.875rem;
  color: var(--text-primary);
}

.admin-search input::placeholder {
  color: var(--text-tertiary);
}

.admin-search kbd {
  padding: 0.25rem 0.5rem;
  background: var(--bg-tertiary);
  border-radius: 6px;
  font-size: 0.75rem;
  color: var(--text-tertiary);
  font-family: inherit;
}

.admin-header-right {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.header-icon-btn {
  position: relative;
  width: 40px;
  height: 40px;
  border: none;
  background: var(--bg-secondary);
  border-radius: 10px;
  color: var(--text-secondary);
  cursor: pointer;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1rem;
}

.header-icon-btn:hover {
  background: var(--primary);
  color: white;
  transform: translateY(-2px);
}

.header-icon-btn.theme-btn:hover {
  background: linear-gradient(135deg, #f59e0b, #f97316);
}

.notification-badge {
  position: absolute;
  top: -2px;
  right: -2px;
  min-width: 18px;
  height: 18px;
  padding: 0 5px;
  background: linear-gradient(135deg, #ef4444, #dc2626);
  border-radius: 9px;
  font-size: 0.625rem;
  font-weight: 600;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
}

.desktop-only {
  display: none;
}

@media (min-width: 1024px) {
  .desktop-only {
    display: flex;
  }
}

/* User Dropdown */
.admin-user-dropdown {
  position: relative;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.5rem;
  padding-right: 1rem;
  background: var(--bg-secondary);
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.2s;
  margin-left: 0.5rem;
}

.admin-user-dropdown:hover {
  background: var(--bg-tertiary);
}

.admin-user-avatar {
  width: 36px;
  height: 36px;
  border-radius: 10px;
  object-fit: cover;
  border: 2px solid var(--primary);
}

.admin-user-info {
  display: none;
  flex-direction: column;
  line-height: 1.2;
}

@media (min-width: 768px) {
  .admin-user-info {
    display: flex;
  }
}

.admin-user-name {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--text-primary);
}

.admin-user-role {
  font-size: 0.75rem;
  color: var(--text-tertiary);
}

.admin-user-dropdown i.fa-chevron-down {
  font-size: 0.75rem;
  color: var(--text-tertiary);
  transition: transform 0.2s;
}

.admin-user-dropdown:hover i.fa-chevron-down {
  color: var(--primary);
}

/* User Dropdown Menu */
.user-dropdown-menu {
  position: absolute;
  top: calc(100% + 8px);
  right: 0;
  min-width: 200px;
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: 12px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.15);
  opacity: 0;
  visibility: hidden;
  transform: translateY(-10px);
  transition: all 0.2s;
  z-index: 100;
  overflow: hidden;
}

.user-dropdown-menu.open {
  opacity: 1;
  visibility: visible;
  transform: translateY(0);
}

.dropdown-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem 1rem;
  color: var(--text-secondary);
  text-decoration: none;
  transition: all 0.15s;
  font-size: 0.875rem;
  border: none;
  background: none;
  width: 100%;
  cursor: pointer;
  text-align: left;
}

.dropdown-item:hover {
  background: var(--bg-secondary);
  color: var(--text-primary);
}

.dropdown-item i {
  width: 16px;
  text-align: center;
  color: var(--text-tertiary);
}

.dropdown-item:hover i {
  color: var(--primary);
}

.dropdown-item.logout {
  color: #ef4444;
}

.dropdown-item.logout:hover {
  background: rgba(239, 68, 68, 0.1);
  color: #ef4444;
}

.dropdown-item.logout i {
  color: #ef4444;
}

.dropdown-divider {
  height: 1px;
  background: var(--border-color);
  margin: 0.5rem 0;
}
</style>
