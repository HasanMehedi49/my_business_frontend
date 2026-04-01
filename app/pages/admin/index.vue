<template>
  <NuxtLayout name="admin">
    <!-- Welcome Banner -->
    <div class="p-6 rounded-xl mb-6" style="background: var(--gradient-primary); color: white;">
      <div class="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 class="text-2xl font-bold mb-1">Welcome back, Admin!</h2>
          <p style="opacity: 0.9;">Here's what's happening with your store today.</p>
        </div>
        <NuxtLink to="/" class="btn" style="background: white; color: var(--primary);">
          <i class="fas fa-external-link-alt"></i> View Store
        </NuxtLink>
      </div>
    </div>

    <!-- Stats -->
    <div class="admin-stats">
      <div class="stat-card">
        <div class="stat-header">
          <div class="stat-icon purple"><i class="fas fa-dollar-sign"></i></div>
          <div class="stat-change positive"><i class="fas fa-arrow-up"></i> 12.5%</div>
        </div>
        <div class="stat-value">$45,678</div>
        <div class="stat-label">Total Revenue</div>
      </div>

      <div class="stat-card">
        <div class="stat-header">
          <div class="stat-icon pink"><i class="fas fa-shopping-bag"></i></div>
          <div class="stat-change positive"><i class="fas fa-arrow-up"></i> 8.2%</div>
        </div>
        <div class="stat-value">1,234</div>
        <div class="stat-label">Total Orders</div>
      </div>

      <div class="stat-card">
        <div class="stat-header">
          <div class="stat-icon green"><i class="fas fa-users"></i></div>
          <div class="stat-change positive"><i class="fas fa-arrow-up"></i> 15.3%</div>
        </div>
        <div class="stat-value">8,456</div>
        <div class="stat-label">Total Customers</div>
      </div>

      <div class="stat-card">
        <div class="stat-header">
          <div class="stat-icon orange"><i class="fas fa-play-circle"></i></div>
          <div class="stat-change positive"><i class="fas fa-arrow-up"></i> 24.1%</div>
        </div>
        <div class="stat-value">2.4M</div>
        <div class="stat-label">Video Views</div>
      </div>
    </div>

    <!-- Quick Actions -->
    <h3 class="font-semibold mb-4">Quick Actions</h3>
    <div class="quick-actions mb-6">
      <NuxtLink to="/admin/products/add" class="quick-action">
        <div class="quick-action-icon" style="background: rgba(99, 102, 241, 0.1); color: var(--primary);">
          <i class="fas fa-plus"></i>
        </div>
        <span class="font-semibold">Add Product</span>
      </NuxtLink>
      <NuxtLink to="/admin/orders" class="quick-action">
        <div class="quick-action-icon" style="background: rgba(236, 72, 153, 0.1); color: var(--secondary);">
          <i class="fas fa-clipboard-list"></i>
        </div>
        <span class="font-semibold">View Orders</span>
      </NuxtLink>
      <NuxtLink to="/admin/videos/add" class="quick-action">
        <div class="quick-action-icon" style="background: rgba(16, 185, 129, 0.1); color: var(--accent);">
          <i class="fas fa-video"></i>
        </div>
        <span class="font-semibold">Upload Video</span>
      </NuxtLink>
      <NuxtLink to="/admin/reports" class="quick-action">
        <div class="quick-action-icon" style="background: rgba(245, 158, 11, 0.1); color: var(--warning);">
          <i class="fas fa-chart-bar"></i>
        </div>
        <span class="font-semibold">View Reports</span>
      </NuxtLink>
    </div>

    <!-- Charts & Tables Row -->
    <div class="grid lg:grid-cols-3 gap-6 mb-6">
      <!-- Revenue Chart -->
      <div class="lg:col-span-2 bg-card rounded-xl p-6" style="border: 1px solid var(--border-color);">
        <div class="flex items-center justify-between mb-4">
          <h3 class="font-semibold">Revenue Overview</h3>
          <select class="sort-select" style="padding: 0.375rem 0.75rem; font-size: 0.875rem;">
            <option>Last 7 days</option>
            <option>Last 30 days</option>
            <option>Last 90 days</option>
          </select>
        </div>
        <div class="chart-placeholder">
          <div class="text-center">
            <i class="fas fa-chart-area text-4xl mb-2"></i>
            <p>Revenue Chart</p>
            <p class="text-sm">Integrate with Chart.js or similar</p>
          </div>
        </div>
      </div>

      <!-- Top Products -->
      <div class="bg-card rounded-xl p-6" style="border: 1px solid var(--border-color);">
        <div class="flex items-center justify-between mb-4">
          <h3 class="font-semibold">Top Products</h3>
          <NuxtLink to="/admin/products" class="text-sm text-accent">View All</NuxtLink>
        </div>

        <div v-for="(product, index) in topProducts" :key="product.id" class="top-products" :style="index === topProducts.length - 1 ? 'border: none;' : ''">
          <span class="top-product-rank" :class="getRankClass(index)">{{ index + 1 }}</span>
          <img :src="product.image" :alt="product.name" class="top-product-img">
          <div class="flex-1">
            <div class="font-semibold text-sm">{{ product.name }}</div>
            <div class="text-xs text-secondary">{{ product.sales }} sales</div>
          </div>
          <span class="font-semibold text-accent">${{ product.revenue }}</span>
        </div>
      </div>
    </div>

    <!-- Recent Orders & Activity -->
    <div class="grid lg:grid-cols-2 gap-6">
      <!-- Recent Orders -->
      <div class="bg-card rounded-xl" style="border: 1px solid var(--border-color);">
        <div class="flex items-center justify-between p-6 pb-4">
          <h3 class="font-semibold">Recent Orders</h3>
          <NuxtLink to="/admin/orders" class="text-sm text-accent">View All</NuxtLink>
        </div>
        <div class="admin-table-wrapper" style="border: none; border-radius: 0;">
          <table class="admin-table">
            <thead>
              <tr>
                <th>Order</th>
                <th>Customer</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="order in recentOrders" :key="order.id">
                <td>{{ order.id }}</td>
                <td>{{ order.customer }}</td>
                <td>{{ order.amount }}</td>
                <td><span :class="['badge', order.statusClass]">{{ order.status }}</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Recent Activity -->
      <div class="bg-card rounded-xl p-6" style="border: 1px solid var(--border-color);">
        <div class="flex items-center justify-between mb-4">
          <h3 class="font-semibold">Recent Activity</h3>
          <a href="#" class="text-sm text-accent">View All</a>
        </div>
        <div class="recent-activity">
          <div v-for="(activity, index) in recentActivities" :key="index" class="activity-item" :style="index === recentActivities.length - 1 ? 'border: none;' : ''">
            <div class="activity-icon" :style="activity.iconStyle">
              <i :class="activity.icon"></i>
            </div>
            <div class="flex-1">
              <p class="font-semibold text-sm">{{ activity.title }}</p>
              <p class="text-xs text-secondary">{{ activity.description }}</p>
            </div>
            <span class="text-xs text-tertiary">{{ activity.time }}</span>
          </div>
        </div>
      </div>
    </div>
  </NuxtLayout>
