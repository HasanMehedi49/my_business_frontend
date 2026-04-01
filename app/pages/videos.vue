<template>
  <NuxtLayout name="frontend">
    <section class="section">
      <div class="container">
        <!-- Featured Video -->
        <div class="featured-video">
          <div class="featured-video-wrapper" @click="openVideoModal">
            <img src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1400&h=600&fit=crop" alt="Featured Video">
            <div class="featured-video-overlay">
              <div class="featured-video-content">
                <span class="featured-badge"><i class="fas fa-fire"></i> Featured</span>
                <h2 class="featured-title">Premium Headphones - Full Review</h2>
                <p class="featured-description">Experience the ultimate sound quality with our premium wireless headphones. See the unboxing, features, and real-world testing.</p>
                <button class="btn btn-primary btn-lg">
                  <i class="fas fa-play"></i> Watch Now
                </button>
              </div>
            </div>
            <div class="video-play-btn" style="right: 10%; left: auto; transform: translateY(-50%);">
              <i class="fas fa-play"></i>
            </div>
            <span class="video-duration">12:45</span>
          </div>
        </div>

        <!-- Categories Filter -->
        <div class="video-categories">
          <span v-for="cat in categories" :key="cat" class="video-category" :class="{ active: activeCategory === cat }" @click="activeCategory = cat">{{ cat }}</span>
        </div>

        <!-- Video Gallery Grid -->
        <div class="video-gallery">
          <!-- Video Cards -->
          <div v-for="video in videos" :key="video.id" class="video-card">
            <div class="video-thumbnail" @click="openVideoModal">
              <img :src="video.thumbnail" :alt="video.title">
              <div class="video-play-btn"><i class="fas fa-play"></i></div>
              <span class="video-duration">{{ video.duration }}</span>
              <span v-if="video.badge" class="video-badge">{{ video.badge }}</span>
            </div>
            <div class="video-info">
              <h3 class="video-title">{{ video.title }}</h3>
              <p class="video-description">{{ video.description }}</p>
              <div class="video-meta">
                <div class="video-stats">
                  <span class="video-stat"><i class="fas fa-eye"></i> {{ video.views }}</span>
                  <span class="video-stat"><i class="fas fa-thumbs-up"></i> {{ video.likes }}</span>
                </div>
                <span class="video-date">{{ video.date }}</span>
              </div>
            </div>
            <NuxtLink :to="`/products/${video.productId}`" class="video-product-link">
              <img :src="video.productImage" alt="Product" class="video-product-img">
              <div class="flex-1">
                <div class="video-product-name">{{ video.productName }}</div>
                <div class="video-product-price">${{ video.productPrice }}</div>
              </div>
              <i class="fas fa-shopping-bag text-primary"></i>
            </NuxtLink>
          </div>
        </div>

        <!-- Load More -->
        <div class="text-center mt-8">
          <button class="btn btn-secondary btn-lg">
            <i class="fas fa-sync-alt"></i> Load More Videos
          </button>
        </div>
      </div>
    </section>

    <!-- Video Modal -->
    <div class="video-modal" :class="{ active: modalOpen }">
      <div class="video-modal-backdrop" @click="closeVideoModal"></div>
      <div class="video-modal-content">
        <button class="video-modal-close" @click="closeVideoModal">
          <i class="fas fa-times"></i>
        </button>
        <div class="video-player">
          <div class="text-center">
            <i class="fas fa-play-circle text-6xl mb-4" style="font-size: 4rem;"></i>
            <p>Video Player</p>
            <p class="text-sm opacity-75">Your product video plays here</p>
          </div>
        </div>
      </div>
    </div>
  </NuxtLayout>
</template>

<script setup>
definePageMeta({
  layout: false
})

const categories = ref(['All Videos', 'Electronics', 'Fashion', 'Sports', 'Beauty', 'Unboxing', 'Reviews'])
const activeCategory = ref('All Videos')
const modalOpen = ref(false)

const openVideoModal = () => {
  modalOpen.value = true
  document.body.style.overflow = 'hidden'
}

const closeVideoModal = () => {
  modalOpen.value = false
  document.body.style.overflow = ''
}

// Close on Escape
onMounted(() => {
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeVideoModal()
  })
})

