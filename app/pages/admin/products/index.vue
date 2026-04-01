<template>
  <NuxtLayout name="admin">
    <!-- Actions Bar -->
    <div class="flex flex-wrap items-center justify-between gap-4 mb-6">
      <div class="flex items-center gap-4">
        <div class="search-wrapper" style="max-width: 300px;">
          <i class="fas fa-search search-icon"></i>
          <input type="text" class="search-input" placeholder="Search products..." v-model="searchQuery">
        </div>
        <select class="sort-select" v-model="categoryFilter">
          <option value="">All Categories</option>
          <option value="electronics">Electronics</option>
          <option value="fashion">Fashion</option>
          <option value="sports">Sports</option>
          <option value="beauty">Beauty</option>
        </select>
      </div>
      <NuxtLink to="/admin/products/add" class="btn btn-primary">
        <i class="fas fa-plus"></i> Add Product
      </NuxtLink>
    </div>

    <!-- Stats Cards -->
    <div class="admin-stats mb-6">
      <div class="stat-card">
        <div class="stat-header">
          <div class="stat-icon purple"><i class="fas fa-box"></i></div>
        </div>
        <div class="stat-value">245</div>
        <div class="stat-label">Total Products</div>
      </div>
      <div class="stat-card">
        <div class="stat-header">
          <div class="stat-icon green"><i class="fas fa-check-circle"></i></div>
        </div>
        <div class="stat-value">198</div>
        <div class="stat-label">In Stock</div>
      </div>
      <div class="stat-card">
        <div class="stat-header">
          <div class="stat-icon orange"><i class="fas fa-exclamation-triangle"></i></div>
        </div>
        <div class="stat-value">32</div>
        <div class="stat-label">Low Stock</div>
      </div>
      <div class="stat-card">
        <div class="stat-header">
          <div class="stat-icon pink"><i class="fas fa-times-circle"></i></div>
        </div>
        <div class="stat-value">15</div>
        <div class="stat-label">Out of Stock</div>
      </div>
    </div>

    <!-- Products Table -->
    <div class="admin-table-wrapper">
      <table class="admin-table">
        <thead>
          <tr>
            <th><input type="checkbox"></th>
            <th>Product</th>
            <th>SKU</th>
            <th>Category</th>
            <th>Price</th>
            <th>Stock</th>
            <th>Views</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="product in products" :key="product.id">
            <td><input type="checkbox"></td>
            <td>
              <div class="flex items-center gap-3">
                <img :src="product.image" :alt="product.name" class="product-thumb">
                <div>
                  <div class="font-semibold">{{ product.name }}</div>
                  <div class="text-xs text-secondary">{{ product.subtitle }}</div>
                </div>
              </div>
            </td>
            <td>{{ product.sku }}</td>
            <td>{{ product.category }}</td>
            <td>${{ product.price }}</td>
            <td>
              <span class="font-semibold" :class="getStockClass(product.stock)">{{ product.stock }}</span>
            </td>
            <td>{{ product.views }}</td>
            <td>
              <span :class="['badge', product.status === 'Active' ? 'badge-success' : 'badge-error']">
                {{ product.status }}
              </span>
            </td>
            <td>
              <div class="table-actions">
                <NuxtLink :to="`/admin/products/${product.id}`" class="btn btn-ghost btn-sm btn-icon" title="View">
                  <i class="fas fa-eye"></i>
                </NuxtLink>
                <NuxtLink :to="`/admin/products/${product.id}/edit`" class="btn btn-ghost btn-sm btn-icon" title="Edit">
                  <i class="fas fa-edit"></i>
                </NuxtLink>
                <button class="btn btn-ghost btn-sm btn-icon text-error" title="Delete" @click="deleteProduct(product.id)">
                  <i class="fas fa-trash"></i>
                </button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Pagination -->
    <div class="flex items-center justify-between mt-6">
      <span class="text-sm text-secondary">Showing 1-5 of 245 products</span>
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
const categoryFilter = ref('')

const products = ref([
  { id: 1, name: 'Premium Smart Watch', subtitle: 'Pro Max Edition', sku: 'SKU-001', category: 'Electronics', price: '199.99', stock: 24, views: '12.5K', status: 'Active', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=100&h=100&fit=crop' },
  { id: 2, name: 'Air Max Running', subtitle: 'Limited Edition', sku: 'SKU-002', category: 'Sports', price: '149.99', stock: 5, views: '8.9K', status: 'Active', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=100&h=100&fit=crop' },
  { id: 3, name: 'Wireless Headphones', subtitle: 'Pro Series', sku: 'SKU-003', category: 'Electronics', price: '299.99', stock: 42, views: '15.2K', status: 'Active', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100&h=100&fit=crop' },
  { id: 4, name: 'Luxury Perfume', subtitle: 'Gift Set', sku: 'SKU-004', category: 'Beauty', price: '89.99', stock: 0, views: '6.7K', status: 'Out of Stock', image: 'https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=100&h=100&fit=crop' },
  { id: 5, name: 'Classic Sneakers', subtitle: 'White Edition', sku: 'SKU-005', category: 'Fashion', price: '119.99', stock: 68, views: '9.3K', status: 'Active', image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=100&h=100&fit=crop' }
])

const getStockClass = (stock) => {
  if (stock === 0) return 'stock-out'
  if (stock <= 10) return 'stock-low'
  return ''
}

const deleteProduct = (id) => {
  if (confirm('Are you sure you want to delete this product?')) {
    products.value = products.value.filter(p => p.id !== id)
  }
}
</script>

<style scoped>
.product-thumb {
  width: 50px;
  height: 50px;
  border-radius: var(--radius);
  object-fit: cover;
}

.stock-low { color: var(--warning); }
.stock-out { color: var(--error); }

.table-actions {
  display: flex;
  gap: 0.5rem;
}
</style>
