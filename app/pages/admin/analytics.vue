<template>
  <NuxtLayout name="admin">
    <div class="flex flex-wrap items-center justify-between gap-4 mb-6">
      <div class="flex items-center gap-4">
        <select class="sort-select" v-model="dateRange">
          <option>Last 7 days</option>
          <option>Last 30 days</option>
          <option>Last 90 days</option>
          <option>This Year</option>
        </select>
      </div>
      <button class="btn btn-secondary"><i class="fas fa-download"></i> Export</button>
    </div>

    <!-- Stats -->
    <div class="admin-stats mb-6">
      <div class="stat-card">
        <div class="stat-header">
          <div class="stat-icon purple"><i class="fas fa-eye"></i></div>
          <div class="stat-change positive"><i class="fas fa-arrow-up"></i> 18.5%</div>
        </div>
        <div class="stat-value">245,678</div>
        <div class="stat-label">Page Views</div>
      </div>
      <div class="stat-card">
        <div class="stat-header">
          <div class="stat-icon pink"><i class="fas fa-users"></i></div>
          <div class="stat-change positive"><i class="fas fa-arrow-up"></i> 12.3%</div>
        </div>
        <div class="stat-value">45,890</div>
        <div class="stat-label">Unique Visitors</div>
      </div>
      <div class="stat-card">
        <div class="stat-header">
          <div class="stat-icon green"><i class="fas fa-shopping-cart"></i></div>
          <div class="stat-change positive"><i class="fas fa-arrow-up"></i> 8.7%</div>
        </div>
        <div class="stat-value">3.2%</div>
        <div class="stat-label">Conversion Rate</div>
      </div>
      <div class="stat-card">
        <div class="stat-header">
          <div class="stat-icon orange"><i class="fas fa-clock"></i></div>
          <div class="stat-change negative"><i class="fas fa-arrow-down"></i> 2.1%</div>
        </div>
        <div class="stat-value">4m 32s</div>
        <div class="stat-label">Avg. Session</div>
      </div>
    </div>

    <!-- Charts -->
    <div class="grid lg:grid-cols-2 gap-6 mb-6">
      <div class="bg-card rounded-xl p-6" style="border: 1px solid var(--border-color);">
        <h3 class="font-semibold mb-4">Traffic Overview</h3>
        <div class="chart-placeholder">
          <i class="fas fa-chart-area text-4xl mb-2"></i>
          <p>Traffic Chart</p>
        </div>
      </div>
      <div class="bg-card rounded-xl p-6" style="border: 1px solid var(--border-color);">
        <h3 class="font-semibold mb-4">Traffic Sources</h3>
        <div class="chart-placeholder">
          <i class="fas fa-chart-pie text-4xl mb-2"></i>
          <p>Sources Chart</p>
        </div>
      </div>
    </div>

    <div class="grid lg:grid-cols-3 gap-6">
      <!-- Top Pages -->
      <div class="bg-card rounded-xl p-6" style="border: 1px solid var(--border-color);">
        <h3 class="font-semibold mb-4">Top Pages</h3>
        <div class="grid gap-4">
          <div v-for="page in topPages" :key="page.url" class="flex items-center justify-between">
            <div>
              <div class="font-semibold text-sm">{{ page.title }}</div>
              <div class="text-xs text-secondary">{{ page.url }}</div>
            </div>
            <span class="font-semibold">{{ page.views }}</span>
          </div>
        </div>
      </div>

      <!-- Traffic Sources -->
      <div class="bg-card rounded-xl p-6" style="border: 1px solid var(--border-color);">
        <h3 class="font-semibold mb-4">Traffic Sources</h3>
        <div class="grid gap-4">
          <div v-for="source in trafficSources" :key="source.name" class="source-item">
            <div class="flex items-center justify-between mb-2">
              <div class="flex items-center gap-2">
                <i :class="source.icon" :style="{ color: source.color }"></i>
                <span class="font-semibold text-sm">{{ source.name }}</span>
              </div>
              <span class="text-secondary">{{ source.percent }}%</span>
            </div>
            <div class="progress-bar">
              <div class="progress-fill" :style="{ width: source.percent + '%', background: source.color }"></div>
            </div>
          </div>
        </div>
      </div>

      <!-- Device Breakdown -->
      <div class="bg-card rounded-xl p-6" style="border: 1px solid var(--border-color);">
        <h3 class="font-semibold mb-4">Devices</h3>
        <div class="grid gap-4">
          <div v-for="device in devices" :key="device.name" class="flex items-center justify-between">
            <div class="flex items-center gap-3">
              <div class="device-icon" :style="{ background: device.bgColor }">
                <i :class="device.icon" :style="{ color: device.color }"></i>
              </div>
              <span class="font-semibold">{{ device.name }}</span>
            </div>
            <span class="font-semibold">{{ device.percent }}%</span>
          </div>
        </div>
      </div>
    </div>
  </NuxtLayout>
</template>

<script setup>
definePageMeta({ layout: false })

const dateRange = ref('Last 30 days')

const topPages = ref([
  { title: 'Homepage', url: '/', views: '45.2K' },
  { title: 'Products', url: '/products', views: '32.1K' },
  { title: 'Smart Watch Pro', url: '/products/1', views: '18.5K' },
  { title: 'Cart', url: '/cart', views: '12.3K' },
  { title: 'Checkout', url: '/checkout', views: '8.9K' }
])

const trafficSources = ref([
  { name: 'Organic Search', percent: 45, icon: 'fab fa-google', color: '#4285F4' },
  { name: 'Direct', percent: 25, icon: 'fas fa-globe', color: 'var(--primary)' },
  { name: 'Social Media', percent: 18, icon: 'fas fa-share-alt', color: 'var(--secondary)' },
  { name: 'Referral', percent: 12, icon: 'fas fa-link', color: 'var(--accent)' }
])

const devices = ref([
  { name: 'Mobile', percent: 58, icon: 'fas fa-mobile-alt', color: 'var(--primary)', bgColor: 'rgba(99, 102, 241, 0.1)' },
  { name: 'Desktop', percent: 35, icon: 'fas fa-desktop', color: 'var(--accent)', bgColor: 'rgba(16, 185, 129, 0.1)' },
  { name: 'Tablet', percent: 7, icon: 'fas fa-tablet-alt', color: 'var(--warning)', bgColor: 'rgba(245, 158, 11, 0.1)' }
])
</script>

<style scoped>
.chart-placeholder { height: 250px; background: var(--bg-secondary); border-radius: var(--radius-lg); display: flex; flex-direction: column; align-items: center; justify-content: center; color: var(--text-tertiary); }
.progress-bar { height: 6px; background: var(--bg-secondary); border-radius: 3px; overflow: hidden; }
.progress-fill { height: 100%; border-radius: 3px; }
.device-icon { width: 40px; height: 40px; border-radius: var(--radius); display: flex; align-items: center; justify-content: center; }
</style>
