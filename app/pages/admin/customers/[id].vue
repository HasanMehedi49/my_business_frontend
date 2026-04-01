<template>
  <NuxtLayout name="admin">
    <div class="flex flex-wrap items-center justify-between gap-4 mb-6">
      <div class="flex items-center gap-2 text-sm">
        <NuxtLink to="/admin/customers" class="text-secondary hover:text-primary">Customers</NuxtLink>
        <i class="fas fa-chevron-right text-secondary" style="font-size: 0.75rem;"></i>
        <span>{{ customer.name }}</span>
      </div>
      <div class="flex gap-2">
        <NuxtLink :to="`/admin/customers/${id}/edit`" class="btn btn-secondary"><i class="fas fa-edit"></i> Edit</NuxtLink>
        <button class="btn btn-error"><i class="fas fa-trash"></i> Delete</button>
      </div>
    </div>

    <div class="customer-header mb-6">
      <img :src="customer.avatar" :alt="customer.name" class="customer-avatar">
      <div class="flex-1">
        <h2 style="font-size: 1.5rem; font-weight: 700; margin-bottom: 0.25rem;">{{ customer.name }}</h2>
        <p class="text-secondary">{{ customer.email }}</p>
        <div class="flex gap-2 mt-2">
          <span :class="['badge', customer.status === 'Active' ? 'badge-success' : 'badge-warning']">{{ customer.status }}</span>
          <span class="badge badge-secondary">{{ customer.type }}</span>
        </div>
      </div>
    </div>

    <div class="admin-stats mb-6">
      <div class="stat-card">
        <div class="stat-header"><div class="stat-icon purple"><i class="fas fa-shopping-bag"></i></div></div>
        <div class="stat-value">{{ customer.totalOrders }}</div>
        <div class="stat-label">Total Orders</div>
      </div>
      <div class="stat-card">
        <div class="stat-header"><div class="stat-icon green"><i class="fas fa-dollar-sign"></i></div></div>
        <div class="stat-value">{{ customer.totalSpent }}</div>
        <div class="stat-label">Total Spent</div>
      </div>
      <div class="stat-card">
        <div class="stat-header"><div class="stat-icon orange"><i class="fas fa-star"></i></div></div>
        <div class="stat-value">{{ customer.avgOrderValue }}</div>
        <div class="stat-label">Avg Order Value</div>
      </div>
      <div class="stat-card">
        <div class="stat-header"><div class="stat-icon pink"><i class="fas fa-heart"></i></div></div>
        <div class="stat-value">{{ customer.wishlistItems }}</div>
        <div class="stat-label">Wishlist Items</div>
      </div>
    </div>

    <div class="grid lg:grid-cols-3 gap-6">
      <div class="lg:col-span-2">
        <div class="card">
          <div class="card-header"><h3 class="card-title">Recent Orders</h3></div>
          <div class="admin-table-wrapper">
            <table class="admin-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Date</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="order in orders" :key="order.id">
                  <td><NuxtLink :to="`/admin/orders/${order.id}`" class="text-primary font-semibold">{{ order.orderId }}</NuxtLink></td>
                  <td>{{ order.date }}</td>
                  <td>{{ order.amount }}</td>
                  <td><span :class="['badge', order.status === 'Delivered' ? 'badge-success' : 'badge-warning']">{{ order.status }}</span></td>
                  <td><NuxtLink :to="`/admin/orders/${order.id}`" class="btn btn-ghost btn-sm btn-icon"><i class="fas fa-eye"></i></NuxtLink></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div class="space-y-6">
        <div class="card">
          <div class="card-header"><h3 class="card-title">Contact Information</h3></div>
          <div class="card-body space-y-3 text-sm">
            <div class="flex justify-between"><span class="text-secondary">Email:</span><span>{{ customer.email }}</span></div>
            <div class="flex justify-between"><span class="text-secondary">Phone:</span><span>{{ customer.phone }}</span></div>
            <div class="flex justify-between"><span class="text-secondary">Joined:</span><span>{{ customer.joinedDate }}</span></div>
            <div class="flex justify-between"><span class="text-secondary">Last Order:</span><span>{{ customer.lastOrder }}</span></div>
          </div>
        </div>

        <div class="card">
          <div class="card-header"><h3 class="card-title">Shipping Address</h3></div>
          <div class="card-body text-sm">
            <p>{{ customer.address }}</p>
            <p>{{ customer.city }}, {{ customer.state }} {{ customer.zip }}</p>
          </div>
        </div>

        <div class="card">
          <div class="card-body space-y-3">
            <NuxtLink :to="`/admin/customers/${id}/edit`" class="btn btn-primary w-full"><i class="fas fa-edit"></i> Edit Customer</NuxtLink>
            <button class="btn btn-secondary w-full"><i class="fas fa-envelope"></i> Send Email</button>
          </div>
        </div>
      </div>
    </div>
  </NuxtLayout>
</template>

<script setup>
definePageMeta({ layout: false })

const route = useRoute()
const id = route.params.id

const customer = ref({
  name: 'John Smith',
  email: 'john.smith@email.com',
  avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
  status: 'Active',
  type: 'VIP',
  totalOrders: '24',
  totalSpent: '$2,456',
  avgOrderValue: '$102',
  wishlistItems: '8',
  phone: '+1 (555) 123-4567',
  joinedDate: 'Jan 15, 2023',
  lastOrder: 'Mar 28, 2024',
  address: '123 Main Street, Apt 4B',
  city: 'New York',
  state: 'NY',
  zip: '10001'
})

const orders = ref([
  { id: 1, orderId: '#ORD-2024-1234', date: 'Mar 28, 2024', amount: '$189.99', status: 'Delivered' },
  { id: 2, orderId: '#ORD-2024-1189', date: 'Mar 15, 2024', amount: '$245.50', status: 'Delivered' },
  { id: 3, orderId: '#ORD-2024-1156', date: 'Feb 28, 2024', amount: '$79.99', status: 'Delivered' }
])
</script>

<style scoped>
.customer-header { display: flex; align-items: center; gap: 1.5rem; padding: 2rem; background: var(--bg-secondary); border-radius: var(--radius-lg); }
.customer-avatar { width: 100px; height: 100px; border-radius: 50%; object-fit: cover; }
</style>
