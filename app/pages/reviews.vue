<template>
  <NuxtLayout name="frontend">
    <section class="section">
      <div class="container">
        <!-- Filter & Sort -->
        <div class="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div class="reviews-filter" style="flex: 1; max-width: 100%;">
            <span v-for="chip in filterChips" :key="chip" class="filter-chip" :class="{ active: activeFilter === chip }" @click="activeFilter = chip">{{ chip }}</span>
          </div>
          <button class="btn btn-primary write-review-btn hidden md:flex">
            <i class="fas fa-pen"></i> Write a Review
          </button>
        </div>

        <!-- Reviews Grid -->
        <div class="grid md:grid-cols-2 gap-4">
          <!-- Review Cards -->
          <div v-for="review in reviews" :key="review.id" class="review-card">
            <div class="review-header">
              <div class="review-user">
                <img :src="review.avatar" alt="User" class="review-avatar">
                <div class="review-user-info">
                  <span class="review-user-name">{{ review.name }}</span>
                  <span class="review-verified"><i class="fas fa-check-circle"></i> Verified Purchase</span>
                </div>
              </div>
              <span class="review-date">{{ review.date }}</span>
            </div>
            <div class="review-rating">
              <i v-for="star in 5" :key="star" :class="star <= review.rating ? 'fas fa-star' : 'far fa-star'"></i>
            </div>
            <p class="review-content">{{ review.content }}</p>
            <div v-if="review.images && review.images.length" class="review-images">
              <img v-for="(img, index) in review.images" :key="index" :src="img" alt="Review" class="review-image">
            </div>
            <NuxtLink :to="`/products/${review.productId}`" class="review-product-link">
              <img :src="review.productImage" alt="Product" class="review-product-img">
              <div>
                <div class="font-semibold text-sm">{{ review.productName }}</div>
                <div class="text-xs text-secondary">${{ review.productPrice }}</div>
              </div>
              <i class="fas fa-chevron-right ml-auto text-tertiary"></i>
            </NuxtLink>
            <div class="review-helpful">
              <span class="review-helpful-text">Was this helpful?</span>
              <button class="review-helpful-btn"><i class="fas fa-thumbs-up"></i> {{ review.helpful }}</button>
              <button class="review-helpful-btn"><i class="fas fa-thumbs-down"></i> {{ review.notHelpful }}</button>
            </div>
          </div>
        </div>

        <!-- Load More -->
        <div class="text-center mt-8">
          <button class="btn btn-secondary btn-lg">
            <i class="fas fa-spinner"></i> Load More Reviews
          </button>
        </div>
      </div>
    </section>

    <!-- Mobile Write Review Button -->
    <button class="btn btn-primary btn-icon write-review-btn-mobile md:hidden">
      <i class="fas fa-pen"></i>
    </button>
  </NuxtLayout>
</template>

<script setup>
definePageMeta({
  layout: false
})

const filterChips = ref(['All Reviews', '5 Stars', '4 Stars', '3 Stars', 'With Photos', 'With Videos', 'Verified Only'])
const activeFilter = ref('All Reviews')

const reviews = ref([
  { id: 1, name: 'John Smith', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop', date: '2 days ago', rating: 5, content: 'Absolutely love this smart watch! The health tracking features are incredibly accurate, and the battery life is amazing. I can go almost two days without charging with normal use.', images: ['https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=150&h=150&fit=crop', 'https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=150&h=150&fit=crop'], productId: 1, productImage: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=100&h=100&fit=crop', productName: 'Premium Smart Watch Pro Max', productPrice: '199.99', helpful: 24, notHelpful: 2 },
  { id: 2, name: 'Sarah Johnson', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop', date: '1 week ago', rating: 5, content: "Best running shoes I've ever owned! Super comfortable and the cushioning is perfect. I've run over 100 miles in them and they still feel brand new.", images: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=150&h=150&fit=crop'], productId: 2, productImage: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=100&h=100&fit=crop', productName: 'Air Max Running Shoes', productPrice: '149.99', helpful: 56, notHelpful: 1 },
  { id: 3, name: 'Mike Chen', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop', date: '2 weeks ago', rating: 4, content: 'Great headphones overall! The noise cancellation is top-notch and the sound quality is excellent. Only giving 4 stars because I wish the ear cups were a bit larger for bigger ears.', images: [], productId: 3, productImage: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100&h=100&fit=crop', productName: 'Wireless Headphones Pro', productPrice: '299.99', helpful: 18, notHelpful: 3 },
  { id: 4, name: 'Emily Davis', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop', date: '3 weeks ago', rating: 5, content: "This perfume smells incredible! I get compliments every time I wear it. The scent lasts all day and isn't overpowering. Highly recommend!", images: ['https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=150&h=150&fit=crop', 'https://images.unsplash.com/photo-1594035910387-fea47794261f?w=150&h=150&fit=crop', 'https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?w=150&h=150&fit=crop'], productId: 4, productImage: 'https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=100&h=100&fit=crop', productName: 'Luxury Perfume Set', productPrice: '89.99', helpful: 89, notHelpful: 2 }
])
</script>

<style scoped>
.reviews-filter {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  padding: 1rem;
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  margin-bottom: 2rem;
}
.filter-chip {
  padding: 0.5rem 1rem;
  font-size: 0.875rem;
  font-weight: 500;
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-full);
  cursor: pointer;
  transition: all 0.2s;
}
.filter-chip:hover,
.filter-chip.active {
  background: var(--primary);
  border-color: var(--primary);
  color: white;
}
.review-product-link {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem;
  background: var(--bg-secondary);
  border-radius: var(--radius);
  margin-top: 1rem;
}
.review-product-img {
  width: 50px;
  height: 50px;
  border-radius: var(--radius);
  object-fit: cover;
}
.write-review-btn-mobile {
  position: fixed;
  bottom: 100px;
  right: 1.5rem;
  z-index: 100;
  width: 56px;
  height: 56px;
  box-shadow: 0 4px 20px rgba(99, 102, 241, 0.4);
}
</style>
