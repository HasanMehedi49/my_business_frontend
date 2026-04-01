<template>
  <NuxtLayout name="admin">
    <div class="flex flex-wrap items-center justify-between gap-4 mb-6">
      <div class="flex items-center gap-4">
        <div class="search-wrapper" style="max-width: 300px;">
          <i class="fas fa-search search-icon"></i>
          <input type="text" class="search-input" placeholder="Search reviews...">
        </div>
        <select class="sort-select">
          <option>All Ratings</option>
          <option>5 Stars</option>
          <option>4 Stars</option>
          <option>3 Stars</option>
          <option>2 Stars</option>
          <option>1 Star</option>
        </select>
      </div>
      <button class="btn btn-secondary"><i class="fas fa-download"></i> Export</button>
    </div>

    <div class="admin-stats mb-6">
      <div class="stat-card">
        <div class="stat-header"><div class="stat-icon purple"><i class="fas fa-star"></i></div></div>
        <div class="stat-value">2,456</div>
        <div class="stat-label">Total Reviews</div>
      </div>
      <div class="stat-card">
        <div class="stat-header"><div class="stat-icon green"><i class="fas fa-star"></i></div></div>
        <div class="stat-value">4.8</div>
        <div class="stat-label">Average Rating</div>
      </div>
      <div class="stat-card">
        <div class="stat-header"><div class="stat-icon orange"><i class="fas fa-clock"></i></div></div>
        <div class="stat-value">24</div>
        <div class="stat-label">Pending</div>
      </div>
      <div class="stat-card">
        <div class="stat-header"><div class="stat-icon pink"><i class="fas fa-thumbs-up"></i></div></div>
        <div class="stat-value">89%</div>
        <div class="stat-label">Positive</div>
      </div>
    </div>

    <div class="admin-table-wrapper">
      <table class="admin-table">
        <thead>
          <tr>
            <th><input type="checkbox"></th>
            <th>Customer</th>
            <th>Product</th>
            <th>Rating</th>
            <th>Review</th>
            <th>Status</th>
            <th>Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="review in reviews" :key="review.id">
            <td><input type="checkbox"></td>
            <td>
              <div class="flex items-center gap-2">
                <img :src="review.avatar" :alt="review.customer" class="customer-avatar">
                <span class="font-semibold text-sm">{{ review.customer }}</span>
              </div>
            </td>
            <td>{{ review.product }}</td>
            <td>
              <div class="rating-stars">
                <i v-for="star in 5" :key="star" :class="star <= review.rating ? 'fas fa-star' : 'far fa-star'"></i>
              </div>
            </td>
            <td>
              <div class="review-preview">{{ review.content }}</div>
            </td>
            <td><span :class="['badge', review.status === 'Approved' ? 'badge-success' : 'badge-warning']">{{ review.status }}</span></td>
            <td class="text-secondary">{{ review.date }}</td>
            <td>
              <div class="table-actions">
                <NuxtLink :to="`/admin/reviews/${review.id}`" class="btn btn-ghost btn-sm btn-icon"><i class="fas fa-eye"></i></NuxtLink>
                <button class="btn btn-ghost btn-sm btn-icon text-success" title="Approve"><i class="fas fa-check"></i></button>
                <button class="btn btn-ghost btn-sm btn-icon text-error" title="Delete"><i class="fas fa-trash"></i></button>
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

const reviews = ref([
  { id: 1, customer: 'John Smith', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=60&h=60&fit=crop', product: 'Smart Watch Pro', rating: 5, content: 'Absolutely love this smart watch! The health tracking features are incredibly accurate...', status: 'Approved', date: 'Mar 15, 2024' },
  { id: 2, customer: 'Sarah Johnson', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=60&h=60&fit=crop', product: 'Wireless Headphones', rating: 4, content: 'Great sound quality and comfortable to wear. Battery life could be better...', status: 'Approved', date: 'Mar 14, 2024' },
  { id: 3, customer: 'Mike Chen', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&h=60&fit=crop', product: 'Running Shoes', rating: 5, content: 'Best running shoes I have ever owned. Very comfortable and stylish...', status: 'Pending', date: 'Mar 14, 2024' }
])
</script>

<style scoped>
.customer-avatar { width: 32px; height: 32px; border-radius: 50%; object-fit: cover; }
.rating-stars { color: #F59E0B; font-size: 0.875rem; }
.review-preview { max-width: 200px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; font-size: 0.875rem; }
.table-actions { display: flex; gap: 0.5rem; }
</style>
