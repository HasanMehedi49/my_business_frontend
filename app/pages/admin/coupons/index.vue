<template>
  <NuxtLayout name="admin">
    <div class="flex flex-wrap items-center justify-between gap-4 mb-6">
      <div class="search-wrapper" style="max-width: 300px;">
        <i class="fas fa-search search-icon"></i>
        <input type="text" class="search-input" placeholder="Search coupons...">
      </div>
      <NuxtLink to="/admin/coupons/add" class="btn btn-primary"><i class="fas fa-plus"></i> Add Coupon</NuxtLink>
    </div>

    <div class="admin-stats mb-6">
      <div class="stat-card">
        <div class="stat-header"><div class="stat-icon purple"><i class="fas fa-ticket-alt"></i></div></div>
        <div class="stat-value">24</div>
        <div class="stat-label">Total Coupons</div>
      </div>
      <div class="stat-card">
        <div class="stat-header"><div class="stat-icon green"><i class="fas fa-check-circle"></i></div></div>
        <div class="stat-value">18</div>
        <div class="stat-label">Active</div>
      </div>
      <div class="stat-card">
        <div class="stat-header"><div class="stat-icon orange"><i class="fas fa-tags"></i></div></div>
        <div class="stat-value">5,678</div>
        <div class="stat-label">Times Used</div>
      </div>
      <div class="stat-card">
        <div class="stat-header"><div class="stat-icon pink"><i class="fas fa-dollar-sign"></i></div></div>
        <div class="stat-value">$12,450</div>
        <div class="stat-label">Total Saved</div>
      </div>
    </div>

    <div class="admin-table-wrapper">
      <table class="admin-table">
        <thead>
          <tr>
            <th><input type="checkbox"></th>
            <th>Code</th>
            <th>Discount</th>
            <th>Usage</th>
            <th>Min. Order</th>
            <th>Expires</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="coupon in coupons" :key="coupon.id">
            <td><input type="checkbox"></td>
            <td><code class="coupon-code">{{ coupon.code }}</code></td>
            <td class="font-semibold">{{ coupon.discount }}</td>
            <td>{{ coupon.used }} / {{ coupon.limit }}</td>
            <td>{{ coupon.minOrder }}</td>
            <td class="text-secondary">{{ coupon.expires }}</td>
            <td><span :class="['badge', coupon.status === 'Active' ? 'badge-success' : 'badge-error']">{{ coupon.status }}</span></td>
            <td>
              <div class="table-actions">
                <NuxtLink :to="`/admin/coupons/${coupon.id}`" class="btn btn-ghost btn-sm btn-icon"><i class="fas fa-eye"></i></NuxtLink>
                <NuxtLink :to="`/admin/coupons/${coupon.id}/edit`" class="btn btn-ghost btn-sm btn-icon"><i class="fas fa-edit"></i></NuxtLink>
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

const coupons = ref([
  { id: 1, code: 'SUMMER20', discount: '20% OFF', used: 456, limit: 1000, minOrder: '$50', expires: 'Jun 30, 2024', status: 'Active' },
  { id: 2, code: 'FLASH50', discount: '$50 OFF', used: 234, limit: 500, minOrder: '$200', expires: 'Apr 15, 2024', status: 'Active' },
  { id: 3, code: 'NEWUSER', discount: '15% OFF', used: 1000, limit: 1000, minOrder: '$30', expires: 'Dec 31, 2024', status: 'Expired' },
  { id: 4, code: 'FREESHIP', discount: 'Free Shipping', used: 789, limit: 'Unlimited', minOrder: '$25', expires: 'Dec 31, 2024', status: 'Active' }
])
</script>

<style scoped>
.coupon-code { background: var(--bg-secondary); padding: 0.25rem 0.5rem; border-radius: var(--radius); font-weight: 600; }
.table-actions { display: flex; gap: 0.5rem; }
</style>
