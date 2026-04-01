<template>
  <NuxtLayout name="admin">
    <div class="flex flex-wrap items-center justify-between gap-4 mb-6">
      <div class="search-wrapper" style="max-width: 300px;">
        <i class="fas fa-search search-icon"></i>
        <input type="text" class="search-input" placeholder="Search flash sales...">
      </div>
      <NuxtLink to="/admin/flash-sales/add" class="btn btn-primary"><i class="fas fa-plus"></i> Create Flash Sale</NuxtLink>
    </div>

    <div class="admin-stats mb-6">
      <div class="stat-card">
        <div class="stat-header"><div class="stat-icon purple"><i class="fas fa-bolt"></i></div></div>
        <div class="stat-value">6</div>
        <div class="stat-label">Total Flash Sales</div>
      </div>
      <div class="stat-card">
        <div class="stat-header"><div class="stat-icon green"><i class="fas fa-fire"></i></div></div>
        <div class="stat-value">2</div>
        <div class="stat-label">Active Now</div>
      </div>
      <div class="stat-card">
        <div class="stat-header"><div class="stat-icon orange"><i class="fas fa-shopping-bag"></i></div></div>
        <div class="stat-value">1,234</div>
        <div class="stat-label">Total Sales</div>
      </div>
      <div class="stat-card">
        <div class="stat-header"><div class="stat-icon pink"><i class="fas fa-dollar-sign"></i></div></div>
        <div class="stat-value">$45,890</div>
        <div class="stat-label">Revenue</div>
      </div>
    </div>

    <div class="admin-table-wrapper">
      <table class="admin-table">
        <thead>
          <tr>
            <th><input type="checkbox"></th>
            <th>Flash Sale</th>
            <th>Products</th>
            <th>Discount</th>
            <th>Start Time</th>
            <th>End Time</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="sale in flashSales" :key="sale.id">
            <td><input type="checkbox"></td>
            <td>
              <div>
                <div class="font-semibold">{{ sale.name }}</div>
                <div class="text-xs text-secondary">{{ sale.description }}</div>
              </div>
            </td>
            <td>{{ sale.products }}</td>
            <td class="font-semibold text-accent">{{ sale.discount }}</td>
            <td class="text-secondary">{{ sale.startTime }}</td>
            <td class="text-secondary">{{ sale.endTime }}</td>
            <td><span :class="['badge', sale.status === 'Live' ? 'badge-success' : sale.status === 'Upcoming' ? 'badge-info' : 'badge-error']">{{ sale.status }}</span></td>
            <td>
              <div class="table-actions">
                <NuxtLink :to="`/admin/flash-sales/${sale.id}`" class="btn btn-ghost btn-sm btn-icon"><i class="fas fa-eye"></i></NuxtLink>
                <NuxtLink :to="`/admin/flash-sales/${sale.id}/edit`" class="btn btn-ghost btn-sm btn-icon"><i class="fas fa-edit"></i></NuxtLink>
                <button class="btn btn-ghost btn-sm btn-icon text-error"><i class="fas fa-trash"></i></button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </NuxtLayout>
</template>

<script setup>
definePageMeta({ layout: false })

const flashSales = ref([
  { id: 1, name: 'Midnight Madness', description: '12 hours only!', products: 45, discount: 'Up to 70%', startTime: 'Today 12:00 AM', endTime: 'Today 12:00 PM', status: 'Live' },
  { id: 2, name: 'Happy Hour', description: '3 hours flash deals', products: 25, discount: 'Up to 50%', startTime: 'Today 6:00 PM', endTime: 'Today 9:00 PM', status: 'Upcoming' },
  { id: 3, name: 'Weekend Special', description: 'Weekend only deals', products: 80, discount: 'Up to 60%', startTime: 'Mar 16, 2024', endTime: 'Mar 17, 2024', status: 'Ended' }
])
</script>

<style scoped>
.table-actions { display: flex; gap: 0.5rem; }
</style>
