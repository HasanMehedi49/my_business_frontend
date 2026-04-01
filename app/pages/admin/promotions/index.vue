<template>
  <NuxtLayout name="admin">
    <div class="flex flex-wrap items-center justify-between gap-4 mb-6">
      <div class="search-wrapper" style="max-width: 300px;">
        <i class="fas fa-search search-icon"></i>
        <input type="text" class="search-input" placeholder="Search promotions...">
      </div>
      <NuxtLink to="/admin/promotions/add" class="btn btn-primary"><i class="fas fa-plus"></i> Add Promotion</NuxtLink>
    </div>

    <div class="admin-stats mb-6">
      <div class="stat-card">
        <div class="stat-header"><div class="stat-icon purple"><i class="fas fa-percent"></i></div></div>
        <div class="stat-value">12</div>
        <div class="stat-label">Total Promotions</div>
      </div>
      <div class="stat-card">
        <div class="stat-header"><div class="stat-icon green"><i class="fas fa-check-circle"></i></div></div>
        <div class="stat-value">8</div>
        <div class="stat-label">Active</div>
      </div>
      <div class="stat-card">
        <div class="stat-header"><div class="stat-icon orange"><i class="fas fa-shopping-cart"></i></div></div>
        <div class="stat-value">3,456</div>
        <div class="stat-label">Orders</div>
      </div>
      <div class="stat-card">
        <div class="stat-header"><div class="stat-icon pink"><i class="fas fa-dollar-sign"></i></div></div>
        <div class="stat-value">$89,450</div>
        <div class="stat-label">Revenue</div>
      </div>
    </div>

    <div class="admin-table-wrapper">
      <table class="admin-table">
        <thead>
          <tr>
            <th><input type="checkbox"></th>
            <th>Promotion</th>
            <th>Discount</th>
            <th>Products</th>
            <th>Start Date</th>
            <th>End Date</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="promo in promotions" :key="promo.id">
            <td><input type="checkbox"></td>
            <td>
              <div>
                <div class="font-semibold">{{ promo.name }}</div>
                <div class="text-xs text-secondary">{{ promo.description }}</div>
              </div>
            </td>
            <td class="font-semibold text-accent">{{ promo.discount }}</td>
            <td>{{ promo.products }}</td>
            <td class="text-secondary">{{ promo.startDate }}</td>
            <td class="text-secondary">{{ promo.endDate }}</td>
            <td><span :class="['badge', promo.status === 'Active' ? 'badge-success' : promo.status === 'Scheduled' ? 'badge-info' : 'badge-error']">{{ promo.status }}</span></td>
            <td>
              <div class="table-actions">
                <NuxtLink :to="`/admin/promotions/${promo.id}`" class="btn btn-ghost btn-sm btn-icon"><i class="fas fa-eye"></i></NuxtLink>
                <NuxtLink :to="`/admin/promotions/${promo.id}/edit`" class="btn btn-ghost btn-sm btn-icon"><i class="fas fa-edit"></i></NuxtLink>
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

const promotions = ref([
  { id: 1, name: 'Summer Sale', description: 'Up to 50% off on summer collection', discount: '50% OFF', products: 145, startDate: 'Jun 1, 2024', endDate: 'Jun 30, 2024', status: 'Active' },
  { id: 2, name: 'Electronics Week', description: 'Special discounts on electronics', discount: '30% OFF', products: 89, startDate: 'Jul 1, 2024', endDate: 'Jul 7, 2024', status: 'Scheduled' },
  { id: 3, name: 'Spring Collection', description: 'New arrivals with special prices', discount: '25% OFF', products: 67, startDate: 'Mar 1, 2024', endDate: 'Mar 31, 2024', status: 'Ended' }
])
</script>

<style scoped>
.table-actions { display: flex; gap: 0.5rem; }
</style>
