<template>
  <NuxtLayout name="admin">
    <div class="flex items-center gap-2 mb-6">
      <NuxtLink to="/admin/products" class="btn btn-ghost btn-sm"><i class="fas fa-arrow-left"></i></NuxtLink>
      <span class="text-secondary">Back to Products</span>
    </div>

    <form @submit.prevent="saveProduct">
      <div class="grid lg:grid-cols-3 gap-6">
        <div class="lg:col-span-2 space-y-6">
          <div class="card">
            <div class="card-header"><h3 class="card-title">Basic Information</h3></div>
            <div class="card-body space-y-4">
              <div class="form-group">
                <label class="form-label">Product Name *</label>
                <input type="text" v-model="form.name" class="form-input" placeholder="e.g., Premium Smart Watch">
              </div>
              <div class="form-group">
                <label class="form-label">Description *</label>
                <textarea v-model="form.description" class="form-input" rows="5" placeholder="Describe the product..."></textarea>
              </div>
              <div class="grid md:grid-cols-2 gap-4">
                <div class="form-group">
                  <label class="form-label">SKU</label>
                  <input type="text" v-model="form.sku" class="form-input" placeholder="e.g., PRD-001">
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
            <div class="card-header"><h3 class="card-title">Media</h3></div>
            <div class="card-body">
              <div class="upload-zone">
                <i class="fas fa-cloud-upload-alt text-4xl text-secondary mb-3"></i>
                <p class="font-semibold mb-1">Click to upload or drag and drop</p>
                <p class="text-sm text-secondary">PNG, JPG or WebP (Max 5MB)</p>
              </div>
            </div>
          </div>

          <div class="card">
            <div class="card-header"><h3 class="card-title">Pricing</h3></div>
            <div class="card-body space-y-4">
              <div class="grid md:grid-cols-2 gap-4">
                <div class="form-group">
                  <label class="form-label">Price *</label>
                  <input type="number" v-model="form.price" class="form-input" placeholder="0.00" step="0.01">
                </div>
                <div class="form-group">
                  <label class="form-label">Compare at Price</label>
                  <input type="number" v-model="form.comparePrice" class="form-input" placeholder="0.00" step="0.01">
                </div>
              </div>
              <div class="grid md:grid-cols-2 gap-4">
                <div class="form-group">
                  <label class="form-label">Cost per Item</label>
                  <input type="number" v-model="form.cost" class="form-input" placeholder="0.00" step="0.01">
                </div>
                <div class="form-group">
                  <label class="form-label">Profit</label>
                  <input type="text" class="form-input" :value="profit" readonly>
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
                  <input type="number" v-model="form.stock" class="form-input" placeholder="0">
                </div>
                <div class="form-group">
                  <label class="form-label">Low Stock Alert</label>
                  <input type="number" v-model="form.lowStockAlert" class="form-input" placeholder="10">
                </div>
              </div>
              <div class="form-group">
                <label class="flex items-center gap-2">
                  <input type="checkbox" v-model="form.trackInventory">
                  <span>Track inventory</span>
                </label>
              </div>
            </div>
          </div>
        </div>

        <div class="space-y-6">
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
            <div class="card-header"><h3 class="card-title">Organization</h3></div>
            <div class="card-body space-y-4">
              <div class="form-group">
                <label class="form-label">Brand</label>
                <input type="text" v-model="form.brand" class="form-input" placeholder="e.g., Apple">
              </div>
              <div class="form-group">
                <label class="form-label">Tags</label>
                <input type="text" v-model="form.tags" class="form-input" placeholder="e.g., new, sale, trending">
              </div>
            </div>
          </div>

          <div class="card">
            <div class="card-body space-y-3">
              <button type="submit" class="btn btn-primary w-full"><i class="fas fa-save"></i> Save Product</button>
              <button type="button" class="btn btn-secondary w-full">Save as Draft</button>
              <NuxtLink to="/admin/products" class="btn btn-ghost w-full">Cancel</NuxtLink>
            </div>
          </div>
        </div>
      </div>
    </form>
  </NuxtLayout>
</template>

<script setup>
definePageMeta({ layout: false })

const form = ref({
  name: '',
  description: '',
  sku: '',
  category: 'Electronics',
  price: '',
  comparePrice: '',
  cost: '',
  stock: '',
  lowStockAlert: 10,
  trackInventory: true,
  status: 'Active',
  featured: false,
  brand: '',
  tags: ''
})

const profit = computed(() => {
  if (form.value.price && form.value.cost) {
    return '$' + (parseFloat(form.value.price) - parseFloat(form.value.cost)).toFixed(2)
  }
  return '$0.00'
})

const saveProduct = () => {
  console.log('Saving product:', form.value)
}
</script>

<style scoped>
.upload-zone { border: 2px dashed var(--border-color); border-radius: var(--radius-lg); padding: 3rem; text-align: center; cursor: pointer; transition: all 0.3s; }
.upload-zone:hover { border-color: var(--primary); background: var(--bg-secondary); }
</style>
