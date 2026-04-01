<template>
  <NuxtLayout name="frontend">
    <section class="section">
      <div class="container">
        <h1 class="text-3xl font-bold mb-6">Shopping Cart</h1>

        <div class="cart-page">
          <!-- Cart Items -->
          <div class="cart-items">
            <!-- Item 1 -->
            <div v-for="item in cartItems" :key="item.id" class="cart-item">
              <div class="cart-item-image">
                <img :src="item.image" :alt="item.name">
              </div>
              <div class="cart-item-content">
                <NuxtLink :to="`/products/${item.id}`" class="cart-item-title">{{ item.name }}</NuxtLink>
                <p class="cart-item-variant">{{ item.variant }}</p>
                <div class="flex items-center gap-4 mt-2">
                  <div class="quantity-selector" style="transform: scale(0.85); transform-origin: left;">
                    <button class="quantity-btn" @click="decrementQty(item)">-</button>
                    <input type="number" class="quantity-input" v-model="item.quantity" min="1">
                    <button class="quantity-btn" @click="incrementQty(item)">+</button>
                  </div>
                  <button class="text-sm text-secondary hover:text-error" @click="removeItem(item.id)">
                    <i class="fas fa-trash-alt"></i> Remove
                  </button>
                </div>
                <span class="cart-item-price mt-2">${{ (item.price * item.quantity).toFixed(2) }}</span>
              </div>
            </div>

            <!-- Continue Shopping -->
            <div class="flex items-center justify-between mt-4">
              <NuxtLink to="/products" class="btn btn-secondary">
                <i class="fas fa-arrow-left"></i> Continue Shopping
              </NuxtLink>
              <button class="btn btn-ghost text-error" @click="clearCart">
                <i class="fas fa-trash-alt"></i> Clear Cart
              </button>
            </div>
          </div>

          <!-- Cart Summary -->
          <div class="cart-summary">
            <h2 class="cart-summary-title">Order Summary</h2>

            <div class="cart-summary-row">
              <span>Subtotal ({{ totalItems }} items)</span>
              <span>${{ subtotal.toFixed(2) }}</span>
            </div>
            <div class="cart-summary-row">
              <span>Shipping</span>
              <span class="text-accent">Free</span>
            </div>
            <div class="cart-summary-row">
              <span>Tax (10%)</span>
              <span>${{ tax.toFixed(2) }}</span>
            </div>

            <div class="cart-promo">
              <label class="form-label">Promo Code</label>
              <div class="cart-promo-input">
                <input type="text" class="form-input" placeholder="Enter code" v-model="promoCode">
                <button class="btn btn-secondary" @click="applyPromo">Apply</button>
              </div>
            </div>

            <div class="cart-summary-total">
              <span>Total</span>
              <span>${{ total.toFixed(2) }}</span>
            </div>

            <button class="btn btn-primary btn-lg cart-checkout-btn">
              <i class="fas fa-lock"></i> Proceed to Checkout
            </button>

            <div class="mt-4 text-center">
              <p class="text-sm text-secondary mb-2">We accept</p>
              <div class="flex justify-center gap-2">
                <div class="payment-icon" style="background: #1A1F71; width: 40px; height: 25px; border-radius: 4px;"></div>
                <div class="payment-icon" style="background: #FF5F00; width: 40px; height: 25px; border-radius: 4px;"></div>
                <div class="payment-icon" style="background: #003087; width: 40px; height: 25px; border-radius: 4px;"></div>
                <div class="payment-icon" style="background: #000; width: 40px; height: 25px; border-radius: 4px;"></div>
              </div>
            </div>

            <div class="mt-4 p-4 rounded-lg" style="background: rgba(16, 185, 129, 0.1);">
              <div class="flex items-center gap-2 text-accent mb-1">
                <i class="fas fa-shield-alt"></i>
                <span class="font-semibold">Secure Checkout</span>
              </div>
              <p class="text-sm text-secondary">Your payment information is encrypted and secure.</p>
            </div>
          </div>
        </div>

        <!-- You May Also Like -->
        <section class="mt-8">
          <h2 class="section-title mb-6">You May Also Like</h2>
          <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div v-for="product in suggestedProducts" :key="product.id" class="card product-card">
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

const cartItems = ref([
  { id: 1, name: 'Premium Smart Watch Pro Max', variant: 'Color: Space Gray | Size: 44mm', price: 199.99, quantity: 1, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200&h=200&fit=crop' },
  { id: 2, name: 'Air Max Running Shoes', variant: 'Color: Red | Size: US 10', price: 149.99, quantity: 2, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200&h=200&fit=crop' },
  { id: 3, name: 'Wireless Headphones Pro', variant: 'Color: Black', price: 299.99, quantity: 1, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200&h=200&fit=crop' }
])

const promoCode = ref('')

const totalItems = computed(() => cartItems.value.reduce((sum, item) => sum + item.quantity, 0))
const subtotal = computed(() => cartItems.value.reduce((sum, item) => sum + (item.price * item.quantity), 0))
const tax = computed(() => subtotal.value * 0.1)
const total = computed(() => subtotal.value + tax.value)

const incrementQty = (item) => {
  item.quantity++
}

const decrementQty = (item) => {
  if (item.quantity > 1) item.quantity--
}

const removeItem = (id) => {
  cartItems.value = cartItems.value.filter(item => item.id !== id)
}

const clearCart = () => {
  cartItems.value = []
}

const applyPromo = () => {
  // Promo code logic
}

const suggestedProducts = ref([
  { id: 1, name: 'Luxury Perfume', price: '89.99', image: 'https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=400&h=400&fit=crop' },
  { id: 2, name: 'Classic Sneakers', price: '119.99', image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400&h=400&fit=crop' },
  { id: 3, name: 'Polaroid Camera', price: '79.99', image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400&h=400&fit=crop' },
  { id: 4, name: 'Studio Headphones', price: '239.99', image: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400&h=400&fit=crop' }
])
</script>
