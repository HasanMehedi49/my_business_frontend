<template>
  <NuxtLayout name="admin">
    <!-- Filters -->
    <div class="flex flex-wrap items-center justify-between gap-4 mb-6">
      <div class="flex items-center gap-4">
        <div class="search-wrapper" style="max-width: 300px;">
          <i class="fas fa-search search-icon"></i>
          <input type="text" class="search-input" placeholder="Search orders..." v-model="searchQuery">
        </div>
        <select class="sort-select" v-model="statusFilter">
          <option value="">All Status</option>
          <option value="processing">Processing</option>
          <option value="shipped">Shipped</option>
          <option value="delivered">Delivered</option>
          <option value="cancelled">Cancelled</option>
        </select>
        <input type="date" class="form-input" style="width: auto;" v-model="dateFilter">
      </div>
      <div class="flex gap-3">
        <NuxtLink to="/admin/orders/add" class="btn btn-primary"><i class="fas fa-plus"></i> Create Order</NuxtLink>
        <button class="btn btn-secondary"><i class="fas fa-download"></i> Export</button>
      </div>
    </div>

    <!-- Stats -->
    <div class="admin-stats mb-6">
      <div class="stat-card">
        <div class="stat-header">
          <div class="stat-icon purple"><i class="fas fa-shopping-cart"></i></div>
        </div>
        <div class="stat-value">1,234</div>
        <div class="stat-label">Total Orders</div>
      </div>
      <div class="stat-card">
        <div class="stat-header">
          <div class="stat-icon orange"><i class="fas fa-clock"></i></div>
        </div>
        <div class="stat-value">12</div>
        <div class="stat-label">Processing</div>
      </div>
      <div class="stat-card">
        <div class="stat-header">
          <div class="stat-icon pink"><i class="fas fa-truck"></i></div>
        </div>
        <div class="stat-value">28</div>
        <div class="stat-label">Shipped</div>
      </div>
      <div class="stat-card">
        <div class="stat-header">
          <div class="stat-icon green"><i class="fas fa-check-circle"></i></div>
        </div>
        <div class="stat-value">1,156</div>
        <div class="stat-label">Delivered</div>
      </div>
    </div>

    <!-- Orders Table -->
    <div class="admin-table-wrapper">
      <table class="admin-table">
        <thead>
          <tr>
            <th><input type="checkbox"></th>
            <th>Order ID</th>
            <th>Customer</th>
            <th>Products</th>
            <th>Total</th>
            <th>Payment</th>
            <th>Status</th>
            <th>Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="order in orders" :key="order.id">
            <td><input type="checkbox"></td>
            <td><span class="font-semibold">{{ order.orderId }}</span></td>
            <td>
              <div class="flex items-center gap-2">
                <img :src="order.avatar" :alt="order.customer" style="width: 32px; height: 32px; border-radius: 50%;">
                <div>
                  <div class="font-semibold text-sm">{{ order.customer }}</div>
                  <div class="text-xs text-secondary">{{ order.email }}</div>
                </div>
              </div>
            </td>
            <td>{{ order.products }}</td>
            <td class="font-semibold">{{ order.total }}</td>
            <td><span :class="['badge', order.paymentClass]">{{ order.payment }}</span></td>
            <td><span :class="['badge', order.statusClass]">{{ order.status }}</span></td>
            <td class="text-secondary">{{ order.date }}</td>
            <td>
              <div class="flex gap-2">
                <NuxtLink :to="`/admin/orders/${order.id}`" class="btn btn-ghost btn-sm btn-icon" title="View">
                  <i class="fas fa-eye"></i>
                </NuxtLink>
                <NuxtLink :to="`/admin/orders/${order.id}/edit`" class="btn btn-ghost btn-sm btn-icon" title="Edit">
                  <i class="fas fa-edit"></i>
                </NuxtLink>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Pagination -->
    <div class="flex items-center justify-between mt-6">
      <span class="text-sm text-secondary">Showing 1-5 of 1,234 orders</span>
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
const dateFilter = ref('')

const orders = ref([
  { id: 1, orderId: '#12345', customer: 'John Smith', email: 'john@email.com', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=60&h=60&fit=crop', products: '3 items', total: '$549.97', payment: 'Paid', paymentClass: 'badge-success', status: 'Delivered', statusClass: 'badge-success', date: 'Mar 15, 2024' },
  { id: 2, orderId: '#12344', customer: 'Sarah Johnson', email: 'sarah@email.com', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=60&h=60&fit=crop', products: '2 items', total: '$299.98', payment: 'Paid', paymentClass: 'badge-success', status: 'Shipped', statusClass: 'badge-warning', date: 'Mar 14, 2024' },
  { id: 3, orderId: '#12343', customer: 'Mike Chen', email: 'mike@email.com', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&h=60&fit=crop', products: '1 item', total: '$149.99', payment: 'Paid', paymentClass: 'badge-success', status: 'Processing', statusClass: 'badge-info', date: 'Mar 14, 2024' },
  { id: 4, orderId: '#12342', customer: 'Emily Davis', email: 'emily@email.com', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=60&h=60&fit=crop', products: '4 items', total: '$459.96', payment: 'Pending', paymentClass: 'badge-warning', status: 'Processing', statusClass: 'badge-info', date: 'Mar 13, 2024' },
  { id: 5, orderId: '#12341', customer: 'David Wilson', email: 'david@email.com', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=60&h=60&fit=crop', products: '2 items', total: '$199.98', payment: 'Refunded', paymentClass: 'badge-error', status: 'Cancelled', statusClass: 'badge-error', date: 'Mar 12, 2024' }
])
</script>
