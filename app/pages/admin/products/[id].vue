<template>
  <NuxtLayout name="admin">
    <div class="flex flex-wrap items-center justify-between gap-4 mb-6">
      <div class="flex items-center gap-2 text-sm">
        <NuxtLink to="/admin/products" class="text-secondary hover:text-primary">Products</NuxtLink>
        <i class="fas fa-chevron-right text-secondary" style="font-size: 0.75rem;"></i>
        <span>{{ product.name }}</span>
      </div>
      <div class="flex gap-2">
        <NuxtLink :to="`/admin/products/${id}/edit`" class="btn btn-secondary"><i class="fas fa-edit"></i> Edit</NuxtLink>
        <button class="btn btn-error"><i class="fas fa-trash"></i> Delete</button>
      </div>
    </div>

    <div class="grid lg:grid-cols-3 gap-6">
      <div class="lg:col-span-2">
        <div class="card mb-6">
          <div class="card-body">
            <div class="product-gallery">
              <img :src="product.image" :alt="product.name" class="product-main-image">
              <div class="product-thumbnails">
                <img v-for="(img, index) in product.gallery" :key="index" :src="img" alt="Thumbnail" class="thumbnail">
              </div>
            </div>
          </div>
        </div>

        <div class="card mb-6">
          <div class="card-header"><h3 class="card-title">Product Details</h3></div>
          <div class="card-body">
            <h2 class="text-2xl font-bold mb-2">{{ product.name }}</h2>
            <div class="flex items-center gap-4 mb-4">
              <span class="text-2xl font-bold text-primary">{{ product.price }}</span>
              <span class="text-lg text-secondary" style="text-decoration: line-through;">{{ product.comparePrice }}</span>
              <span class="badge badge-error">{{ product.discount }}</span>
            </div>
            <p class="text-secondary mb-4">{{ product.description }}</p>
            <div class="flex items-center gap-2 mb-4">
              <div class="flex text-warning">
                <i class="fas fa-star"></i>
                <i class="fas fa-star"></i>
                <i class="fas fa-star"></i>
                <i class="fas fa-star"></i>
                <i class="fas fa-star-half-alt"></i>
              </div>
              <span class="text-secondary">({{ product.reviewCount }} reviews)</span>
            </div>
          </div>
        </div>

        <div class="card">
          <div class="card-header"><h3 class="card-title">Specifications</h3></div>
          <div class="card-body">
            <div class="info-grid">
              <div v-for="(spec, index) in product.specifications" :key="index" class="info-item">
                <div class="info-label">{{ spec.label }}</div>
                <div class="info-value">{{ spec.value }}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="space-y-6">
        <div class="card">
          <div class="card-header"><h3 class="card-title">Status & Inventory</h3></div>
          <div class="card-body space-y-3 text-sm">
            <div class="flex justify-between"><span class="text-secondary">Status:</span><span :class="['badge', product.status === 'Active' ? 'badge-success' : 'badge-warning']">{{ product.status }}</span></div>
            <div class="flex justify-between"><span class="text-secondary">SKU:</span><span>{{ product.sku }}</span></div>
            <div class="flex justify-between"><span class="text-secondary">Stock:</span><span>{{ product.stock }} units</span></div>
            <div class="flex justify-between"><span class="text-secondary">Sold:</span><span>{{ product.sold }} units</span></div>
          </div>
        </div>

        <div class="card">
          <div class="card-header"><h3 class="card-title">Organization</h3></div>
          <div class="card-body space-y-3 text-sm">
            <div class="flex justify-between"><span class="text-secondary">Category:</span><span>{{ product.category }}</span></div>
            <div class="flex justify-between"><span class="text-secondary">Brand:</span><span>{{ product.brand }}</span></div>
            <div class="flex justify-between"><span class="text-secondary">Created:</span><span>{{ product.created }}</span></div>
            <div class="flex justify-between"><span class="text-secondary">Updated:</span><span>{{ product.updated }}</span></div>
          </div>
        </div>

        <div class="card">
          <div class="card-header"><h3 class="card-title">Sales Performance</h3></div>
          <div class="card-body space-y-3 text-sm">
            <div class="flex justify-between"><span class="text-secondary">Total Revenue:</span><span class="font-semibold">{{ product.revenue }}</span></div>
            <div class="flex justify-between"><span class="text-secondary">Orders:</span><span>{{ product.orders }}</span></div>
            <div class="flex justify-between"><span class="text-secondary">Views:</span><span>{{ product.views }}</span></div>
            <div class="flex justify-between"><span class="text-secondary">Conversion:</span><span>{{ product.conversion }}</span></div>
          </div>
        </div>

        <div class="card">
          <div class="card-body space-y-3">
            <NuxtLink :to="`/admin/products/${id}/edit`" class="btn btn-primary w-full"><i class="fas fa-edit"></i> Edit Product</NuxtLink>
            <NuxtLink to="/admin/products" class="btn btn-secondary w-full"><i class="fas fa-arrow-left"></i> Back to Products</NuxtLink>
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

const product = ref({
  name: 'Premium Smart Watch Pro Max',
  image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&h=600&fit=crop',
  gallery: [
    'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=100&h=100&fit=crop',
    'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=100&h=100&fit=crop',
    'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=100&h=100&fit=crop'
  ],
  price: '$289.99',
  comparePrice: '$349.99',
  discount: '17% OFF',
  description: 'Experience the future on your wrist with our Premium Smart Watch Pro Max. Features include health monitoring, GPS tracking, water resistance, and seamless smartphone integration.',
  reviewCount: 245,
  status: 'Active',
  sku: 'SW-PRO-001',
  stock: 68,
  sold: 1234,
  category: 'Electronics',
  brand: 'TechVibe',
  created: 'Jan 15, 2024',
  updated: 'Mar 28, 2024',
  revenue: '$287,245',
  orders: 1234,
  views: '45.2K',
  conversion: '2.73%',
  specifications: [
    { label: 'Display', value: '1.9" AMOLED' },
    { label: 'Battery', value: '7 days' },
    { label: 'Water Resistance', value: '5ATM' },
    { label: 'Connectivity', value: 'Bluetooth 5.0' },
    { label: 'Weight', value: '45g' },
    { label: 'Warranty', value: '2 Years' }
  ]
})
</script>

<style scoped>
.product-main-image { width: 100%; max-height: 400px; object-fit: cover; border-radius: var(--radius-lg); }
.product-thumbnails { display: flex; gap: 0.5rem; margin-top: 1rem; }
.thumbnail { width: 80px; height: 80px; object-fit: cover; border-radius: var(--radius); cursor: pointer; border: 2px solid var(--border-color); }
.thumbnail:hover { border-color: var(--primary); }
.info-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 1rem; }
.info-item { padding: 1rem; background: var(--bg-secondary); border-radius: var(--radius); }
.info-label { font-size: 0.75rem; color: var(--text-secondary); text-transform: uppercase; margin-bottom: 0.25rem; }
.info-value { font-size: 1rem; font-weight: 600; }
</style>