const videos = ref([
  { id: 1, title: 'Smart Watch Pro Max - Complete Feature Tour', description: 'Discover all the amazing features of our latest smart watch including health monitoring, GPS tracking, and more.', thumbnail: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&h=340&fit=crop', duration: '8:32', badge: 'New', views: '125K', likes: '8.9K', date: '2 days ago', productId: 1, productImage: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=100&h=100&fit=crop', productName: 'Smart Watch Pro Max', productPrice: '199.99' },
  { id: 2, title: 'Air Max Running Shoes - Unboxing & First Look', description: 'Unboxing the latest Air Max running shoes. See the premium packaging, quality materials, and on-feet look.', thumbnail: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=340&fit=crop', duration: '6:15', views: '89K', likes: '5.2K', date: '5 days ago', productId: 2, productImage: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=100&h=100&fit=crop', productName: 'Air Max Running', productPrice: '149.99' },
  { id: 3, title: 'Luxury Perfume Collection - Fragrance Review', description: 'A detailed look at our luxury perfume set. Learn about the notes, longevity, and best occasions to wear each scent.', thumbnail: 'https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=600&h=340&fit=crop', duration: '4:48', views: '56K', likes: '3.1K', date: '1 week ago', productId: 4, productImage: 'https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=100&h=100&fit=crop', productName: 'Luxury Perfume Set', productPrice: '89.99' },
  { id: 4, title: 'Classic White Sneakers - Styling Guide', description: 'How to style white sneakers for any occasion. From casual to smart casual, see 5 different outfit ideas.', thumbnail: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600&h=340&fit=crop', duration: '5:20', views: '78K', likes: '4.5K', date: '1 week ago', productId: 5, productImage: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=100&h=100&fit=crop', productName: 'Classic White Sneakers', productPrice: '119.99' },
  { id: 5, title: 'Polaroid Camera - Real Photo Samples', description: 'See actual photos taken with this instant camera. Indoor, outdoor, portrait shots and tips for best results.', thumbnail: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=600&h=340&fit=crop', duration: '10:15', views: '45K', likes: '2.8K', date: '2 weeks ago', productId: 6, productImage: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=100&h=100&fit=crop', productName: 'Polaroid Camera', productPrice: '79.99' },
  { id: 6, title: 'Studio Headphones - Sound Test & Comparison', description: 'Professional audio test comparing these headphones with competitors. Hear the difference in bass, mids, and highs.', thumbnail: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=600&h=340&fit=crop', duration: '9:45', badge: 'Popular', views: '234K', likes: '15K', date: '3 weeks ago', productId: 8, productImage: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=100&h=100&fit=crop', productName: 'Studio Headphones', productPrice: '239.99' }
])
</script>

