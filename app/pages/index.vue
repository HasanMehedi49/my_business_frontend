<template>
  <div>
    <!-- Hero Product Slider Section -->
    <section class="hero-slider-section">
      <div class="hero-slider">
        <div class="slider-wrapper">
          <!-- Slide 1 -->
          <div class="slide" :class="{ active: currentSlide === 0 }" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);">
            <div class="container">
              <div class="slide-content">
                <div class="slide-text">
                  <span class="slide-badge"><i class="fas fa-fire"></i> Hot Deal</span>
                  <h2 class="slide-title">Premium Smart Watch</h2>
                  <p class="slide-description">Experience the future on your wrist. Health tracking, notifications, and style combined.</p>
                  <div class="slide-price">
                    <span class="current-price">$199.99</span>
                    <span class="original-price">$289.99</span>
                    <span class="discount-badge">30% OFF</span>
                  </div>
                  <div class="slide-features">
                    <span><i class="fas fa-check"></i> Free Shipping</span>
                    <span><i class="fas fa-check"></i> 2 Year Warranty</span>
                  </div>
                  <NuxtLink to="/products/1" class="btn btn-light btn-lg">
                    <i class="fas fa-shopping-cart"></i> Shop Now
                  </NuxtLink>
                </div>
                <div class="slide-image">
                  <img src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop" alt="Smart Watch">
                </div>
              </div>
            </div>
          </div>
          <!-- Slide 2 -->
          <div class="slide" :class="{ active: currentSlide === 1 }" style="background: linear-gradient(135deg, #11998e 0%, #38ef7d 100%);">
            <div class="container">
              <div class="slide-content">
                <div class="slide-text">
                  <span class="slide-badge"><i class="fas fa-bolt"></i> New Arrival</span>
                  <h2 class="slide-title">Air Max Running Shoes</h2>
                  <p class="slide-description">Lightweight, breathable, and built for performance. Your perfect running partner.</p>
                  <div class="slide-price">
                    <span class="current-price">$149.99</span>
                    <span class="original-price">$179.99</span>
                    <span class="discount-badge">17% OFF</span>
                  </div>
                  <div class="slide-features">
                    <span><i class="fas fa-check"></i> Easy Returns</span>
                    <span><i class="fas fa-check"></i> All Sizes Available</span>
                  </div>
                  <NuxtLink to="/products/2" class="btn btn-light btn-lg">
                    <i class="fas fa-shopping-cart"></i> Shop Now
                  </NuxtLink>
                </div>
                <div class="slide-image">
                  <img src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop" alt="Running Shoes">
                </div>
              </div>
            </div>
          </div>
          <!-- Slide 3 -->
          <div class="slide" :class="{ active: currentSlide === 2 }" style="background: linear-gradient(135deg, #ee0979 0%, #ff6a00 100%);">
            <div class="container">
              <div class="slide-content">
                <div class="slide-text">
                  <span class="slide-badge"><i class="fas fa-percentage"></i> Limited Offer</span>
                  <h2 class="slide-title">Luxury Perfume Collection</h2>
                  <p class="slide-description">Discover enchanting fragrances that leave a lasting impression.</p>
                  <div class="slide-price">
                    <span class="current-price">$89.99</span>
                    <span class="original-price">$129.99</span>
                    <span class="discount-badge">31% OFF</span>
                  </div>
                  <div class="slide-features">
                    <span><i class="fas fa-check"></i> Gift Wrapping</span>
                    <span><i class="fas fa-check"></i> Authentic Products</span>
                  </div>
                  <NuxtLink to="/products/3" class="btn btn-light btn-lg">
                    <i class="fas fa-shopping-cart"></i> Shop Now
                  </NuxtLink>
                </div>
                <div class="slide-image">
                  <img src="https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=500&h=500&fit=crop" alt="Perfume">
                </div>
              </div>
            </div>
          </div>
        </div>
        <!-- Slider Controls -->
        <button class="slider-btn slider-prev" @click="prevSlide">
          <i class="fas fa-chevron-left"></i>
        </button>
        <button class="slider-btn slider-next" @click="nextSlide">
          <i class="fas fa-chevron-right"></i>
        </button>
        <!-- Slider Dots -->
        <div class="slider-dots">
          <button v-for="i in 3" :key="i" class="slider-dot" :class="{ active: currentSlide === i - 1 }" @click="currentSlide = i - 1"></button>
        </div>
      </div>
    </section>

    <!-- Flash Sale Banner -->
    <section class="flash-sale-banner">
      <div class="container">
        <div class="flash-sale-content">
          <div class="flash-sale-text">
            <span class="flash-icon"><i class="fas fa-bolt"></i></span>
            <span class="flash-label">Flash Sale</span>
            <span class="flash-title">Up to 50% Off on Selected Items!</span>
          </div>
          <div class="flash-timer">
            <div class="timer-block"><span class="timer-value">{{ hours }}</span><span class="timer-label">Hours</span></div>
            <div class="timer-sep">:</div>
            <div class="timer-block"><span class="timer-value">{{ minutes }}</span><span class="timer-label">Mins</span></div>
            <div class="timer-sep">:</div>
            <div class="timer-block"><span class="timer-value">{{ seconds }}</span><span class="timer-label">Secs</span></div>
          </div>
          <NuxtLink to="/products" class="btn btn-warning btn-sm">Shop Now <i class="fas fa-arrow-right"></i></NuxtLink>
        </div>
      </div>
    </section>

    <!-- Categories Section -->
    <section class="section">
      <div class="container">
        <div class="section-header">
          <div>
            <h2 class="section-title">Shop by Category</h2>
            <p class="section-subtitle">Browse through our popular categories</p>
          </div>
          <NuxtLink to="/products" class="btn btn-secondary">View All</NuxtLink>
        </div>
        <div class="categories-grid">
          <div class="category-card" v-for="cat in categories" :key="cat.name">
            <div class="category-icon" :style="{ background: cat.color }">
              <i :class="cat.icon"></i>
            </div>
            <div class="category-name">{{ cat.name }}</div>
            <div class="category-count">{{ cat.count }} items</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Trending Products -->
    <section class="section bg-secondary">
      <div class="container">
        <div class="section-header">
          <div>
            <h2 class="section-title">Trending Products</h2>
            <p class="section-subtitle">Most popular items this week</p>
          </div>
          <NuxtLink to="/products" class="btn btn-secondary">View All</NuxtLink>
        </div>
        <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          <NuxtLink v-for="product in trendingProducts" :key="product.id" :to="`/products/${product.id}`" class="card product-card">
            <div class="card-image">
              <img :src="product.image" :alt="product.name">
              <span v-if="product.badge" class="card-badge">{{ product.badge }}</span>
              <div class="card-actions">
                <button class="card-action-btn" @click.prevent><i class="fas fa-heart"></i></button>
                <button class="card-action-btn" @click.prevent><i class="fas fa-eye"></i></button>
              </div>
            </div>
            <div class="card-body">
              <h3 class="card-title">{{ product.name }}</h3>
              <p class="card-subtitle">{{ product.category }}</p>
              <div class="card-price">
                <span class="price-current">${{ product.price }}</span>
                <span v-if="product.oldPrice" class="price-old">${{ product.oldPrice }}</span>
              </div>
              <div class="product-rating">
                <div class="rating-stars">
                  <i v-for="i in 5" :key="i" :class="i <= product.rating ? 'fas fa-star' : 'far fa-star'"></i>
                </div>
                <span class="rating-count">({{ product.reviews }})</span>
              </div>
            </div>
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- Video Views Preview -->
    <section class="section video-views-section">
      <div class="container">
        <div class="section-header">
          <div>
            <h2 class="section-title"><i class="fas fa-play-circle text-accent"></i> Trending Videos</h2>
            <p class="section-subtitle">Watch product reviews and unboxings</p>
          </div>
          <NuxtLink to="/videos" class="btn btn-primary">
            <i class="fas fa-play"></i> View All Videos
          </NuxtLink>
        </div>
        <div class="video-grid">
          <div v-for="video in videos" :key="video.id" class="video-thumb">
            <img :src="video.thumbnail" :alt="video.title">
            <div class="video-thumb-overlay"></div>
            <div class="video-thumb-stats">
              <i class="fas fa-play"></i>
              <span>{{ video.views }}</span>
            </div>
            <div class="video-thumb-play">
              <i class="fas fa-play"></i>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Features -->
    <section class="section">
      <div class="container">
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div v-for="feature in features" :key="feature.title" class="flex flex-col items-center text-center p-4">
            <div :style="{ background: feature.color }" style="width: 60px; height: 60px; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; font-size: 1.5rem; margin-bottom: 1rem;">
              <i :class="feature.icon"></i>
            </div>
            <h3 class="font-semibold mb-1">{{ feature.title }}</h3>
            <p class="text-sm text-secondary">{{ feature.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Newsletter -->
    <section class="section bg-secondary">
      <div class="container">
        <div class="text-center" style="max-width: 600px; margin: 0 auto;">
          <h2 class="section-title mb-2">Subscribe to Our Newsletter</h2>
          <p class="text-secondary mb-6">Get the latest updates on new products and upcoming sales</p>
          <form class="flex gap-3" style="max-width: 500px; margin: 0 auto;" @submit.prevent>
            <input type="email" class="form-input" placeholder="Enter your email" style="flex: 1;">
            <button type="submit" class="btn btn-primary">Subscribe</button>
          </form>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
definePageMeta({
  layout: 'frontend',
})

const currentSlide = ref(0)
const hours = ref('08')
const minutes = ref('45')
const seconds = ref('30')

let slideInterval
let timerInterval
onMounted(() => {
  slideInterval = setInterval(() => {
    currentSlide.value = (currentSlide.value + 1) % 3
  }, 5000)

  let totalSeconds = 8 * 3600 + 45 * 60 + 30
  timerInterval = setInterval(() => {
    if (totalSeconds > 0) totalSeconds--
    else totalSeconds = 24 * 3600
    hours.value = String(Math.floor(totalSeconds / 3600)).padStart(2, '0')
    minutes.value = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, '0')
    seconds.value = String(totalSeconds % 60).padStart(2, '0')
  }, 1000)
})

onUnmounted(() => {
  clearInterval(slideInterval)
  clearInterval(timerInterval)
})

const nextSlide = () => { currentSlide.value = (currentSlide.value + 1) % 3 }
const prevSlide = () => { currentSlide.value = (currentSlide.value - 1 + 3) % 3 }

const categories = [
  { name: 'Fashion', icon: 'fas fa-tshirt', count: '2,540', color: 'var(--gradient-primary)' },
  { name: 'Electronics', icon: 'fas fa-mobile-alt', count: '1,890', color: 'var(--gradient-secondary)' },
  { name: 'Home', icon: 'fas fa-couch', count: '980', color: 'linear-gradient(135deg, #10B981, #059669)' },
  { name: 'Jewelry', icon: 'fas fa-gem', count: '650', color: 'linear-gradient(135deg, #F59E0B, #D97706)' },
  { name: 'Sports', icon: 'fas fa-futbol', count: '1,200', color: 'linear-gradient(135deg, #8B5CF6, #7C3AED)' },
  { name: 'Beauty', icon: 'fas fa-heart', count: '890', color: 'linear-gradient(135deg, #EF4444, #DC2626)' },
]

const trendingProducts = [
  { id: 1, name: 'Premium Smart Watch', category: 'Electronics', price: '199.99', oldPrice: '289.99', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop', badge: '-30%', rating: 5, reviews: 256 },
  { id: 2, name: 'Air Max Running Shoes', category: 'Sports', price: '149.99', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop', badge: 'New', rating: 5, reviews: 432 },
  { id: 3, name: 'Luxury Perfume Set', category: 'Beauty', price: '89.99', image: 'https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=400&h=400&fit=crop', rating: 4, reviews: 128 },
  { id: 4, name: 'Classic White Sneakers', category: 'Fashion', price: '119.99', oldPrice: '139.99', image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400&h=400&fit=crop', badge: '-15%', rating: 4, reviews: 89 },
]

const videos = [
  { id: 1, thumbnail: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=500&fit=crop', title: 'Headphones Review', views: '125K' },
  { id: 2, thumbnail: 'https://images.unsplash.com/photo-1560393464-5c69a73c5770?w=300&h=500&fit=crop', title: 'Shoes Unboxing', views: '89K' },
  { id: 3, thumbnail: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=300&h=500&fit=crop', title: 'Sneakers Guide', views: '234K' },
  { id: 4, thumbnail: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=300&h=500&fit=crop', title: 'Camera Test', views: '56K' },
]

const features = [
  { icon: 'fas fa-truck', title: 'Free Shipping', description: 'On orders over $50', color: 'var(--gradient-primary)' },
  { icon: 'fas fa-undo', title: 'Easy Returns', description: '30-day return policy', color: 'var(--gradient-secondary)' },
  { icon: 'fas fa-shield-alt', title: 'Secure Payment', description: '100% secure checkout', color: 'linear-gradient(135deg, #10B981, #059669)' },
  { icon: 'fas fa-headset', title: '24/7 Support', description: 'Dedicated support team', color: 'linear-gradient(135deg, #F59E0B, #D97706)' },
]
</script>

<style scoped>
.hero-slider-section { position: relative; overflow: hidden; }
.hero-slider { position: relative; width: 100%; height: 500px; overflow: hidden; }
.slider-wrapper { position: relative; width: 100%; height: 100%; }
.slide { width: 100%; height: 500px; display: flex; align-items: center; opacity: 0; position: absolute; top: 0; left: 0; transition: opacity 0.5s ease; pointer-events: none; }
.slide.active { opacity: 1; pointer-events: auto; z-index: 1; }
.slide-content { display: flex; align-items: center; justify-content: space-between; gap: 2rem; width: 100%; height: 100%; padding: 2rem 0; }
.slide-text { flex: 1; color: white; max-width: 550px; }
.slide-badge { display: inline-flex; align-items: center; gap: 0.5rem; background: rgba(255,255,255,0.2); backdrop-filter: blur(10px); padding: 0.5rem 1rem; border-radius: 50px; font-size: 0.875rem; font-weight: 600; margin-bottom: 1rem; }
.slide-title { font-size: clamp(1.75rem, 5vw, 3rem); font-weight: 800; margin-bottom: 1rem; line-height: 1.2; }
.slide-description { font-size: 1rem; opacity: 0.9; margin-bottom: 1.5rem; line-height: 1.6; }
.slide-price { display: flex; align-items: center; gap: 1rem; margin-bottom: 1rem; flex-wrap: wrap; }
.slide-price .current-price { font-size: 2rem; font-weight: 800; }
.slide-price .original-price { font-size: 1.25rem; text-decoration: line-through; opacity: 0.7; }
.slide-price .discount-badge { background: #ff4757; padding: 0.25rem 0.75rem; border-radius: 4px; font-size: 0.875rem; font-weight: 700; }
.slide-features { display: flex; gap: 1.5rem; margin-bottom: 1.5rem; flex-wrap: wrap; }
.slide-features span { display: flex; align-items: center; gap: 0.5rem; font-size: 0.9rem; }
.slide-image { flex: 1; display: flex; justify-content: center; align-items: center; min-height: 300px; }
.slide-image img { max-width: 350px; width: 100%; height: auto; border-radius: 20px; box-shadow: 0 25px 50px rgba(0,0,0,0.3); transform: rotate(-5deg); }
.slider-btn { position: absolute; top: 50%; transform: translateY(-50%); background: rgba(255,255,255,0.9); border: none; width: 50px; height: 50px; border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: 1.25rem; color: #333; z-index: 10; box-shadow: 0 4px 15px rgba(0,0,0,0.2); }
.slider-btn:hover { background: white; transform: translateY(-50%) scale(1.1); }
.slider-prev { left: 20px; }
.slider-next { right: 20px; }
.slider-dots { position: absolute; bottom: 20px; left: 50%; transform: translateX(-50%); display: flex; gap: 10px; z-index: 10; }
.slider-dot { width: 12px; height: 12px; border-radius: 50%; background: rgba(255,255,255,0.5); border: none; cursor: pointer; }
.slider-dot.active { background: white; transform: scale(1.2); }
.btn-light { background: white; color: #333; border: none; font-weight: 600; }
.flash-sale-banner { background: linear-gradient(90deg, #1a1a2e 0%, #16213e 100%); padding: 1rem 0; }
.flash-sale-content { display: flex; align-items: center; justify-content: center; gap: 2rem; flex-wrap: wrap; }
.flash-sale-text { display: flex; align-items: center; gap: 1rem; color: white; }
.flash-icon { background: #ffd32a; color: #1a1a2e; width: 35px; height: 35px; border-radius: 50%; display: flex; align-items: center; justify-content: center; animation: pulse 1s infinite; }
@keyframes pulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.1); } }
.flash-label { background: #ff4757; padding: 0.25rem 0.75rem; border-radius: 4px; font-weight: 700; font-size: 0.875rem; }
.flash-title { font-weight: 600; }
.flash-timer { display: flex; align-items: center; gap: 0.5rem; }
.timer-block { display: flex; flex-direction: column; align-items: center; background: rgba(255,255,255,0.1); padding: 0.5rem 0.75rem; border-radius: 8px; min-width: 55px; }
.timer-value { font-size: 1.25rem; font-weight: 800; color: #ffd32a; }
.timer-label { font-size: 0.65rem; color: rgba(255,255,255,0.7); text-transform: uppercase; }
.timer-sep { color: #ffd32a; font-size: 1.5rem; font-weight: bold; }
.btn-warning { background: #ffd32a; color: #1a1a2e; border: none; font-weight: 600; }
@media (max-width: 992px) {
  .hero-slider { height: 650px; }
  .slide { height: 650px; }
  .slide-content { flex-direction: column; text-align: center; padding: 2rem 1rem; }
  .slide-text { max-width: 100%; }
  .slide-price, .slide-features { justify-content: center; }
  .slide-image { order: -1; min-height: 200px; }
  .slide-image img { max-width: 200px; transform: rotate(0); margin-bottom: 1rem; }
  .flash-sale-content { flex-direction: column; text-align: center; gap: 1rem; }
}
@media (max-width: 576px) {
  .hero-slider { height: 600px; }
  .slide { height: 600px; }
  .slide-title { font-size: 1.5rem; }
  .slide-price .current-price { font-size: 1.5rem; }
  .slide-image img { max-width: 180px; }
}
</style>
