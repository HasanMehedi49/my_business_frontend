<template>
  <NuxtLayout name="frontend">
    <section class="section">
      <div class="container">
        <!-- Page Header -->
        <div class="mb-6">
          <nav class="product-breadcrumb mb-4">
            <NuxtLink to="/">Home</NuxtLink>
            <i class="fas fa-chevron-right" style="font-size: 10px;"></i>
            <span>All Products</span>
          </nav>
          <h1 class="text-3xl font-bold">Shop All Products</h1>
        </div>

        <div class="shop-layout">
          <!-- Filter Sidebar -->
          <aside class="filter-sidebar">
            <div class="filter-section">
              <h3 class="filter-title">Categories <i class="fas fa-chevron-down"></i></h3>
              <div class="filter-options">
                <label class="filter-option" :class="{ active: selectedCategories.includes('Electronics') }" @click="toggleCategory('Electronics')">
                  <span class="filter-checkbox"><i class="fas fa-check" style="font-size: 10px;"></i></span>
                  <span>Electronics</span>
                  <span class="text-tertiary ml-auto">(245)</span>
                </label>
                <label class="filter-option" :class="{ active: selectedCategories.includes('Fashion') }" @click="toggleCategory('Fashion')">
                  <span class="filter-checkbox"></span>
                  <span>Fashion</span>
                  <span class="text-tertiary ml-auto">(189)</span>
                </label>
                <label class="filter-option" :class="{ active: selectedCategories.includes('Sports') }" @click="toggleCategory('Sports')">
                  <span class="filter-checkbox"></span>
                  <span>Sports</span>
                  <span class="text-tertiary ml-auto">(124)</span>
                </label>
                <label class="filter-option" :class="{ active: selectedCategories.includes('Home') }" @click="toggleCategory('Home')">
                  <span class="filter-checkbox"></span>
                  <span>Home & Living</span>
                  <span class="text-tertiary ml-auto">(98)</span>
                </label>
                <label class="filter-option" :class="{ active: selectedCategories.includes('Beauty') }" @click="toggleCategory('Beauty')">
                  <span class="filter-checkbox"></span>
                  <span>Beauty</span>
                  <span class="text-tertiary ml-auto">(156)</span>
                </label>
              </div>
            </div>

            <div class="filter-section">
              <h3 class="filter-title">Price Range</h3>
              <div class="price-range mb-4">
                <input type="number" class="price-input" placeholder="Min" v-model="priceMin">
                <span>-</span>
                <input type="number" class="price-input" placeholder="Max" v-model="priceMax">
              </div>
              <input type="range" class="w-full" min="0" max="500" v-model="priceMax">
            </div>

            <div class="filter-section">
              <h3 class="filter-title">Brands</h3>
              <div class="filter-options">
                <label class="filter-option" @click="toggleBrand('Apple')">
                  <span class="filter-checkbox"></span>
                  <span>Apple</span>
                </label>
                <label class="filter-option" @click="toggleBrand('Samsung')">
                  <span class="filter-checkbox"></span>
                  <span>Samsung</span>
                </label>
                <label class="filter-option" @click="toggleBrand('Sony')">
                  <span class="filter-checkbox"></span>
                  <span>Sony</span>
                </label>
                <label class="filter-option" @click="toggleBrand('Nike')">
                  <span class="filter-checkbox"></span>
                  <span>Nike</span>
                </label>
                <label class="filter-option" @click="toggleBrand('Adidas')">
                  <span class="filter-checkbox"></span>
                  <span>Adidas</span>
                </label>
              </div>
            </div>

            <div class="filter-section">
              <h3 class="filter-title">Rating</h3>
              <div class="filter-options">
                <label class="filter-option">
                  <span class="filter-checkbox"></span>
                  <span class="rating-stars text-sm">
                    <i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i>
                  </span>
                  <span class="text-secondary">(4.5+)</span>
                </label>
                <label class="filter-option">
                  <span class="filter-checkbox"></span>
                  <span class="rating-stars text-sm">
                    <i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="far fa-star"></i>
                  </span>
                  <span class="text-secondary">(4.0+)</span>
                </label>
                <label class="filter-option">
                  <span class="filter-checkbox"></span>
                  <span class="rating-stars text-sm">
                    <i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="far fa-star"></i><i class="far fa-star"></i>
                  </span>
                  <span class="text-secondary">(3.0+)</span>
                </label>
              </div>
            </div>

            <button class="btn btn-primary w-full">Apply Filters</button>
          </aside>

          <!-- Products Grid -->
          <div class="shop-content">
            <div class="shop-header">
              <div class="flex items-center gap-4">
                <button class="btn btn-secondary mobile-filter-btn" @click="mobileFilterOpen = true">
                  <i class="fas fa-filter"></i> Filters
                </button>
                <span class="shop-count">Showing 1-12 of 245 products</span>
              </div>
              <div class="shop-sort">
                <select class="sort-select" v-model="sortBy">
                  <option>Sort by: Featured</option>
                  <option>Price: Low to High</option>
                  <option>Price: High to Low</option>
                  <option>Newest First</option>
                  <option>Best Selling</option>
                  <option>Top Rated</option>
                </select>
                <div class="view-toggle">
                  <button class="view-btn" :class="{ active: viewMode === 'grid' }" @click="viewMode = 'grid'"><i class="fas fa-th"></i></button>
                  <button class="view-btn" :class="{ active: viewMode === 'list' }" @click="viewMode = 'list'"><i class="fas fa-list"></i></button>
                </div>
              </div>
            </div>

            <div class="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              <!-- Product Cards -->
              <NuxtLink v-for="product in products" :key="product.id" :to="`/products/${product.id}`" class="card product-card">
                <div class="card-image">
                  <img :src="product.image" :alt="product.name">
                  <span v-if="product.badge" class="card-badge">{{ product.badge }}</span>
                  <div class="card-actions">
                    <button class="card-action-btn" @click.prevent="toggleWishlist(product.id)"><i class="fas fa-heart"></i></button>
                    <button class="card-action-btn"><i class="fas fa-eye"></i></button>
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
                      <i v-for="star in 5" :key="star" :class="star <= Math.floor(product.rating) ? 'fas fa-star' : (star - 0.5 <= product.rating ? 'fas fa-star-half-alt' : 'far fa-star')"></i>
                    </div>
                    <span class="rating-count">({{ product.reviews }})</span>
                  </div>
                </div>
              </NuxtLink>
            </div>

            <!-- Pagination -->
            <div class="pagination">
              <button class="page-btn"><i class="fas fa-chevron-left"></i></button>
              <button class="page-btn active">1</button>
              <button class="page-btn">2</button>
              <button class="page-btn">3</button>
              <button class="page-btn">...</button>
              <button class="page-btn">12</button>
              <button class="page-btn"><i class="fas fa-chevron-right"></i></button>
            </div>
          </div>
        </div>
      </div>
    </section>
  </NuxtLayout>