<style scoped>
.video-categories {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.75rem;
  margin-bottom: 2rem;
}
.video-category {
  padding: 0.5rem 1.25rem;
  font-size: 0.9375rem;
  font-weight: 500;
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-full);
  cursor: pointer;
  transition: all 0.2s;
}
.video-category:hover,
.video-category.active {
  background: var(--primary);
  border-color: var(--primary);
  color: white;
}
.video-gallery {
  display: grid;
  grid-template-columns: repeat(1, 1fr);
  gap: 1.5rem;
}
@media (min-width: 640px) {
  .video-gallery {
    grid-template-columns: repeat(2, 1fr);
  }
}
@media (min-width: 1024px) {
  .video-gallery {
    grid-template-columns: repeat(3, 1fr);
  }
}
.video-card {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-xl);
  overflow: hidden;
  transition: all 0.3s;
}
.video-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-xl);
}
.video-thumbnail {
  position: relative;
  aspect-ratio: 16/9;
  background: #000;
  cursor: pointer;
  overflow: hidden;
}
.video-thumbnail img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s;
}
.video-card:hover .video-thumbnail img {
  transform: scale(1.05);
}
.video-play-btn {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 70px;
  height: 70px;
  background: rgba(255,255,255,0.95);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--primary);
  font-size: 1.5rem;
  box-shadow: 0 4px 20px rgba(0,0,0,0.3);
  transition: all 0.3s;
}
.video-card:hover .video-play-btn {
  transform: translate(-50%, -50%) scale(1.1);
  background: var(--primary);
  color: white;
}
.video-duration {
  position: absolute;
  bottom: 0.75rem;
  right: 0.75rem;
  padding: 0.25rem 0.5rem;
  background: rgba(0,0,0,0.8);
  color: white;
  font-size: 0.75rem;
  font-weight: 600;
  border-radius: var(--radius);
}
.video-badge {
  position: absolute;
  top: 0.75rem;
  left: 0.75rem;
  padding: 0.25rem 0.75rem;
  background: var(--secondary);
  color: white;
  font-size: 0.75rem;
  font-weight: 600;
  border-radius: var(--radius-full);
}
.video-info {
  padding: 1.25rem;
}
.video-title {
  font-size: 1.125rem;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 0.5rem;
  line-height: 1.4;
}
.video-description {
  font-size: 0.875rem;
  color: var(--text-secondary);
  margin-bottom: 1rem;
  line-height: 1.5;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.video-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 1rem;
  border-top: 1px solid var(--border-color);
}
.video-stats {
  display: flex;
  gap: 1rem;
}
.video-stat {
  display: flex;
  align-items: center;
  gap: 0.375rem;
  font-size: 0.8125rem;
  color: var(--text-secondary);
}
.video-stat i {
  font-size: 0.875rem;
}
.video-date {
  font-size: 0.8125rem;
  color: var(--text-tertiary);
}
.video-product-link {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem;
  margin: 0 1.25rem 1.25rem;
  background: var(--bg-secondary);
  border-radius: var(--radius-lg);
  transition: background 0.2s;
}
.video-product-link:hover {
  background: var(--bg-tertiary);
}
.video-product-img {
  width: 50px;
  height: 50px;
  border-radius: var(--radius);
  object-fit: cover;
}
.video-product-name {
  font-weight: 600;
  font-size: 0.875rem;
  color: var(--text-primary);
}
.video-product-price {
  font-size: 0.8125rem;
  color: var(--primary);
  font-weight: 600;
}

/* Video Modal */
.video-modal {
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: none;
  align-items: center;
  justify-content: center;
  padding: 1rem;
}
.video-modal.active {
  display: flex;
}
.video-modal-backdrop {
  position: absolute;
  inset: 0;
  background: rgba(0,0,0,0.9);
}
.video-modal-content {
  position: relative;
  width: 100%;
  max-width: 900px;
  background: #000;
  border-radius: var(--radius-xl);
  overflow: hidden;
}
.video-modal-close {
  position: absolute;
  top: 1rem;
  right: 1rem;
  z-index: 10;
  width: 40px;
  height: 40px;
  background: rgba(255,255,255,0.1);
  border: none;
  border-radius: 50%;
  color: white;
  font-size: 1.25rem;
  cursor: pointer;
  transition: background 0.2s;
}
.video-modal-close:hover {
  background: rgba(255,255,255,0.2);
}
.video-player {
  aspect-ratio: 16/9;
  background: #000;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
}
.featured-video {
  margin-bottom: 3rem;
}
.featured-video-wrapper {
  position: relative;
  aspect-ratio: 21/9;
  border-radius: var(--radius-xl);
  overflow: hidden;
  background: #000;
  cursor: pointer;
}
@media (max-width: 768px) {
  .featured-video-wrapper {
    aspect-ratio: 16/9;
  }
}
.featured-video-wrapper img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.featured-video-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to right, rgba(0,0,0,0.7) 0%, transparent 60%);
  display: flex;
  align-items: center;
  padding: 2rem;
}
.featured-video-content {
  max-width: 500px;
  color: white;
}
.featured-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  background: var(--secondary);
  border-radius: var(--radius-full);
  font-size: 0.8125rem;
  font-weight: 600;
  margin-bottom: 1rem;
}
.featured-title {
  font-size: 1.75rem;
  font-weight: 700;
  margin-bottom: 0.75rem;
}
@media (min-width: 768px) {
  .featured-title {
    font-size: 2.25rem;
  }
}
.featured-description {
  font-size: 1rem;
  opacity: 0.9;
  margin-bottom: 1.5rem;
  line-height: 1.6;
}
</style>