</template>

<script setup>
definePageMeta({
  layout: false
})

const topProducts = ref([
  { id: 1, name: 'Smart Watch Pro', sales: 256, revenue: '51,200', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=100&h=100&fit=crop' },
  { id: 2, name: 'Running Shoes', sales: 189, revenue: '28,350', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=100&h=100&fit=crop' },
  { id: 3, name: 'Headphones Pro', sales: 156, revenue: '46,800', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100&h=100&fit=crop' },
  { id: 4, name: 'Luxury Perfume', sales: 128, revenue: '11,520', image: 'https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=100&h=100&fit=crop' }
])

const getRankClass = (index) => {
  if (index === 0) return 'gold'
  if (index === 1) return 'silver'
  if (index === 2) return 'bronze'
  return ''
}

const recentOrders = ref([
  { id: '#12345', customer: 'John Smith', amount: '$199.99', status: 'Delivered', statusClass: 'badge-success' },
  { id: '#12344', customer: 'Sarah Johnson', amount: '$299.98', status: 'Shipped', statusClass: 'badge-warning' },
  { id: '#12343', customer: 'Mike Chen', amount: '$149.99', status: 'Processing', statusClass: 'badge-info' },
  { id: '#12342', customer: 'Emily Davis', amount: '$89.99', status: 'Processing', statusClass: 'badge-info' }
])

const recentActivities = ref([
  { title: 'New order received', description: 'Order #12345 - $199.99', time: '2 min ago', icon: 'fas fa-shopping-bag', iconStyle: 'background: rgba(34, 197, 94, 0.1); color: var(--success);' },
  { title: 'New customer registered', description: 'john.doe@email.com', time: '15 min ago', icon: 'fas fa-user-plus', iconStyle: 'background: rgba(59, 130, 246, 0.1); color: var(--info);' },
  { title: 'New 5-star review', description: 'On "Premium Smart Watch"', time: '1 hour ago', icon: 'fas fa-star', iconStyle: 'background: rgba(245, 158, 11, 0.1); color: var(--warning);' },
  { title: 'Video reached 100K views', description: '"Headphones Unboxing"', time: '2 hours ago', icon: 'fas fa-play-circle', iconStyle: 'background: rgba(236, 72, 153, 0.1); color: var(--secondary);' },
  { title: 'Low stock alert', description: 'Running Shoes - 5 left', time: '3 hours ago', icon: 'fas fa-box', iconStyle: 'background: rgba(99, 102, 241, 0.1); color: var(--primary);' }
])
</script>

<style scoped>
.chart-placeholder {
  height: 300px;
  background: var(--bg-secondary);
  border-radius: var(--radius-lg);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--text-tertiary);
}

.recent-activity {
  max-height: 400px;
  overflow-y: auto;
}

.activity-item {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  padding: 1rem 0;
  border-bottom: 1px solid var(--border-color);
}

.activity-icon {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.top-products {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0.75rem 0;
  border-bottom: 1px solid var(--border-color);
}

.top-product-rank {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: var(--bg-secondary);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.8125rem;
  font-weight: 600;
}

.top-product-rank.gold { background: linear-gradient(135deg, #F59E0B, #D97706); color: white; }
.top-product-rank.silver { background: linear-gradient(135deg, #9CA3AF, #6B7280); color: white; }
.top-product-rank.bronze { background: linear-gradient(135deg, #D97706, #B45309); color: white; }

.top-product-img {
  width: 50px;
  height: 50px;
  border-radius: var(--radius);
  object-fit: cover;
}

.quick-actions {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
}

@media (min-width: 768px) {
  .quick-actions {
    grid-template-columns: repeat(4, 1fr);
  }
}

.quick-action {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 1.5rem;
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  cursor: pointer;
  transition: all 0.2s;
  text-decoration: none;
  color: inherit;
}

.quick-action:hover {
  border-color: var(--primary);
  transform: translateY(-2px);
}

.quick-action-icon {
  width: 50px;
  height: 50px;
  border-radius: var(--radius-lg);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.25rem;
  margin-bottom: 0.75rem;
}
</style>
