<template>
  <NuxtLayout name="frontend">
    <section class="section">
      <div class="container">
        <div class="dashboard-layout">
          <!-- Sidebar -->
          <aside class="dashboard-sidebar">
            <div class="user-profile">
              <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&h=200&fit=crop" alt="User" class="user-avatar-lg">
              <h2 class="user-name">John Smith</h2>
              <p class="user-email">john.smith@email.com</p>
              <span class="user-badge"><i class="fas fa-crown"></i> Premium Member</span>
            </div>

            <nav class="dashboard-nav">
              <a href="#" class="dashboard-nav-link" :class="{ active: activeSection === 'dashboard' }" @click.prevent="activeSection = 'dashboard'">
                <i class="fas fa-home"></i> Dashboard
              </a>
              <a href="#" class="dashboard-nav-link" :class="{ active: activeSection === 'orders' }" @click.prevent="activeSection = 'orders'">
                <i class="fas fa-shopping-bag"></i> My Orders
              </a>
              <a href="#" class="dashboard-nav-link" :class="{ active: activeSection === 'wishlist' }" @click.prevent="activeSection = 'wishlist'">
                <i class="fas fa-heart"></i> Wishlist
              </a>
              <a href="#" class="dashboard-nav-link" :class="{ active: activeSection === 'addresses' }" @click.prevent="activeSection = 'addresses'">
                <i class="fas fa-map-marker-alt"></i> Addresses
              </a>
              <a href="#" class="dashboard-nav-link" :class="{ active: activeSection === 'payment' }" @click.prevent="activeSection = 'payment'">
                <i class="fas fa-credit-card"></i> Payment Methods
              </a>
              <a href="#" class="dashboard-nav-link" :class="{ active: activeSection === 'reviews' }" @click.prevent="activeSection = 'reviews'">
                <i class="fas fa-star"></i> My Reviews
              </a>
              <a href="#" class="dashboard-nav-link" :class="{ active: activeSection === 'notifications' }" @click.prevent="activeSection = 'notifications'">
                <i class="fas fa-bell"></i> Notifications
              </a>
              <a href="#" class="dashboard-nav-link" :class="{ active: activeSection === 'settings' }" @click.prevent="activeSection = 'settings'">
                <i class="fas fa-cog"></i> Settings
              </a>
              <NuxtLink to="/" class="dashboard-nav-link" style="color: var(--error);">
                <i class="fas fa-sign-out-alt"></i> Logout
              </NuxtLink>
            </nav>
          </aside>

          <!-- Main Content -->
          <div class="dashboard-content">
            <h1 class="text-2xl font-bold mb-6">Welcome back, John!</h1>

            <!-- Quick Stats -->
            <div class="quick-stats mb-6">
              <div class="quick-stat">
                <div class="quick-stat-value">12</div>
                <div class="quick-stat-label">Total Orders</div>
              </div>
              <div class="quick-stat">
                <div class="quick-stat-value">2</div>
                <div class="quick-stat-label">In Progress</div>
              </div>
              <div class="quick-stat">
                <div class="quick-stat-value">8</div>
                <div class="quick-stat-label">Wishlist Items</div>
              </div>
              <div class="quick-stat">
                <div class="quick-stat-value">1,250</div>
                <div class="quick-stat-label">Reward Points</div>
              </div>
            </div>

            <!-- Recent Orders -->
            <div class="dashboard-card">
              <div class="dashboard-card-header">
                <h3 class="dashboard-card-title">Recent Orders</h3>
                <a href="#" class="btn btn-secondary btn-sm">View All</a>
              </div>

              <div v-for="order in recentOrders" :key="order.id" class="order-item">
                <img :src="order.image" alt="Order" class="order-image">
                <div class="order-info">
                  <h4 class="font-semibold">{{ order.name }}</h4>
                  <p class="text-sm text-secondary">Order #{{ order.orderNumber }} | {{ order.date }}</p>
                  <p class="font-semibold text-accent mt-1">${{ order.price }}</p>
                </div>
                <div class="flex flex-col items-end gap-2">
                  <span class="order-status" :class="order.statusClass">{{ order.status }}</span>
                  <a href="#" class="text-sm text-accent">Track Order</a>
                </div>
              </div>
            </div>

            <!-- Wishlist -->
            <div class="dashboard-card">
              <div class="dashboard-card-header">
                <h3 class="dashboard-card-title">My Wishlist</h3>
                <a href="#" class="btn btn-secondary btn-sm">View All</a>
              </div>

              <div class="wishlist-grid">
                <div v-for="item in wishlistItems" :key="item.id" class="card product-card">
                  <div class="card-image">
                    <img :src="item.image" :alt="item.name">
                    <div class="card-actions" style="opacity: 1; transform: none;">
                      <button class="card-action-btn" style="background: var(--error);"><i class="fas fa-times"></i></button>
                    </div>
                  </div>
                  <div class="card-body">
                    <h3 class="card-title">{{ item.name }}</h3>
                    <div class="card-price"><span class="price-current">${{ item.price }}</span></div>
                    <button class="btn btn-primary btn-sm w-full mt-2">Add to Cart</button>
                  </div>
                </div>
              </div>
            </div>

            <!-- Saved Addresses -->
            <div class="dashboard-card">
              <div class="dashboard-card-header">
                <h3 class="dashboard-card-title">Saved Addresses</h3>
                <button class="btn btn-secondary btn-sm"><i class="fas fa-plus"></i> Add New</button>
              </div>

              <div class="grid md:grid-cols-2 gap-4">
                <div class="p-4 rounded-lg" style="border: 2px solid var(--primary); background: rgba(99, 102, 241, 0.05);">
                  <div class="flex items-center justify-between mb-2">
                    <span class="font-semibold">Home</span>
                    <span class="badge badge-info">Default</span>
                  </div>
                  <p class="text-secondary">
                    John Smith<br>
                    123 Main Street, Apt 4B<br>
                    New York, NY 10001<br>
                    Phone: +1 (555) 123-4567
                  </p>
                  <div class="flex gap-2 mt-3">
                    <button class="btn btn-ghost btn-sm">Edit</button>
                    <button class="btn btn-ghost btn-sm text-error">Delete</button>
                  </div>
                </div>

                <div class="p-4 rounded-lg" style="border: 1px solid var(--border-color);">
                  <div class="flex items-center justify-between mb-2">
                    <span class="font-semibold">Office</span>
                  </div>
                  <p class="text-secondary">
                    John Smith<br>
                    456 Business Ave, Floor 12<br>
                    New York, NY 10002<br>
                    Phone: +1 (555) 987-6543
                  </p>
                  <div class="flex gap-2 mt-3">
                    <button class="btn btn-ghost btn-sm">Edit</button>
                    <button class="btn btn-ghost btn-sm">Set Default</button>
                    <button class="btn btn-ghost btn-sm text-error">Delete</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </NuxtLayout>
