<template>
  <NuxtLayout name="admin">
    <div class="flex flex-wrap items-center justify-between gap-4 mb-6">
      <div class="flex items-center gap-2 text-sm">
        <NuxtLink to="/admin/flash-sales" class="text-secondary hover:text-primary">Flash Sales</NuxtLink>
        <i class="fas fa-chevron-right text-secondary" style="font-size: 0.75rem;"></i>
        <span>{{ flashSale.name }}</span>
      </div>
      <div class="flex gap-2">
        <NuxtLink :to="`/admin/flash-sales/${id}/edit`" class="btn btn-secondary"><i class="fas fa-edit"></i> Edit</NuxtLink>
        <button class="btn btn-error"><i class="fas fa-trash"></i> Delete</button>
      </div>
    </div>

    <div class="discount-banner mb-6">
      <div class="mb-2"><i class="fas fa-bolt"></i> Flash Sale</div>
      <h2 style="font-size: 2rem; font-weight: 800;">{{ flashSale.name }}</h2>
      <div class="discount-value">{{ flashSale.discountValue }}</div>
      <span :class="['badge', flashSale.status === 'Active' ? 'badge-success' : 'badge-warning', 'mt-2']">{{ flashSale.status }}</span>
    </div>

    <div class="admin-stats mb-6">
      <div class="stat-card">
        <div class="stat-header"><div class="stat-icon purple"><i class="fas fa-box"></i></div></div>
        <div class="stat-value">{{ flashSale.totalProducts }}</div>
        <div class="stat-label">Products</div>
      </div>
      <div class="stat-card">
        <div class="stat-header"><div class="stat-icon green"><i class="fas fa-shopping-cart"></i></div></div>
        <div class="stat-value">{{ flashSale.totalOrders }}</div>
        <div class="stat-label">Orders</div>
      </div>
      <div class="stat-card">
        <div class="stat-header"><div class="stat-icon orange"><i class="fas fa-dollar-sign"></i></div></div>
        <div class="stat-value">{{ flashSale.revenue }}</div>
        <div class="stat-label">Revenue</div>
      </div>
      <div class="stat-card">
        <div class="stat-header"><div class="stat-icon pink"><i class="fas fa-clock"></i></div></div>
        <div class="stat-value">{{ flashSale.timeRemaining }}</div>
        <div class="stat-label">Time Remaining</div>
      </div>
    </div>

    <div class="grid lg:grid-cols-3 gap-6">
      <div class="lg:col-span-2">
        <div class="card">
          <div class="card-header"><h3 class="card-title">Products in Sale</h3></div>
          <div class="admin-table-wrapper">
            <table class="admin-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Original Price</th>
                  <th>Sale Price</th>
                  <th>Sold</th>
                  <th>Stock</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="product in products" :key="product.id">
                  <td>
                    <div class="flex items-center gap-3">
                      <img :src="product.image" :alt="product.name" class="product-thumb">
                      <span class="font-semibold">{{ product.name }}</span>
                    </div>
                  </td>
                  <td style="text-decoration: line-through;">{{ product.originalPrice }}</td>
                  <td class="text-success font-semibold">{{ product.salePrice }}</td>
                  <td>{{ product.sold }}</td>
                  <td>{{ product.stock }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div class="space-y-6">
        <div class="card">
          <div class="card-header"><h3 class="card-title">Sale Details</h3></div>
          <div class="card-body space-y-3 text-sm">
            <div class="flex justify-between"><span class="text-secondary">Discount Type:</span><span>{{ flashSale.discountType }}</span></div>
            <div class="flex justify-between"><span class="text-secondary">Discount Value:</span><span class="text-error font-semibold">{{ flashSale.discountValue }}</span></div>
            <div class="flex justify-between"><span class="text-secondary">Start Date:</span><span>{{ flashSale.startDate }}</span></div>
            <div class="flex justify-between"><span class="text-secondary">End Date:</span><span>{{ flashSale.endDate }}</span></div>
          </div>
        </div>

        <div class="card">
          <div class="card-body space-y-3">
            <NuxtLink :to="`/admin/flash-sales/${id}/edit`" class="btn btn-primary w-full"><i class="fas fa-edit"></i> Edit Sale</NuxtLink>
            <NuxtLink to="/admin/flash-sales" class="btn btn-secondary w-full"><i class="fas fa-arrow-left"></i> Back to Flash Sales</NuxtLink>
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

const flashSale = ref({
  name: 'Summer Flash Sale',
  discountType: 'Percentage',
  discountValue: '50% OFF',
  status: 'Active',
  totalProducts: '12',
  totalOrders: '156',
  revenue: '$12,450',
  timeRemaining: '8h 23m',
  startDate: 'Jul 15, 2024 10:00 AM',
  endDate: 'Jul 15, 2024 6:00 PM'
})

const products = ref([
  { id: 1, name: 'Premium Smart Watch', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=100&h=100&fit=crop', originalPrice: '$289.99', salePrice: '$144.99', sold: 45, stock: 23 },
  { id: 2, name: 'Air Max Running Shoes', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=100&h=100&fit=crop', originalPrice: '$179.99', salePrice: '$89.99', sold: 67, stock: 15 },
  { id: 3, name: 'Wireless Headphones', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100&h=100&fit=crop', originalPrice: '$349.99', salePrice: '$174.99', sold: 34, stock: 42 }
])
</script>

<style scoped>
.discount-banner { background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%); padding: 2rem; border-radius: var(--radius-lg); color: white; text-align: center; }
.discount-value { font-size: 2.5rem; font-weight: 800; color: #ffd32a; margin-top: 0.5rem; }
.product-thumb { width: 50px; height: 50px; border-radius: var(--radius); object-fit: cover; }
</style>
