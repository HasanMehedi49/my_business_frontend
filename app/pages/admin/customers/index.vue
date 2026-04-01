<template>
  <NuxtLayout name="admin">
    <!-- Actions Bar -->
    <div class="flex flex-wrap items-center justify-between gap-4 mb-6">
      <div class="flex items-center gap-4">
        <div class="search-wrapper" style="max-width: 300px;">
          <i class="fas fa-search search-icon"></i>
          <input type="text" class="search-input" placeholder="Search customers..." v-model="searchQuery">
        </div>
        <select class="sort-select" v-model="statusFilter">
          <option value="">All Status</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
      </div>
      <div class="flex gap-3">
        <NuxtLink to="/admin/customers/add" class="btn btn-primary"><i class="fas fa-plus"></i> Add Customer</NuxtLink>
        <button class="btn btn-secondary"><i class="fas fa-download"></i> Export</button>
      </div>
    </div>

    <!-- Stats -->
    <div class="admin-stats mb-6">
      <div class="stat-card">
        <div class="stat-header">
          <div class="stat-icon purple"><i class="fas fa-users"></i></div>
        </div>
        <div class="stat-value">8,456</div>
        <div class="stat-label">Total Customers</div>
      </div>
      <div class="stat-card">
        <div class="stat-header">
          <div class="stat-icon green"><i class="fas fa-user-check"></i></div>
        </div>
        <div class="stat-value">7,890</div>
        <div class="stat-label">Active</div>
      </div>
      <div class="stat-card">
        <div class="stat-header">
          <div class="stat-icon orange"><i class="fas fa-user-plus"></i></div>
        </div>
        <div class="stat-value">124</div>
        <div class="stat-label">New This Month</div>
      </div>
      <div class="stat-card">
        <div class="stat-header">
          <div class="stat-icon pink"><i class="fas fa-crown"></i></div>
        </div>
        <div class="stat-value">456</div>
        <div class="stat-label">VIP Members</div>
      </div>
    </div>

    <!-- Customers Table -->
    <div class="admin-table-wrapper">
      <table class="admin-table">
        <thead>
          <tr>
            <th><input type="checkbox"></th>
            <th>Customer</th>
            <th>Phone</th>
            <th>Orders</th>
            <th>Total Spent</th>
            <th>Status</th>
            <th>Joined</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="customer in customers" :key="customer.id">
            <td><input type="checkbox"></td>
            <td>
              <div class="flex items-center gap-3">
                <img :src="customer.avatar" :alt="customer.name" class="customer-avatar">
                <div>
                  <div class="font-semibold">{{ customer.name }}</div>
                  <div class="text-xs text-secondary">{{ customer.email }}</div>
                </div>
              </div>
            </td>
            <td>{{ customer.phone }}</td>
            <td>{{ customer.orders }}</td>
            <td class="font-semibold">{{ customer.spent }}</td>
            <td><span :class="['badge', customer.status === 'Active' ? 'badge-success' : 'badge-warning']">{{ customer.status }}</span></td>
            <td class="text-secondary">{{ customer.joined }}</td>
            <td>
              <div class="table-actions">
                <NuxtLink :to="`/admin/customers/${customer.id}`" class="btn btn-ghost btn-sm btn-icon" title="View"><i class="fas fa-eye"></i></NuxtLink>
                <NuxtLink :to="`/admin/customers/${customer.id}/edit`" class="btn btn-ghost btn-sm btn-icon" title="Edit"><i class="fas fa-edit"></i></NuxtLink>
                <button class="btn btn-ghost btn-sm btn-icon text-error" title="Delete"><i class="fas fa-trash"></i></button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Pagination -->
    <div class="flex items-center justify-between mt-6">
      <span class="text-sm text-secondary">Showing 1-5 of 8,456 customers</span>
      <div class="flex gap-2">
        <button class="btn btn-secondary btn-sm"><i class="fas fa-chevron-left"></i></button>
        <button class="btn btn-primary btn-sm">1</button>
        <button class="btn btn-secondary btn-sm">2</button>
        <button class="btn btn-secondary btn-sm">3</button>
        <button class="btn btn-secondary btn-sm"><i class="fas fa-chevron-right"></i></button>
      </div>
    </div>
  </NuxtLayout>
</template>

<script setup>
definePageMeta({
  layout: false
})

const searchQuery = ref('')
const statusFilter = ref('')

const customers = ref([
  { id: 1, name: 'John Smith', email: 'john@email.com', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=60&h=60&fit=crop', phone: '+1 234 567 890', orders: 15, spent: '$2,549.85', status: 'Active', joined: 'Jan 15, 2024' },
  { id: 2, name: 'Sarah Johnson', email: 'sarah@email.com', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=60&h=60&fit=crop', phone: '+1 234 567 891', orders: 23, spent: '$4,890.50', status: 'Active', joined: 'Jan 10, 2024' },
  { id: 3, name: 'Mike Chen', email: 'mike@email.com', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&h=60&fit=crop', phone: '+1 234 567 892', orders: 8, spent: '$1,245.00', status: 'Active', joined: 'Feb 5, 2024' },
  { id: 4, name: 'Emily Davis', email: 'emily@email.com', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=60&h=60&fit=crop', phone: '+1 234 567 893', orders: 3, spent: '$459.96', status: 'Inactive', joined: 'Mar 1, 2024' },
  { id: 5, name: 'David Wilson', email: 'david@email.com', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=60&h=60&fit=crop', phone: '+1 234 567 894', orders: 31, spent: '$6,780.25', status: 'Active', joined: 'Dec 20, 2023' }
])
</script>

<style scoped>
.customer-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  object-fit: cover;
}

.table-actions {
  display: flex;
  gap: 0.5rem;
}
</style>
