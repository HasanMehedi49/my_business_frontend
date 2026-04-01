<template>
  <NuxtLayout name="admin">
    <div class="flex flex-wrap items-center justify-between gap-4 mb-6">
      <div class="flex items-center gap-4">
        <select class="sort-select">
          <option>Last 7 days</option>
          <option>Last 30 days</option>
          <option>Last 90 days</option>
          <option>This Year</option>
        </select>
        <input type="date" class="form-input" style="width: auto;">
        <span class="text-secondary">to</span>
        <input type="date" class="form-input" style="width: auto;">
      </div>
      <button class="btn btn-secondary"><i class="fas fa-download"></i> Export Report</button>
    </div>

    <!-- Stats -->
    <div class="admin-stats mb-6">
      <div class="stat-card">
        <div class="stat-header">
          <div class="stat-icon purple"><i class="fas fa-dollar-sign"></i></div>
          <div class="stat-change positive"><i class="fas fa-arrow-up"></i> 12.5%</div>
        </div>
        <div class="stat-value">$145,678</div>
        <div class="stat-label">Total Revenue</div>
      </div>
      <div class="stat-card">
        <div class="stat-header">
          <div class="stat-icon pink"><i class="fas fa-shopping-bag"></i></div>
          <div class="stat-change positive"><i class="fas fa-arrow-up"></i> 8.2%</div>
        </div>
        <div class="stat-value">3,456</div>
        <div class="stat-label">Total Orders</div>
      </div>
      <div class="stat-card">
        <div class="stat-header">
          <div class="stat-icon green"><i class="fas fa-users"></i></div>
          <div class="stat-change positive"><i class="fas fa-arrow-up"></i> 15.3%</div>
        </div>
        <div class="stat-value">1,234</div>
        <div class="stat-label">New Customers</div>
      </div>
      <div class="stat-card">
        <div class="stat-header">
          <div class="stat-icon orange"><i class="fas fa-undo"></i></div>
          <div class="stat-change negative"><i class="fas fa-arrow-down"></i> 2.1%</div>
        </div>
        <div class="stat-value">45</div>
        <div class="stat-label">Returns</div>
      </div>
    </div>

    <!-- Charts Row -->
    <div class="grid lg:grid-cols-2 gap-6 mb-6">
      <div class="bg-card rounded-xl p-6" style="border: 1px solid var(--border-color);">
        <h3 class="font-semibold mb-4">Revenue Overview</h3>
        <div class="chart-placeholder">
          <i class="fas fa-chart-line text-4xl mb-2"></i>
          <p>Revenue Chart</p>
        </div>
      </div>
      <div class="bg-card rounded-xl p-6" style="border: 1px solid var(--border-color);">
        <h3 class="font-semibold mb-4">Orders by Status</h3>
        <div class="chart-placeholder">
          <i class="fas fa-chart-pie text-4xl mb-2"></i>
          <p>Orders Pie Chart</p>
        </div>
      </div>
    </div>

    <!-- Top Selling Products -->
    <div class="bg-card rounded-xl p-6 mb-6" style="border: 1px solid var(--border-color);">
      <h3 class="font-semibold mb-4">Top Selling Products</h3>
      <div class="admin-table-wrapper" style="border: none;">
        <table class="admin-table">
          <thead>
            <tr>
              <th>Product</th>
              <th>Units Sold</th>
              <th>Revenue</th>
              <th>Growth</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="product in topProducts" :key="product.id">
              <td>
                <div class="flex items-center gap-3">
                  <img :src="product.image" :alt="product.name" class="product-thumb">
                  <span class="font-semibold">{{ product.name }}</span>
                </div>
              </td>
              <td>{{ product.units }}</td>
              <td class="font-semibold">{{ product.revenue }}</td>
              <td><span :class="['stat-change', product.growth > 0 ? 'positive' : 'negative']"><i :class="product.growth > 0 ? 'fas fa-arrow-up' : 'fas fa-arrow-down'"></i> {{ Math.abs(product.growth) }}%</span></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Sales by Category -->
    <div class="bg-card rounded-xl p-6" style="border: 1px solid var(--border-color);">
      <h3 class="font-semibold mb-4">Sales by Category</h3>
      <div class="grid gap-4">
        <div v-for="category in categories" :key="category.name" class="category-bar">
          <div class="flex items-center justify-between mb-2">
            <span class="font-semibold">{{ category.name }}</span>
            <span class="text-secondary">{{ category.sales }} ({{ category.percent }}%)</span>
          </div>
          <div class="progress-bar">
            <div class="progress-fill" :style="{ width: category.percent + '%', background: category.color }"></div>
          </div>
        </div>
      </div>
    </div>
  </NuxtLayout>
</template>

<script setup>
definePageMeta({ layout: false })

const topProducts = ref([
  { id: 1, name: 'Smart Watch Pro', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=100&h=100&fit=crop', units: 256, revenue: '$51,200', growth: 12 },
  { id: 2, name: 'Wireless Headphones', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100&h=100&fit=crop', units: 189, revenue: '$56,700', growth: 8 },
  { id: 3, name: 'Running Shoes', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=100&h=100&fit=crop', units: 156, revenue: '$23,400', growth: -3 }
])

const categories = ref([
  { name: 'Electronics', sales: '$45,678', percent: 35, color: 'var(--primary)' },
  { name: 'Fashion', sales: '$38,450', percent: 28, color: 'var(--secondary)' },
  { name: 'Sports', sales: '$25,890', percent: 20, color: 'var(--accent)' },
  { name: 'Beauty', sales: '$18,670', percent: 12, color: 'var(--warning)' },
  { name: 'Others', sales: '$6,990', percent: 5, color: 'var(--text-tertiary)' }
])
</script>

<style scoped>
.chart-placeholder { height: 250px; background: var(--bg-secondary); border-radius: var(--radius-lg); display: flex; flex-direction: column; align-items: center; justify-content: center; color: var(--text-tertiary); }
.product-thumb { width: 40px; height: 40px; border-radius: var(--radius); object-fit: cover; }
.progress-bar { height: 8px; background: var(--bg-secondary); border-radius: 4px; overflow: hidden; }
.progress-fill { height: 100%; border-radius: 4px; transition: width 0.3s; }
</style>
