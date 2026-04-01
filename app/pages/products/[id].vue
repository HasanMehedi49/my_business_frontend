<template>
  <NuxtLayout name="frontend">
    <section class="section">
      <div class="container">
        <!-- Product Detail -->
        <div class="product-detail">
          <!-- Gallery -->
          <div class="product-gallery">
            <div class="product-main-image-wrapper">
              <div
                class="product-main-image"
                @mouseenter="showZoom = true"
                @mouseleave="showZoom = false"
                @mousemove="handleZoom"
                ref="imageContainer"
              >
                <img :src="mainImage" alt="Smart Watch" ref="mainImageEl">
                <div class="zoom-lens" v-show="showZoom && !isMobile" :style="lensStyle"></div>
              </div>
              <!-- Zoom Preview -->
              <div class="zoom-preview" v-show="showZoom && !isMobile" :style="[zoomStyle, zoomPreviewSize]"></div>
            </div>
            <div class="product-thumbnails">
              <div v-for="(thumb, index) in thumbnails" :key="index" class="product-thumbnail" :class="{ active: activeThumb === index }" @mouseenter="setMainImage(index)">
                <img :src="thumb" :alt="`Thumbnail ${index + 1}`">
              </div>
            </div>
          </div>

          <!-- Product Info -->
          <div class="product-info">
            <nav class="product-breadcrumb">
              <NuxtLink to="/">Home</NuxtLink>
              <i class="fas fa-chevron-right" style="font-size: 10px;"></i>
              <NuxtLink to="/products">Electronics</NuxtLink>
              <i class="fas fa-chevron-right" style="font-size: 10px;"></i>
              <span>Smart Watches</span>
            </nav>

            <h1 class="product-title">Premium Smart Watch Pro Max</h1>

            <div class="product-meta">
              <div class="product-rating-inline">
                <div class="rating-stars">
                  <i class="fas fa-star"></i>
                  <i class="fas fa-star"></i>
                  <i class="fas fa-star"></i>
                  <i class="fas fa-star"></i>
                  <i class="fas fa-star-half-alt"></i>
                </div>
                <span style="color: var(--text-secondary);">4.8</span>
                <a href="#reviews" class="product-reviews-link">(256 reviews)</a>
              </div>
              <span class="product-stock">
                <i class="fas fa-check-circle"></i> In Stock (24 left)
              </span>
            </div>

            <div class="product-price-block">
              <span class="product-price-current">${{ totalPrice }}</span>
              <span class="product-price-old" v-if="quantity === 1">${{ originalPrice.toFixed(2) }}</span>
              <span class="product-discount">-30%</span>
              <span v-if="quantity > 1" class="unit-price">(${{ basePrice.toFixed(2) }} × {{ quantity }})</span>
            </div>

            <p class="text-secondary mb-6">
              Experience the future on your wrist with our Premium Smart Watch Pro Max. Featuring advanced health monitoring, seamless connectivity, and a stunning always-on display.
            </p>

            <!-- Color Options -->
            <div class="product-options">
              <div class="option-group">
                <label class="option-label">Color: <span class="font-semibold">{{ selectedColor }}</span></label>
                <div class="color-options">
                  <button v-for="color in colors" :key="color.name" class="color-option" :class="{ active: selectedColor === color.name }" :style="{ backgroundColor: color.hex }" :title="color.name" @click="selectedColor = color.name"></button>
                </div>
              </div>

              <!-- Size Options -->
              <div class="option-group">
                <label class="option-label">Size</label>
                <div class="option-values">
                  <button v-for="size in sizes" :key="size" class="option-btn" :class="{ active: selectedSize === size }" @click="selectedSize = size">{{ size }}</button>
                </div>
              </div>

              <!-- Band Type -->
              <div class="option-group">
                <label class="option-label">Band Type</label>
                <div class="option-values">
                  <button v-for="band in bands" :key="band.name" class="option-btn" :class="{ active: selectedBand === band.name, disabled: band.disabled }" @click="!band.disabled && (selectedBand = band.name)">{{ band.label }}</button>
                </div>
              </div>
            </div>

            <!-- Quantity & Actions -->
            <div class="flex items-center gap-4 mb-6">
              <div class="quantity-selector">
                <button class="quantity-btn" @click="quantity > 1 && quantity--">-</button>
                <input type="number" class="quantity-input" v-model="quantity" min="1" max="24">
                <button class="quantity-btn" @click="quantity < 24 && quantity++">+</button>
              </div>
              <span class="text-sm text-secondary">Only 24 items left</span>
            </div>

            <div class="product-actions">
              <button class="btn btn-primary btn-lg add-to-cart-btn">
                <i class="fas fa-shopping-bag"></i> Add to Cart
              </button>
              <button class="btn btn-secondary btn-lg wishlist-btn btn-icon">
                <i class="fas fa-heart"></i>
              </button>
            </div>

            <!-- Features -->
            <div class="product-features">
              <div class="product-feature">
                <div class="feature-icon"><i class="fas fa-truck"></i></div>
                <div class="feature-text">
                  <strong>Free Delivery</strong>
                  Enter your postal code for availability
                </div>
              </div>
              <div class="product-feature">
                <div class="feature-icon"><i class="fas fa-undo"></i></div>
                <div class="feature-text">
                  <strong>30-Day Returns</strong>
                  Free returns within 30 days
                </div>
              </div>
              <div class="product-feature">
                <div class="feature-icon"><i class="fas fa-shield-alt"></i></div>
                <div class="feature-text">
                  <strong>2-Year Warranty</strong>
                  Full coverage warranty included
                </div>
              </div>
              <div class="product-feature">
                <div class="feature-icon"><i class="fas fa-headset"></i></div>
                <div class="feature-text">
                  <strong>24/7 Support</strong>
                  Dedicated customer support
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Product Tabs -->
        <div class="mt-8">
          <div class="flex gap-4 mb-6 overflow-x-auto" style="border-bottom: 1px solid var(--border-color);">
            <button v-for="tab in tabs" :key="tab.id" class="nav-link" :class="{ active: activeTab === tab.id }" :style="activeTab === tab.id ? 'padding: 1rem 0; border-bottom: 2px solid var(--primary); margin-bottom: -1px;' : 'padding: 1rem 0;'" @click="activeTab = tab.id">{{ tab.label }}</button>
          </div>

          <!-- Description Panel -->
          <div v-show="activeTab === 'description'" class="animate-fade-in">
            <div class="grid md:grid-cols-2 gap-8">
              <div>
                <h3 class="text-xl font-semibold mb-4">About this product</h3>
                <p class="text-secondary mb-4">
                  The Premium Smart Watch Pro Max represents the pinnacle of wearable technology. With its advanced health monitoring capabilities, you can track your heart rate, blood oxygen levels, sleep patterns, and much more.
                </p>
                <p class="text-secondary mb-4">
                  The stunning always-on OLED display provides crystal-clear visibility in any lighting condition, while the durable titanium case ensures your watch can keep up with your active lifestyle.
                </p>
                <ul class="text-secondary" style="list-style: disc; padding-left: 1.5rem;">
                  <li class="mb-2">Advanced health monitoring with ECG and SpO2</li>
                  <li class="mb-2">Always-on Retina OLED display</li>
                  <li class="mb-2">Water resistant up to 50 meters</li>
                  <li class="mb-2">GPS + Cellular connectivity</li>
                  <li class="mb-2">Up to 36-hour battery life</li>
                </ul>
              </div>
              <div>
                <img src="https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=600&h=400&fit=crop" alt="Product feature" class="rounded-lg">
              </div>
            </div>
          </div>

          <!-- Specifications Panel -->
          <div v-show="activeTab === 'specifications'">
            <div class="bg-secondary rounded-lg p-6">
              <table class="w-full">
                <tbody>
                  <tr v-for="spec in specifications" :key="spec.label" style="border-bottom: 1px solid var(--border-color);">
                    <td class="py-3 font-semibold" style="width: 200px;">{{ spec.label }}</td>
                    <td class="py-3 text-secondary">{{ spec.value }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <!-- Reviews Panel -->
          <div v-show="activeTab === 'reviews'" id="reviews">
            <div class="reviews-summary">
              <div class="reviews-score">
                <div class="reviews-score-number">4.8</div>
                <div class="reviews-score-stars">
                  <i class="fas fa-star"></i>
                  <i class="fas fa-star"></i>
                  <i class="fas fa-star"></i>
                  <i class="fas fa-star"></i>
                  <i class="fas fa-star-half-alt"></i>
                </div>
                <div class="reviews-score-count">Based on 256 reviews</div>
              </div>
              <div class="reviews-bars">
                <div class="review-bar">
                  <span class="review-bar-label">5 star</span>
                  <div class="review-bar-track"><div class="review-bar-fill" style="width: 78%;"></div></div>
                  <span class="review-bar-count">200</span>
                </div>
                <div class="review-bar">
                  <span class="review-bar-label">4 star</span>
                  <div class="review-bar-track"><div class="review-bar-fill" style="width: 15%;"></div></div>
                  <span class="review-bar-count">38</span>
                </div>
                <div class="review-bar">
                  <span class="review-bar-label">3 star</span>
                  <div class="review-bar-track"><div class="review-bar-fill" style="width: 5%;"></div></div>
                  <span class="review-bar-count">12</span>
                </div>
                <div class="review-bar">
                  <span class="review-bar-label">2 star</span>
                  <div class="review-bar-track"><div class="review-bar-fill" style="width: 1%;"></div></div>
                  <span class="review-bar-count">4</span>
                </div>
                <div class="review-bar">
                  <span class="review-bar-label">1 star</span>
                  <div class="review-bar-track"><div class="review-bar-fill" style="width: 1%;"></div></div>
                  <span class="review-bar-count">2</span>
                </div>
              </div>
            </div>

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
                <img v-for="(img, index) in review.images" :key="index" :src="img" alt="Review image" class="review-image">
              </div>
              <div class="review-helpful">
                <span class="review-helpful-text">Was this review helpful?</span>
                <button class="review-helpful-btn"><i class="fas fa-thumbs-up"></i> Yes ({{ review.helpful }})</button>
                <button class="review-helpful-btn"><i class="fas fa-thumbs-down"></i> No ({{ review.notHelpful }})</button>
              </div>
            </div>

            <div class="text-center mt-6">
              <button class="btn btn-secondary">Load More Reviews</button>
            </div>
          </div>

          <!-- Videos Panel -->
          <div v-show="activeTab === 'videos'">
            <div class="video-grid">
              <div v-for="video in productVideos" :key="video.id" class="video-thumb">
                <img :src="video.thumbnail" alt="Video">
                <div class="video-thumb-overlay"></div>
                <div class="video-thumb-stats"><i class="fas fa-play"></i> {{ video.views }}</div>
                <div class="video-thumb-play"><i class="fas fa-play"></i></div>
              </div>
            </div>
          </div>
        </div>

        <!-- Related Products -->
        <section class="mt-8">
          <h2 class="section-title mb-6">You May Also Like</h2>
          <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div v-for="product in relatedProducts" :key="product.id" class="card product-card">
              <div class="card-image">
                <img :src="product.image" :alt="product.name">
              </div>
              <div class="card-body">
                <h3 class="card-title">{{ product.name }}</h3>
                <div class="card-price"><span class="price-current">${{ product.price }}</span></div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </section>
  </NuxtLayout>
</template>

<script setup>
definePageMeta({
  layout: false
})

const route = useRoute()
const productId = route.params.id

const thumbnails = ref([
  'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200&h=200&fit=crop',
  'https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=200&h=200&fit=crop',
  'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=200&h=200&fit=crop',
  'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=200&h=200&fit=crop'
])
const activeThumb = ref(0)
const mainImage = ref('https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&h=800&fit=crop')

const setMainImage = (index) => {
  activeThumb.value = index
  mainImage.value = thumbnails.value[index].replace('200&h=200', '800&h=800')
}

// Zoom functionality
const imageContainer = ref(null)
const mainImageEl = ref(null)
const showZoom = ref(false)
const isMobile = ref(false)
const lensSize = 150
const zoomLevel = 2.5

const lensStyle = ref({
  width: `${lensSize}px`,
  height: `${lensSize}px`,
  left: '0px',
  top: '0px'
})

const zoomStyle = ref({
  backgroundImage: `url(${mainImage.value})`,
  backgroundPosition: '0% 0%',
  backgroundSize: '200%'
})

const zoomPreviewSize = ref({
  width: '500px',
  height: '500px'
})

// Watch for main image changes
watch(mainImage, (newImg) => {
  zoomStyle.value.backgroundImage = `url(${newImg})`
})

const updateZoomPreviewSize = () => {
  if (imageContainer.value) {
    const rect = imageContainer.value.getBoundingClientRect()
    zoomPreviewSize.value = {
      width: `${rect.width}px`,
      height: `${rect.height}px`
    }
  }
}

const handleZoom = (e) => {
  if (!imageContainer.value || isMobile.value) return

  const rect = imageContainer.value.getBoundingClientRect()
  const x = e.clientX - rect.left
  const y = e.clientY - rect.top

  // Update zoom preview size to match main image
  zoomPreviewSize.value = {
    width: `${rect.width}px`,
    height: `${rect.height}px`
  }

  // Calculate lens position (centered on cursor)
  let lensX = x - lensSize / 2
  let lensY = y - lensSize / 2

  // Keep lens within bounds
  lensX = Math.max(0, Math.min(lensX, rect.width - lensSize))
  lensY = Math.max(0, Math.min(lensY, rect.height - lensSize))

  lensStyle.value = {
    width: `${lensSize}px`,
    height: `${lensSize}px`,
    left: `${lensX}px`,
    top: `${lensY}px`
  }

  // Calculate zoom background position
  const percentX = (x / rect.width) * 100
  const percentY = (y / rect.height) * 100

  zoomStyle.value = {
    backgroundImage: `url(${mainImage.value})`,
    backgroundPosition: `${percentX}% ${percentY}%`,
    backgroundSize: `${rect.width * zoomLevel}px ${rect.height * zoomLevel}px`
  }
}

onMounted(() => {
  isMobile.value = window.innerWidth < 1024

  // Set initial zoom preview size after image loads
  nextTick(() => {
    updateZoomPreviewSize()
  })

  window.addEventListener('resize', () => {
    isMobile.value = window.innerWidth < 1024
    updateZoomPreviewSize()
  })
})

const colors = ref([
  { name: 'Space Gray', hex: '#374151' },
  { name: 'Silver', hex: '#C0C0C0' },
  { name: 'Midnight Blue', hex: '#1E3A5F' },
  { name: 'Gold', hex: '#E8D5B7' }
])
const selectedColor = ref('Space Gray')

const sizes = ref(['40mm', '44mm', '48mm'])
const selectedSize = ref('44mm')

const bands = ref([
  { name: 'sport', label: 'Sport Band', disabled: false },
  { name: 'leather', label: 'Leather', disabled: false },
  { name: 'steel', label: 'Steel', disabled: false },
  { name: 'titanium', label: 'Titanium (+$100)', disabled: true }
])
const selectedBand = ref('sport')

const quantity = ref(1)

// Price calculation
const basePrice = ref(199.99)
const originalPrice = ref(289.99)

const totalPrice = computed(() => {
  return (basePrice.value * quantity.value).toFixed(2)
})

const tabs = ref([
  { id: 'description', label: 'Description' },
  { id: 'specifications', label: 'Specifications' },
  { id: 'reviews', label: 'Reviews (256)' },
  { id: 'videos', label: 'Videos' }
])
const activeTab = ref('description')

const specifications = ref([
  { label: 'Display', value: 'Always-On Retina OLED, 1000 nits' },
  { label: 'Processor', value: 'S9 SiP with 64-bit dual-core processor' },
  { label: 'Storage', value: '64GB' },
  { label: 'Battery', value: 'Up to 36 hours (normal use)' },
  { label: 'Water Resistance', value: '50 meters (WR50)' },
  { label: 'Connectivity', value: 'GPS, LTE, Wi-Fi, Bluetooth 5.3' },
  { label: 'Sensors', value: 'Heart rate, ECG, SpO2, Temperature, Accelerometer, Gyroscope' }
])

const reviews = ref([
  { id: 1, name: 'John Smith', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop', date: '2 days ago', rating: 5, content: 'Absolutely love this smart watch! The health tracking features are incredibly accurate, and the battery life is amazing. I can go almost two days without charging with normal use. The display is bright and clear even in direct sunlight.', images: ['https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=150&h=150&fit=crop', 'https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=150&h=150&fit=crop'], helpful: 24, notHelpful: 2 },
  { id: 2, name: 'Sarah Johnson', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop', date: '1 week ago', rating: 4, content: 'Great smartwatch overall. The fitness tracking is spot on and I love the sleep analysis feature. Only giving 4 stars because I wish the band was more comfortable for all-day wear. Otherwise, highly recommended!', images: [], helpful: 18, notHelpful: 1 }
])

const productVideos = ref([
  { id: 1, thumbnail: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=500&fit=crop', views: '125K' },
  { id: 2, thumbnail: 'https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=300&h=500&fit=crop', views: '89K' },
  { id: 3, thumbnail: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=300&h=500&fit=crop', views: '56K' },
  { id: 4, thumbnail: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=300&h=500&fit=crop', views: '234K' }
])

const relatedProducts = ref([
  { id: 1, name: 'Wireless Headphones', price: '149.99', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop' },
  { id: 2, name: 'Pro Earbuds', price: '199.99', image: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400&h=400&fit=crop' },
  { id: 3, name: 'Premium Phone Case', price: '29.99', image: 'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=400&h=400&fit=crop' },
  { id: 4, name: 'Wireless Charger', price: '49.99', image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&h=400&fit=crop' }
])
</script>

<style scoped>
.product-main-image-wrapper {
  position: relative;
  display: flex;
  gap: 1rem;
}

.product-main-image {
  position: relative;
  cursor: crosshair;
  overflow: hidden;
  border-radius: var(--radius-lg);
  background: var(--bg-secondary);
}

.product-main-image img {
  width: 100%;
  height: auto;
  display: block;
}

.zoom-lens {
  position: absolute;
  border: 3px solid var(--primary);
  background: rgba(99, 102, 241, 0.1);
  border-radius: 4px;
  pointer-events: none;
  z-index: 10;
}

.zoom-preview {
  position: absolute;
  left: calc(100% + 20px);
  top: 0;
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  background-color: var(--bg-card);
  background-repeat: no-repeat;
  box-shadow: var(--shadow-xl);
  z-index: 100;
  pointer-events: none;
}

@media (max-width: 1024px) {
  .zoom-preview,
  .zoom-lens {
    display: none !important;
  }
}

.unit-price {
  font-size: 0.9rem;
  color: var(--text-secondary);
  margin-left: 0.5rem;
}
</style>
