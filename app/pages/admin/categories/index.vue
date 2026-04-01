<template>
  <NuxtLayout name="admin">
    <!-- Actions Bar -->
    <div class="flex flex-wrap items-center justify-between gap-4 mb-6">
      <div class="search-wrapper" style="max-width: 300px;">
        <i class="fas fa-search search-icon"></i>
        <input type="text" class="search-input" placeholder="Search categories..." v-model="searchQuery">
      </div>
      <NuxtLink to="/admin/categories/add" class="btn btn-primary"><i class="fas fa-plus"></i> Add Category</NuxtLink>
    </div>

    <!-- Stats Cards -->
    <div class="admin-stats mb-6">
      <div class="stat-card">
        <div class="stat-header"><div class="stat-icon purple"><i class="fas fa-tags"></i></div></div>
        <div class="stat-value">12</div>
        <div class="stat-label">Total Categories</div>
      </div>
      <div class="stat-card">
        <div class="stat-header"><div class="stat-icon green"><i class="fas fa-check-circle"></i></div></div>
        <div class="stat-value">10</div>
        <div class="stat-label">Active</div>
      </div>
      <div class="stat-card">
        <div class="stat-header"><div class="stat-icon orange"><i class="fas fa-box"></i></div></div>
        <div class="stat-value">8,150</div>
        <div class="stat-label">Total Products</div>
      </div>
      <div class="stat-card">
        <div class="stat-header"><div class="stat-icon pink"><i class="fas fa-star"></i></div></div>
        <div class="stat-value">Fashion</div>
        <div class="stat-label">Top Category</div>
      </div>
    </div>

    <!-- Categories Table -->
    <div class="admin-table-wrapper">
      <table class="admin-table">
        <thead>
          <tr>
            <th><input type="checkbox"></th>
            <th>Category</th>
            <th>Slug</th>
            <th>Products</th>
            <th>Status</th>
            <th>Created</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="category in categories" :key="category.id">
            <td><input type="checkbox"></td>
            <td>
              <div class="flex items-center gap-3">
                <div class="category-icon-preview" :style="{ background: category.gradient }">
                  <i :class="category.icon"></i>
                </div>
                <div>
                  <div class="font-semibold">{{ category.name }}</div>
                  <div class="text-xs text-secondary">{{ category.description }}</div>
                </div>
              </div>
            </td>
            <td>{{ category.slug }}</td>
            <td>{{ category.products }}</td>
            <td><span :class="['badge', category.status === 'Active' ? 'badge-success' : 'badge-warning']">{{ category.status }}</span></td>
            <td>{{ category.created }}</td>
            <td>
              <div class="table-actions">
                <NuxtLink :to="`/admin/categories/${category.id}`" class="btn btn-ghost btn-sm btn-icon" title="View"><i class="fas fa-eye"></i></NuxtLink>
                <NuxtLink :to="`/admin/categories/${category.id}/edit`" class="btn btn-ghost btn-sm btn-icon" title="Edit"><i class="fas fa-edit"></i></NuxtLink>
                <button class="btn btn-ghost btn-sm btn-icon text-error" title="Delete"><i class="fas fa-trash"></i></button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Pagination -->
    <div class="flex items-center justify-between mt-6">
      <span class="text-sm text-secondary">Showing 1-6 of 12 categories</span>
      <div class="flex gap-2">
        <button class="btn btn-secondary btn-sm"><i class="fas fa-chevron-left"></i></button>
        <button class="btn btn-primary btn-sm">1</button>
        <button class="btn btn-secondary btn-sm">2</button>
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

const categories = ref([
  { id: 1, name: 'Fashion', description: 'Clothing & Accessories', slug: 'fashion', products: '2,540', status: 'Active', created: 'Jan 15, 2024', icon: 'fas fa-tshirt', gradient: 'var(--gradient-primary)' },
  { id: 2, name: 'Electronics', description: 'Gadgets & Devices', slug: 'electronics', products: '1,890', status: 'Active', created: 'Jan 15, 2024', icon: 'fas fa-mobile-alt', gradient: 'var(--gradient-secondary)' },
  { id: 3, name: 'Home & Living', description: 'Furniture & Decor', slug: 'home-living', products: '980', status: 'Active', created: 'Jan 18, 2024', icon: 'fas fa-couch', gradient: 'linear-gradient(135deg, #10B981, #059669)' },
  { id: 4, name: 'Jewelry', description: 'Rings, Necklaces & More', slug: 'jewelry', products: '650', status: 'Active', created: 'Jan 20, 2024', icon: 'fas fa-gem', gradient: 'linear-gradient(135deg, #F59E0B, #D97706)' },
  { id: 5, name: 'Sports', description: 'Sports & Fitness', slug: 'sports', products: '1,200', status: 'Active', created: 'Jan 22, 2024', icon: 'fas fa-futbol', gradient: 'linear-gradient(135deg, #8B5CF6, #7C3AED)' },
  { id: 6, name: 'Beauty', description: 'Cosmetics & Skincare', slug: 'beauty', products: '890', status: 'Inactive', created: 'Jan 25, 2024', icon: 'fas fa-heart', gradient: 'linear-gradient(135deg, #EF4444, #DC2626)' }
])
</script>

<style scoped>
.category-icon-preview {
  width: 50px;
  height: 50px;
  border-radius: var(--radius);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.25rem;
  color: white;
}

.table-actions {
  display: flex;
  gap: 0.5rem;
}
</style>
