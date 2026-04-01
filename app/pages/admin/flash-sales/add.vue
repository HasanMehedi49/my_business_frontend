<template>
  <NuxtLayout name="admin">
    <div class="flex items-center gap-2 text-sm mb-6">
      <NuxtLink to="/admin/flash-sales" class="text-secondary hover:text-primary">Flash Sales</NuxtLink>
      <i class="fas fa-chevron-right text-secondary" style="font-size: 0.75rem;"></i>
      <span>Create New</span>
    </div>

    <form @submit.prevent="saveFlashSale">
      <div class="grid lg:grid-cols-3 gap-6">
        <div class="lg:col-span-2">
          <div class="card mb-6">
            <div class="card-header"><h3 class="card-title">Flash Sale Details</h3></div>
            <div class="card-body space-y-4">
              <div class="form-group">
                <label class="form-label">Sale Name *</label>
                <input type="text" v-model="form.name" class="form-input" placeholder="e.g., Flash Sale - 50% Off">
              </div>
              <div class="form-group">
                <label class="form-label">Banner Text</label>
                <input type="text" v-model="form.bannerText" class="form-input" placeholder="e.g., Up to 50% Off on Selected Items!">
              </div>
              <div class="grid md:grid-cols-2 gap-4">
                <div class="form-group">
                  <label class="form-label">Discount Type *</label>
                  <select v-model="form.discountType" class="form-input">
                    <option>Percentage</option>
                    <option>Fixed Amount</option>
                  </select>
                </div>
                <div class="form-group">
                  <label class="form-label">Discount Value *</label>
                  <input type="number" v-model="form.discountValue" class="form-input" placeholder="50" min="0">
                </div>
              </div>
              <div class="grid md:grid-cols-2 gap-4">
                <div class="form-group">
                  <label class="form-label">Start Date & Time *</label>
                  <input type="datetime-local" v-model="form.startDate" class="form-input">
                </div>
                <div class="form-group">
                  <label class="form-label">End Date & Time *</label>
                  <input type="datetime-local" v-model="form.endDate" class="form-input">
                </div>
              </div>
              <div class="form-group">
                <label class="form-label">Description</label>
                <textarea v-model="form.description" class="form-input" rows="3" placeholder="Describe the flash sale..."></textarea>
              </div>
            </div>
          </div>

          <div class="card">
            <div class="card-header">
              <h3 class="card-title">Select Products</h3>
            </div>
            <div class="card-body">
              <div class="grid md:grid-cols-2 gap-4">
                <div v-for="product in products" :key="product.id" :class="['product-select-card', form.selectedProducts.includes(product.id) ? 'selected' : '']" @click="toggleProduct(product.id)">
                  <div class="flex items-center gap-3">
                    <input type="checkbox" :checked="form.selectedProducts.includes(product.id)">
                    <img :src="product.image" :alt="product.name" class="product-thumb">
                    <div class="flex-1">
                      <div class="font-semibold">{{ product.name }}</div>
                      <div class="text-sm text-secondary">{{ product.price }}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="lg:col-span-1">
          <div class="discount-preview mb-6">
            <div class="mb-2" style="opacity: 0.8;"><i class="fas fa-bolt"></i> Flash Sale</div>
            <div class="discount-value">{{ form.discountValue || '0' }}{{ form.discountType === 'Percentage' ? '%' : '$' }} OFF</div>
            <p style="margin-top: 0.5rem; opacity: 0.8;">Limited Time Only!</p>
          </div>

          <div class="card mb-6">
            <div class="card-header"><h3 class="card-title">Summary</h3></div>
            <div class="card-body">
              <div class="flex justify-between mb-3">
                <span class="text-secondary">Products Selected</span>
                <span class="font-semibold">{{ form.selectedProducts.length }}</span>
              </div>
              <div class="flex justify-between mb-3">
                <span class="text-secondary">Discount Type</span>
                <span class="font-semibold">{{ form.discountType }}</span>
              </div>
              <div class="flex justify-between">
                <span class="text-secondary">Discount Value</span>
                <span class="font-semibold text-error">{{ form.discountValue }}{{ form.discountType === 'Percentage' ? '%' : '$' }}</span>
              </div>
            </div>
          </div>

          <div class="card mb-6">
            <div class="card-header"><h3 class="card-title">Settings</h3></div>
            <div class="card-body space-y-4">
              <div class="form-group">
                <label class="form-label">Status</label>
                <select v-model="form.status" class="form-input">
                  <option>Schedule</option>
                  <option>Activate Now</option>
                  <option>Draft</option>
                </select>
              </div>
              <div class="form-group">
                <label class="flex items-center gap-2">
                  <input type="checkbox" v-model="form.showBanner">
                  <span>Show on Frontend Banner</span>
                </label>
              </div>
              <div class="form-group">
                <label class="flex items-center gap-2">
                  <input type="checkbox" v-model="form.showCountdown">
                  <span>Show Countdown Timer</span>
                </label>
              </div>
            </div>
          </div>

          <div class="flex flex-col gap-3">
            <button type="submit" class="btn btn-primary btn-lg w-full"><i class="fas fa-bolt"></i> Create Flash Sale</button>
            <NuxtLink to="/admin/flash-sales" class="btn btn-secondary w-full">Cancel</NuxtLink>
          </div>
        </div>
      </div>
    </form>
  </NuxtLayout>
</template>

<script setup>
definePageMeta({ layout: false })

const products = ref([
  { id: 1, name: 'Premium Smart Watch', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=120&h=120&fit=crop', price: '$289.99' },
  { id: 2, name: 'Air Max Running Shoes', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=120&h=120&fit=crop', price: '$179.99' },
  { id: 3, name: 'Luxury Perfume Set', image: 'https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=120&h=120&fit=crop', price: '$129.99' },
  { id: 4, name: 'Wireless Headphones', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=120&h=120&fit=crop', price: '$349.99' }
])

const form = ref({
  name: '',
  bannerText: '',
  discountType: 'Percentage',
  discountValue: 50,
  startDate: '',
  endDate: '',
  description: '',
  selectedProducts: [1, 2],
  status: 'Schedule',
  showBanner: true,
  showCountdown: true
})

const toggleProduct = (id) => {
  const index = form.value.selectedProducts.indexOf(id)
  if (index > -1) {
    form.value.selectedProducts.splice(index, 1)
  } else {
    form.value.selectedProducts.push(id)
  }
}

const saveFlashSale = () => {
  console.log('Saving flash sale:', form.value)
}
</script>

<style scoped>
.product-select-card { border: 2px solid var(--border-color); border-radius: var(--radius); padding: 1rem; cursor: pointer; transition: all 0.2s; }
.product-select-card:hover { border-color: var(--primary); }
.product-select-card.selected { border-color: var(--primary); background: var(--primary-light); }
.product-thumb { width: 60px; height: 60px; border-radius: var(--radius); object-fit: cover; }
.discount-preview { background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%); padding: 1.5rem; border-radius: var(--radius-lg); color: white; text-align: center; }
.discount-value { font-size: 2.5rem; font-weight: 800; color: #ffd32a; }
</style>
