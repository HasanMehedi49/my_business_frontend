<template>
  <NuxtLayout name="admin">
    <div class="flex flex-wrap items-center justify-between gap-4 mb-6">
      <p class="text-secondary">Manage the features displayed on your homepage</p>
      <NuxtLink to="/admin/features/add" class="btn btn-primary"><i class="fas fa-plus"></i> Add Feature</NuxtLink>
    </div>

    <div class="admin-stats mb-6">
      <div class="stat-card">
        <div class="stat-header"><div class="stat-icon purple"><i class="fas fa-gem"></i></div></div>
        <div class="stat-value">{{ features.length }}</div>
        <div class="stat-label">Total Features</div>
      </div>
      <div class="stat-card">
        <div class="stat-header"><div class="stat-icon green"><i class="fas fa-check-circle"></i></div></div>
        <div class="stat-value">{{ features.filter(f => f.status === 'Active').length }}</div>
        <div class="stat-label">Active</div>
      </div>
      <div class="stat-card">
        <div class="stat-header"><div class="stat-icon orange"><i class="fas fa-eye"></i></div></div>
        <div class="stat-value">125K</div>
        <div class="stat-label">Total Views</div>
      </div>
      <div class="stat-card">
        <div class="stat-header"><div class="stat-icon pink"><i class="fas fa-sort"></i></div></div>
        <div class="stat-value">{{ features.length }}</div>
        <div class="stat-label">Display Positions</div>
      </div>
    </div>

    <h3 class="font-semibold mb-4">Current Features (Homepage Preview)</h3>
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      <div v-for="feature in features" :key="feature.id" class="feature-card">
        <div class="feature-icon" :style="{ background: feature.color }">
          <i :class="feature.icon"></i>
        </div>
        <h4 class="font-semibold mb-1">{{ feature.title }}</h4>
        <p class="text-sm text-secondary">{{ feature.description }}</p>
        <div class="feature-actions">
          <NuxtLink :to="`/admin/features/${feature.id}/edit`" class="btn btn-ghost btn-sm btn-icon"><i class="fas fa-edit"></i></NuxtLink>
          <button class="btn btn-ghost btn-sm btn-icon text-error"><i class="fas fa-trash"></i></button>
        </div>
      </div>
    </div>

    <div class="card">
      <div class="card-header"><h3 class="card-title">All Features</h3></div>
      <div class="admin-table-wrapper">
        <table class="admin-table">
          <thead>
            <tr>
              <th><input type="checkbox"></th>
              <th>Order</th>
              <th>Icon</th>
              <th>Title</th>
              <th>Description</th>
              <th>Color</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="feature in features" :key="feature.id">
              <td><input type="checkbox"></td>
              <td><span class="badge badge-secondary">{{ feature.order }}</span></td>
              <td><div class="icon-preview" :style="{ background: feature.color }"><i :class="feature.icon"></i></div></td>
              <td><span class="font-semibold">{{ feature.title }}</span></td>
              <td>{{ feature.description }}</td>
              <td><div :style="{ width: '24px', height: '24px', borderRadius: '4px', background: feature.color }"></div></td>
              <td><span :class="['badge', feature.status === 'Active' ? 'badge-success' : 'badge-warning']">{{ feature.status }}</span></td>
              <td>
                <div class="table-actions">
                  <NuxtLink :to="`/admin/features/${feature.id}`" class="btn btn-ghost btn-sm btn-icon"><i class="fas fa-eye"></i></NuxtLink>
                  <NuxtLink :to="`/admin/features/${feature.id}/edit`" class="btn btn-ghost btn-sm btn-icon"><i class="fas fa-edit"></i></NuxtLink>
                  <button class="btn btn-ghost btn-sm btn-icon text-error"><i class="fas fa-trash"></i></button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </NuxtLayout>
</template>

<script setup>
definePageMeta({ layout: false })

const features = ref([
  { id: 1, order: 1, icon: 'fas fa-truck', title: 'Free Shipping', description: 'On orders over $50', color: 'var(--gradient-primary)', status: 'Active' },
  { id: 2, order: 2, icon: 'fas fa-undo', title: 'Easy Returns', description: '30-day return policy', color: 'var(--gradient-secondary)', status: 'Active' },
  { id: 3, order: 3, icon: 'fas fa-shield-alt', title: 'Secure Payment', description: '100% secure checkout', color: 'linear-gradient(135deg, #10B981, #059669)', status: 'Active' },
  { id: 4, order: 4, icon: 'fas fa-headset', title: '24/7 Support', description: 'Dedicated support team', color: 'linear-gradient(135deg, #F59E0B, #D97706)', status: 'Active' }
])
</script>

<style scoped>
.feature-card { background: var(--bg-primary); border-radius: var(--radius-lg); padding: 1.5rem; text-align: center; border: 1px solid var(--border-color); transition: all 0.3s; }
.feature-card:hover { box-shadow: 0 10px 30px rgba(0,0,0,0.1); transform: translateY(-2px); }
.feature-icon { width: 70px; height: 70px; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 1rem; font-size: 1.75rem; color: white; }
.feature-actions { display: flex; justify-content: center; gap: 0.5rem; margin-top: 1rem; }
.table-actions { display: flex; gap: 0.5rem; }
.icon-preview { width: 40px; height: 40px; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; font-size: 1rem; }
</style>
