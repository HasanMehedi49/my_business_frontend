<template>
  <NuxtLayout name="admin">
    <div class="flex items-center gap-2 mb-6">
      <NuxtLink to="/admin/products" class="btn btn-ghost btn-sm"><i class="fas fa-arrow-left"></i></NuxtLink>
      <span class="text-secondary">Back to Products</span>
    </div>

    <form @submit.prevent="updateProduct">
      <div class="grid lg:grid-cols-3 gap-6">
        <div class="lg:col-span-2 space-y-6">
          <div class="card">
            <div class="card-header"><h3 class="card-title">Basic Information</h3></div>
            <div class="card-body space-y-4">
              <div class="form-group">
                <label class="form-label">Product Name *</label>
                <input type="text" v-model="form.name" class="form-input">
              </div>
              <div class="form-group">
                <label class="form-label">Description *</label>
                <textarea v-model="form.description" class="form-input" rows="5"></textarea>
              </div>
              <div class="grid md:grid-cols-2 gap-4">
                <div class="form-group">
                  <label class="form-label">SKU</label>
                  <input type="text" v-model="form.sku" class="form-input">
                </div>
                <div class="form-group">
                  <label class="form-label">Category *</label>
                  <select v-model="form.category" class="form-input">
                    <option>Electronics</option>
                    <option>Fashion</option>
                    <option>Home & Living</option>
                    <option>Sports</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          <div class="card">
            <div class="card-header"><h3 class="card-title">Pricing</h3></div>
            <div class="card-body space-y-4">
              <div class="grid md:grid-cols-2 gap-4">
                <div class="form-group">
                  <label class="form-label">Price *</label>
                  <input type="number" v-model="form.price" class="form-input" step="0.01">
                </div>
                <div class="form-group">
                  <label class="form-label">Compare at Price</label>
                  <input type="number" v-model="form.comparePrice" class="form-input" step="0.01">
                </div>
              </div>
            </div>
          </div>

          <div class="card">
            <div class="card-header"><h3 class="card-title">Inventory</h3></div>
            <div class="card-body space-y-4">
              <div class="grid md:grid-cols-2 gap-4">
                <div class="form-group">
                  <label class="form-label">Stock Quantity *</label>
                  <input type="number" v-model="form.stock" class="form-input">
                </div>
                <div class="form-group">
                  <label class="form-label">Low Stock Alert</label>
                  <input type="number" v-model="form.lowStockAlert" class="form-input">
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="space-y-6">
          <div class="card">
            <div class="card-header"><h3 class="card-title">Product Image</h3></div>
            <div class="card-body">
              <img :src="form.image" alt="Product" class="current-image">
              <div class="upload-zone mt-4">
                <i class="fas fa-cloud-upload-alt text-2xl text-secondary mb-2"></i>
                <p class="text-sm">Replace image</p>
              </div>
            </div>
          </div>

          <div class="card">
            <div class="card-header"><h3 class="card-title">Status</h3></div>
            <div class="card-body space-y-4">
              <div class="form-group">
                <label class="form-label">Product Status</label>
                <select v-model="form.status" class="form-input">
                  <option>Active</option>
                  <option>Draft</option>
                  <option>Archived</option>
                </select>
              </div>
              <div class="form-group">
                <label class="flex items-center gap-2">
                  <input type="checkbox" v-model="form.featured">
                  <span>Featured product</span>
                </label>
              </div>
            </div>
          </div>

          <div class="card">
            <div class="card-body space-y-3">
              <button type="submit" class="btn btn-primary w-full"><i class="fas fa-save"></i> Update Product</button>
              <button type="button" class="btn btn-ghost w-full text-error"><i class="fas fa-trash"></i> Delete Product</button>
              <NuxtLink to="/admin/products" class="btn btn-secondary w-full">Cancel</NuxtLink>
            </div>
          </div>
        </div>
      </div>
    </form>
  </NuxtLayout>
</template>

<script setup>
definePageMeta({ layout: false })

const route = useRoute()
const id = route.params.id

const form = ref({
  name: 'Premium Smart Watch Pro Max',
  description: 'Experience the future on your wrist with our Premium Smart Watch Pro Max.',
  sku: 'SW-PRO-001',
  category: 'Electronics',
  price: 289.99,
  comparePrice: 349.99,
  stock: 68,
  lowStockAlert: 10,
  status: 'Active',
  featured: true,
  image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=300&fit=crop'
})

const updateProduct = () => {
  console.log('Updating product:', id, form.value)
}
</script>

<style scoped>
.current-image { width: 100%; height: 200px; object-fit: cover; border-radius: var(--radius-lg); }
.upload-zone { border: 2px dashed var(--border-color); border-radius: var(--radius); padding: 1.5rem; text-align: center; cursor: pointer; }
.upload-zone:hover { border-color: var(--primary); }
</style>
