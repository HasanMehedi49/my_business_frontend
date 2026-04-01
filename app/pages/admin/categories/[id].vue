<template>
  <NuxtLayout name="admin">
    <div class="flex items-center gap-2 mb-6">
      <NuxtLink to="/admin/categories" class="btn btn-ghost btn-sm"><i class="fas fa-arrow-left"></i></NuxtLink>
      <span class="text-secondary">Back to Categories</span>
    </div>

    <div class="category-hero">
      <div class="category-hero-icon"><i :class="category.icon"></i></div>
      <h2 style="font-size: 2rem; font-weight: 800; margin-bottom: 0.5rem;">{{ category.name }}</h2>
      <p style="opacity: 0.9;">{{ category.subtitle }}</p>
      <span class="badge badge-success mt-4">{{ category.status }}</span>
    </div>

    <div class="admin-stats mb-6">
      <div class="stat-card">
        <div class="stat-header"><div class="stat-icon purple"><i class="fas fa-box"></i></div></div>
        <div class="stat-value">{{ category.products }}</div>
        <div class="stat-label">Total Products</div>
      </div>
      <div class="stat-card">
        <div class="stat-header"><div class="stat-icon green"><i class="fas fa-eye"></i></div></div>
        <div class="stat-value">{{ category.views }}</div>
        <div class="stat-label">Page Views</div>
      </div>
      <div class="stat-card">
        <div class="stat-header"><div class="stat-icon orange"><i class="fas fa-shopping-cart"></i></div></div>
        <div class="stat-value">{{ category.sales }}</div>
        <div class="stat-label">Total Sales</div>
      </div>
      <div class="stat-card">
        <div class="stat-header"><div class="stat-icon pink"><i class="fas fa-chart-line"></i></div></div>
        <div class="stat-value">{{ category.growth }}</div>
        <div class="stat-label">Growth</div>
      </div>
    </div>

    <div class="grid lg:grid-cols-3 gap-6">
      <div class="lg:col-span-2">
        <div class="card">
          <div class="card-header flex items-center justify-between">
            <h3 class="card-title">Products in this Category</h3>
            <NuxtLink to="/admin/products" class="btn btn-secondary btn-sm">View All</NuxtLink>
          </div>
          <div class="admin-table-wrapper">
            <table class="admin-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th>Status</th>
                  <th>Actions</th>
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
                  <td>{{ product.price }}</td>
                  <td>{{ product.stock }}</td>
                  <td><span class="badge badge-success">{{ product.status }}</span></td>
                  <td>
                    <div class="table-actions">
                      <NuxtLink :to="`/admin/products/${product.id}`" class="btn btn-ghost btn-sm btn-icon"><i class="fas fa-eye"></i></NuxtLink>
                      <NuxtLink :to="`/admin/products/${product.id}/edit`" class="btn btn-ghost btn-sm btn-icon"><i class="fas fa-edit"></i></NuxtLink>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div class="space-y-6">
        <div class="card">
          <div class="card-header"><h3 class="card-title">Category Information</h3></div>
          <div class="card-body space-y-3 text-sm">
            <div class="flex justify-between"><span class="text-secondary">Slug:</span><span>{{ category.slug }}</span></div>
            <div class="flex justify-between"><span class="text-secondary">Parent:</span><span>{{ category.parent }}</span></div>
            <div class="flex justify-between"><span class="text-secondary">Created:</span><span>{{ category.created }}</span></div>
            <div class="flex justify-between"><span class="text-secondary">Updated:</span><span>{{ category.updated }}</span></div>
            <hr>
            <div><span class="text-secondary">Description:</span></div>
            <p>{{ category.description }}</p>
          </div>
        </div>

        <div class="card">
          <div class="card-header"><h3 class="card-title">SEO Information</h3></div>
          <div class="card-body space-y-3 text-sm">
            <div><span class="text-secondary">Meta Title:</span></div>
            <p>{{ category.metaTitle }}</p>
            <hr>
            <div><span class="text-secondary">Meta Description:</span></div>
            <p>{{ category.metaDescription }}</p>
          </div>
        </div>

        <div class="card">
          <div class="card-body space-y-3">
            <NuxtLink :to="`/admin/categories/${id}/edit`" class="btn btn-primary w-full"><i class="fas fa-edit"></i> Edit Category</NuxtLink>
            <button class="btn btn-ghost w-full text-error"><i class="fas fa-trash"></i> Delete Category</button>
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

const category = ref({
  name: 'Fashion',
  subtitle: 'Clothing & Accessories',
  icon: 'fas fa-tshirt',
  status: 'Active',
  slug: 'fashion',
  parent: 'None',
  created: 'Jan 15, 2024',
  updated: 'Mar 28, 2024',
  description: 'Explore our wide range of clothing and accessories for men, women, and kids.',
  metaTitle: 'Fashion - Shop Clothing & Accessories | ShopVibe',
  metaDescription: 'Discover the latest fashion trends. Shop clothing, shoes, and accessories.',
  products: '2,540',
  views: '125.8K',
  sales: '$89.5K',
  growth: '+12.5%'
})

const products = ref([
  { id: 1, name: 'Classic White Sneakers', image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=100&h=100&fit=crop', price: '$119.99', stock: 68, status: 'Active' },
  { id: 2, name: 'Summer Dress', image: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=100&h=100&fit=crop', price: '$79.99', stock: 45, status: 'Active' },
  { id: 3, name: 'Denim Jacket', image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=100&h=100&fit=crop', price: '$129.99', stock: 32, status: 'Active' }
])
</script>

<style scoped>
.category-hero { padding: 3rem; background: var(--gradient-primary); border-radius: var(--radius-lg); color: white; text-align: center; margin-bottom: 2rem; }
.category-hero-icon { width: 100px; height: 100px; background: rgba(255,255,255,0.2); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 2.5rem; margin: 0 auto 1rem; }
.product-thumb { width: 50px; height: 50px; border-radius: var(--radius); object-fit: cover; }
.table-actions { display: flex; gap: 0.5rem; }
</style>