</template>

<script setup>
definePageMeta({
  layout: false
})

const selectedCategories = ref(['Electronics'])
const priceMin = ref(0)
const priceMax = ref(500)
const sortBy = ref('Sort by: Featured')
const viewMode = ref('grid')
const mobileFilterOpen = ref(false)

const toggleCategory = (category) => {
  const index = selectedCategories.value.indexOf(category)
  if (index > -1) {
    selectedCategories.value.splice(index, 1)
  } else {
    selectedCategories.value.push(category)
  }
}

const toggleBrand = (brand) => {
  // Brand filter logic
}

const toggleWishlist = (productId) => {
  // Wishlist logic
}

const products = ref([
  { id: 1, name: 'Premium Smart Watch', category: 'Electronics', price: '199.99', oldPrice: '289.99', badge: '-30%', rating: 4.5, reviews: 256, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop' },
  { id: 2, name: 'Air Max Running', category: 'Sports', price: '149.99', badge: 'New', rating: 5, reviews: 432, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop' },
  { id: 3, name: 'Wireless Headphones', category: 'Electronics', price: '299.99', rating: 4.5, reviews: 189, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop' },
  { id: 4, name: 'Luxury Perfume', category: 'Beauty', price: '89.99', badge: 'Hot', rating: 4, reviews: 128, image: 'https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=400&h=400&fit=crop' },
  { id: 5, name: 'Classic White Sneakers', category: 'Fashion', price: '119.99', oldPrice: '139.99', badge: '-15%', rating: 4.5, reviews: 89, image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400&h=400&fit=crop' },
  { id: 6, name: 'Polaroid Camera', category: 'Electronics', price: '79.99', rating: 4, reviews: 67, image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400&h=400&fit=crop' },
  { id: 7, name: 'Running Shoes Pro', category: 'Sports', price: '189.99', badge: 'New', rating: 5, reviews: 312, image: 'https://images.unsplash.com/photo-1560393464-5c69a73c5770?w=400&h=400&fit=crop' },
  { id: 8, name: 'Studio Headphones', category: 'Electronics', price: '239.99', oldPrice: '299.99', badge: '-20%', rating: 4.5, reviews: 156, image: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400&h=400&fit=crop' },
])
</script>

<style scoped>
.shop-layout {
  display: grid;
  gap: 2rem;
}
@media (min-width: 1024px) {
  .shop-layout {
    grid-template-columns: 280px 1fr;
  }
}
.filter-sidebar {
  background-color: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  padding: 1.5rem;
  height: fit-content;
  position: sticky;
  top: 100px;
}
.filter-section {
  margin-bottom: 1.5rem;
  padding-bottom: 1.5rem;
  border-bottom: 1px solid var(--border-color);
}
.filter-section:last-child {
  margin-bottom: 0;
  padding-bottom: 0;
  border-bottom: none;
}
.filter-title {
  font-size: 0.9375rem;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.filter-options {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}
.filter-option {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  cursor: pointer;
}
.filter-checkbox {
  width: 18px;
  height: 18px;
  border: 2px solid var(--border-color);
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
}
.filter-option.active .filter-checkbox {
  background-color: var(--primary);
  border-color: var(--primary);
  color: white;
}
.price-range {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}
.price-input {
  flex: 1;
  padding: 0.5rem;
  border: 1px solid var(--border-color);
  border-radius: var(--radius);
  background-color: var(--bg-secondary);
  color: var(--text-primary);
}
.shop-header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 1.5rem;
}
.shop-count {
  color: var(--text-secondary);
}
.shop-sort {
  display: flex;
  align-items: center;
  gap: 1rem;
}
.sort-select {
  padding: 0.5rem 1rem;
  border: 1px solid var(--border-color);
  border-radius: var(--radius);
  background-color: var(--bg-card);
  color: var(--text-primary);
  cursor: pointer;
}
.view-toggle {
  display: flex;
  border: 1px solid var(--border-color);
  border-radius: var(--radius);
  overflow: hidden;
}
.view-btn {
  padding: 0.5rem 0.75rem;
  background-color: var(--bg-card);
  color: var(--text-secondary);
  transition: all 0.2s;
}
.view-btn.active {
  background-color: var(--primary);
  color: white;
}
.mobile-filter-btn {
  display: flex;
}
@media (min-width: 1024px) {
  .mobile-filter-btn {
    display: none;
  }
}
@media (max-width: 1023px) {
  .filter-sidebar {
    display: none;
  }
}
.pagination {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  margin-top: 2rem;
}
.page-btn {
  min-width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid var(--border-color);
  border-radius: var(--radius);
  color: var(--text-primary);
  background-color: var(--bg-card);
  transition: all 0.2s;
}
.page-btn:hover {
  border-color: var(--primary);
  color: var(--primary);
}
.page-btn.active {
  background-color: var(--primary);
  border-color: var(--primary);
  color: white;
}
</style>
