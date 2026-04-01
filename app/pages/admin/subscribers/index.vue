<template>
  <NuxtLayout name="admin">
    <div class="flex flex-wrap items-center justify-between gap-4 mb-6">
      <div class="search-wrapper" style="max-width: 300px;">
        <i class="fas fa-search search-icon"></i>
        <input type="text" class="search-input" placeholder="Search subscribers...">
      </div>
      <div class="flex gap-3">
        <button class="btn btn-secondary"><i class="fas fa-download"></i> Export</button>
        <button class="btn btn-primary"><i class="fas fa-paper-plane"></i> Send Newsletter</button>
      </div>
    </div>

    <div class="admin-stats mb-6">
      <div class="stat-card">
        <div class="stat-header"><div class="stat-icon purple"><i class="fas fa-bell"></i></div></div>
        <div class="stat-value">12,456</div>
        <div class="stat-label">Total Subscribers</div>
      </div>
      <div class="stat-card">
        <div class="stat-header"><div class="stat-icon green"><i class="fas fa-user-plus"></i></div></div>
        <div class="stat-value">234</div>
        <div class="stat-label">New This Month</div>
      </div>
      <div class="stat-card">
        <div class="stat-header"><div class="stat-icon orange"><i class="fas fa-envelope-open"></i></div></div>
        <div class="stat-value">68%</div>
        <div class="stat-label">Open Rate</div>
      </div>
      <div class="stat-card">
        <div class="stat-header"><div class="stat-icon pink"><i class="fas fa-mouse-pointer"></i></div></div>
        <div class="stat-value">24%</div>
        <div class="stat-label">Click Rate</div>
      </div>
    </div>

    <div class="admin-table-wrapper">
      <table class="admin-table">
        <thead>
          <tr>
            <th><input type="checkbox"></th>
            <th>Email</th>
            <th>Name</th>
            <th>Subscribed</th>
            <th>Opens</th>
            <th>Clicks</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="sub in subscribers" :key="sub.id">
            <td><input type="checkbox"></td>
            <td class="font-semibold">{{ sub.email }}</td>
            <td>{{ sub.name }}</td>
            <td class="text-secondary">{{ sub.subscribed }}</td>
            <td>{{ sub.opens }}</td>
            <td>{{ sub.clicks }}</td>
            <td><span :class="['badge', sub.status === 'Active' ? 'badge-success' : 'badge-error']">{{ sub.status }}</span></td>
            <td>
              <div class="table-actions">
                <NuxtLink :to="`/admin/subscribers/${sub.id}`" class="btn btn-ghost btn-sm btn-icon"><i class="fas fa-eye"></i></NuxtLink>
                <button class="btn btn-ghost btn-sm btn-icon text-error"><i class="fas fa-user-slash"></i></button>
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

const subscribers = ref([
  { id: 1, email: 'john@email.com', name: 'John Smith', subscribed: 'Jan 15, 2024', opens: 45, clicks: 12, status: 'Active' },
  { id: 2, email: 'sarah@email.com', name: 'Sarah Johnson', subscribed: 'Feb 20, 2024', opens: 32, clicks: 8, status: 'Active' },
  { id: 3, email: 'mike@email.com', name: 'Mike Chen', subscribed: 'Mar 5, 2024', opens: 18, clicks: 5, status: 'Active' },
  { id: 4, email: 'emily@email.com', name: 'Emily Davis', subscribed: 'Mar 10, 2024', opens: 0, clicks: 0, status: 'Unsubscribed' }
])
</script>

<style scoped>
.table-actions { display: flex; gap: 0.5rem; }
</style>
