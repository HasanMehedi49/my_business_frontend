<template>
  <NuxtLayout name="admin">
    <div class="flex flex-wrap items-center justify-between gap-4 mb-6">
      <div class="flex items-center gap-2 text-sm">
        <NuxtLink to="/admin/orders" class="text-secondary hover:text-primary">Orders</NuxtLink>
        <i class="fas fa-chevron-right text-secondary" style="font-size: 0.75rem;"></i>
        <span>{{ order.orderId }}</span>
      </div>
      <div class="flex gap-2">
        <NuxtLink :to="`/admin/orders/${id}/edit`" class="btn btn-secondary"><i class="fas fa-edit"></i> Edit</NuxtLink>
        <button class="btn btn-primary"><i class="fas fa-print"></i> Print Invoice</button>
      </div>
    </div>

    <div class="grid lg:grid-cols-3 gap-6">
      <div class="lg:col-span-2">
        <div class="card mb-6">
          <div class="card-header">
            <h3 class="card-title">Order {{ order.orderId }}</h3>
            <span :class="['badge', order.status === 'Delivered' ? 'badge-success' : order.status === 'Processing' ? 'badge-warning' : 'badge-secondary']">{{ order.status }}</span>
          </div>
          <div class="card-body">
            <div class="grid md:grid-cols-4 gap-4 text-sm">
              <div><span class="text-secondary">Order Date:</span><br><span class="font-semibold">{{ order.date }}</span></div>
              <div><span class="text-secondary">Payment:</span><br><span class="badge badge-success">{{ order.paymentStatus }}</span></div>
              <div><span class="text-secondary">Shipping:</span><br><span class="font-semibold">{{ order.shippingMethod }}</span></div>
              <div><span class="text-secondary">Total:</span><br><span class="font-semibold text-lg">{{ order.total }}</span></div>
            </div>
          </div>
        </div>

        <div class="card mb-6">
          <div class="card-header"><h3 class="card-title">Order Items</h3></div>
          <div class="admin-table-wrapper">
            <table class="admin-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Price</th>
                  <th>Quantity</th>
                  <th>Total</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="item in order.items" :key="item.id">
                  <td>
                    <div class="flex items-center gap-3">
                      <img :src="item.image" :alt="item.name" class="product-thumb">
                      <div>
                        <div class="font-semibold">{{ item.name }}</div>
                        <div class="text-xs text-secondary">{{ item.variant }}</div>
                      </div>
                    </div>
                  </td>
                  <td>{{ item.price }}</td>
                  <td>{{ item.quantity }}</td>
                  <td class="font-semibold">{{ item.total }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div class="card">
          <div class="card-header"><h3 class="card-title">Order Timeline</h3></div>
          <div class="card-body">
            <div v-for="(event, index) in order.timeline" :key="index" class="timeline-item">
              <div class="timeline-icon" :style="{ background: event.color }"><i :class="event.icon"></i></div>
              <div class="flex-1">
                <div class="font-semibold">{{ event.title }}</div>
                <div class="text-sm text-secondary">{{ event.date }}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="space-y-6">
        <div class="card">
          <div class="card-header"><h3 class="card-title">Customer</h3></div>
          <div class="card-body">
            <div class="flex items-center gap-3 mb-4">
              <img :src="order.customer.avatar" :alt="order.customer.name" style="width: 50px; height: 50px; border-radius: 50%;">
              <div>
                <div class="font-semibold">{{ order.customer.name }}</div>
                <div class="text-sm text-secondary">{{ order.customer.email }}</div>
              </div>
            </div>
            <NuxtLink :to="`/admin/customers/${order.customer.id}`" class="btn btn-secondary btn-sm w-full">View Profile</NuxtLink>
          </div>
        </div>

        <div class="card">
          <div class="card-header"><h3 class="card-title">Shipping Address</h3></div>
          <div class="card-body text-sm">
            <p class="font-semibold">{{ order.shipping.name }}</p>
            <p>{{ order.shipping.address }}</p>
            <p>{{ order.shipping.city }}, {{ order.shipping.state }} {{ order.shipping.zip }}</p>
            <p>{{ order.shipping.phone }}</p>
          </div>
        </div>

        <div class="card">
          <div class="card-header"><h3 class="card-title">Order Summary</h3></div>
          <div class="card-body space-y-3 text-sm">
            <div class="flex justify-between"><span class="text-secondary">Subtotal:</span><span>{{ order.subtotal }}</span></div>
            <div class="flex justify-between"><span class="text-secondary">Shipping:</span><span>{{ order.shippingCost }}</span></div>
            <div class="flex justify-between"><span class="text-secondary">Tax:</span><span>{{ order.tax }}</span></div>
            <div class="flex justify-between"><span class="text-secondary">Discount:</span><span class="text-success">{{ order.discount }}</span></div>
            <hr>
            <div class="flex justify-between font-semibold text-lg"><span>Total:</span><span>{{ order.total }}</span></div>
          </div>
        </div>

        <div class="card">
          <div class="card-body space-y-3">
            <NuxtLink :to="`/admin/orders/${id}/edit`" class="btn btn-primary w-full"><i class="fas fa-edit"></i> Edit Order</NuxtLink>
            <NuxtLink to="/admin/orders" class="btn btn-secondary w-full"><i class="fas fa-arrow-left"></i> Back to Orders</NuxtLink>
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

const order = ref({
  orderId: '#ORD-2024-1234',
  date: 'Mar 28, 2024 10:30 AM',
  status: 'Processing',
  paymentStatus: 'Paid',
  shippingMethod: 'Express',
  total: '$387.97',
  subtotal: '$349.98',
  shippingCost: '$9.99',
  tax: '$28.00',
  discount: '-$0.00',
  customer: {
    id: 1,
    name: 'John Smith',
    email: 'john.smith@email.com',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop'
  },
  shipping: {
    name: 'John Smith',
    address: '123 Main Street, Apt 4B',
    city: 'New York',
    state: 'NY',
    zip: '10001',
    phone: '+1 (555) 123-4567'
  },
  items: [
    { id: 1, name: 'Premium Smart Watch', variant: 'Black / 44mm', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=100&h=100&fit=crop', price: '$199.99', quantity: 1, total: '$199.99' },
    { id: 2, name: 'Wireless Earbuds Pro', variant: 'White', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100&h=100&fit=crop', price: '$149.99', quantity: 1, total: '$149.99' }
  ],
  timeline: [
    { title: 'Order Placed', date: 'Mar 28, 2024 10:30 AM', icon: 'fas fa-shopping-cart', color: '#10B981' },
    { title: 'Payment Confirmed', date: 'Mar 28, 2024 10:32 AM', icon: 'fas fa-credit-card', color: '#10B981' },
    { title: 'Processing', date: 'Mar 28, 2024 11:00 AM', icon: 'fas fa-cog', color: '#F59E0B' }
  ]
})
</script>

<style scoped>
.product-thumb { width: 60px; height: 60px; border-radius: var(--radius); object-fit: cover; }
.timeline-item { display: flex; align-items: flex-start; gap: 1rem; padding: 1rem 0; border-bottom: 1px solid var(--border-color); }
.timeline-item:last-child { border-bottom: none; }
.timeline-icon { width: 36px; height: 36px; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; font-size: 0.875rem; }
</style>