</template>

<script setup>
definePageMeta({
  layout: false
})

const activeSection = ref('dashboard')

const recentOrders = ref([
  { id: 1, name: 'Premium Smart Watch Pro Max', orderNumber: '12345', date: 'Mar 15, 2024', price: '199.99', status: 'Delivered', statusClass: 'delivered', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=160&h=160&fit=crop' },
  { id: 2, name: 'Air Max Running Shoes', orderNumber: '12344', date: 'Mar 12, 2024', price: '149.99', status: 'Shipped', statusClass: 'shipped', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=160&h=160&fit=crop' },
  { id: 3, name: 'Wireless Headphones Pro', orderNumber: '12343', date: 'Mar 10, 2024', price: '299.99', status: 'Processing', statusClass: 'processing', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=160&h=160&fit=crop' }
])

const wishlistItems = ref([
  { id: 1, name: 'Luxury Perfume', price: '89.99', image: 'https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=400&h=400&fit=crop' },
  { id: 2, name: 'Classic Sneakers', price: '119.99', image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400&h=400&fit=crop' },
  { id: 3, name: 'Polaroid Camera', price: '79.99', image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400&h=400&fit=crop' }
])
</script>

<style scoped>
.dashboard-layout {
  display: grid;
  gap: 2rem;
}
@media (min-width: 1024px) {
  .dashboard-layout {
    grid-template-columns: 280px 1fr;
  }
}
.dashboard-sidebar {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-xl);
  padding: 1.5rem;
  height: fit-content;
}
.user-profile {
  text-align: center;
  padding-bottom: 1.5rem;
  border-bottom: 1px solid var(--border-color);
  margin-bottom: 1.5rem;
}
.user-avatar-lg {
  width: 100px;
  height: 100px;
  border-radius: 50%;
  margin: 0 auto 1rem;
  border: 4px solid var(--primary);
  object-fit: cover;
}
.user-name {
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--text-primary);
}
.user-email {
  font-size: 0.875rem;
  color: var(--text-secondary);
}
.user-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  padding: 0.25rem 0.75rem;
  margin-top: 0.5rem;
  font-size: 0.75rem;
  font-weight: 600;
  background: var(--gradient-primary);
  color: white;
  border-radius: var(--radius-full);
}
.dashboard-nav {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}
.dashboard-nav-link {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.875rem 1rem;
  font-size: 0.9375rem;
  font-weight: 500;
  color: var(--text-secondary);
  border-radius: var(--radius);
  transition: all 0.2s;
}
.dashboard-nav-link:hover {
  color: var(--text-primary);
  background: var(--bg-hover);
}
.dashboard-nav-link.active {
  color: var(--primary);
  background: rgba(99, 102, 241, 0.1);
}
.dashboard-nav-link i {
  width: 20px;
  text-align: center;
}
.dashboard-card {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  padding: 1.5rem;
  margin-bottom: 1.5rem;
}
.dashboard-card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1rem;
}
.dashboard-card-title {
  font-size: 1.125rem;
  font-weight: 600;
  color: var(--text-primary);
}
.order-item {
  display: flex;
  gap: 1rem;
  padding: 1rem;
  border: 1px solid var(--border-color);
  border-radius: var(--radius);
  margin-bottom: 0.75rem;
}
.order-image {
  width: 80px;
  height: 80px;
  border-radius: var(--radius);
  object-fit: cover;
}
.order-info {
  flex: 1;
}
.order-status {
  padding: 0.25rem 0.75rem;
  font-size: 0.75rem;
  font-weight: 600;
  border-radius: var(--radius-full);
}
.order-status.delivered {
  background: rgba(34, 197, 94, 0.1);
  color: var(--success);
}
.order-status.processing {
  background: rgba(59, 130, 246, 0.1);
  color: var(--info);
}
.order-status.shipped {
  background: rgba(245, 158, 11, 0.1);
  color: var(--warning);
}
.quick-stats {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
}
@media (min-width: 768px) {
  .quick-stats {
    grid-template-columns: repeat(4, 1fr);
  }
}
.quick-stat {
  padding: 1.25rem;
  background: var(--bg-secondary);
  border-radius: var(--radius-lg);
  text-align: center;
}
.quick-stat-value {
  font-size: 1.75rem;
  font-weight: 800;
  color: var(--text-primary);
}
.quick-stat-label {
  font-size: 0.8125rem;
  color: var(--text-secondary);
}
.wishlist-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
}
@media (min-width: 768px) {
  .wishlist-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}
</style>
