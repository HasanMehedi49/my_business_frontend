<template>
  <NuxtLayout name="admin">
    <div class="flex items-center gap-2 mb-6">
      <NuxtLink to="/admin/categories" class="btn btn-ghost btn-sm"><i class="fas fa-arrow-left"></i></NuxtLink>
      <span class="text-secondary">Back to Categories</span>
    </div>

    <form class="grid lg:grid-cols-3 gap-6" @submit.prevent="updateCategory">
      <div class="lg:col-span-2 space-y-6">
        <div class="card">
          <div class="card-header"><h3 class="card-title">Basic Information</h3></div>
          <div class="card-body space-y-4">
            <div class="form-group">
              <label class="form-label">Category Name *</label>
              <input type="text" v-model="form.name" class="form-input">
            </div>
            <div class="form-group">
              <label class="form-label">Slug</label>
              <input type="text" v-model="form.slug" class="form-input">
              <span class="text-xs text-secondary">URL-friendly version of the name</span>
            </div>
            <div class="form-group">
              <label class="form-label">Description</label>
              <textarea v-model="form.description" class="form-input" rows="3"></textarea>
            </div>
            <div class="form-group">
              <label class="form-label">Parent Category</label>
              <select v-model="form.parent" class="form-input">
                <option value="">None (Top Level)</option>
                <option>Fashion</option>
                <option>Electronics</option>
                <option>Home & Living</option>
                <option>Sports</option>
              </select>
            </div>
          </div>
        </div>

        <div class="card">
          <div class="card-header"><h3 class="card-title">Icon & Color</h3></div>
          <div class="card-body space-y-4">
            <div class="form-group">
              <label class="form-label">Select Icon</label>
              <div class="icon-picker">
                <div v-for="icon in icons" :key="icon" :class="['icon-option', form.icon === icon ? 'selected' : '']" @click="form.icon = icon">
                  <i :class="icon"></i>
                </div>
              </div>
            </div>
            <div class="form-group">
              <label class="form-label">Background Color</label>
              <div class="color-picker">
                <div v-for="(color, index) in colors" :key="index" :class="['color-option', form.color === color ? 'selected' : '']" :style="{ background: color }" @click="form.color = color"></div>
              </div>
            </div>
          </div>
        </div>

        <div class="card">
          <div class="card-header"><h3 class="card-title">SEO Settings</h3></div>
          <div class="card-body space-y-4">
            <div class="form-group">
              <label class="form-label">Meta Title</label>
              <input type="text" v-model="form.metaTitle" class="form-input">
            </div>
            <div class="form-group">
              <label class="form-label">Meta Description</label>
              <textarea v-model="form.metaDescription" class="form-input" rows="2"></textarea>
            </div>
          </div>
        </div>
      </div>

      <div class="space-y-6">
        <div class="card">
          <div class="card-header"><h3 class="card-title">Preview</h3></div>
          <div class="card-body">
            <div class="preview-card">
              <div class="preview-icon" :style="{ background: form.color }"><i :class="form.icon"></i></div>
              <h4 class="font-semibold mb-1">{{ form.name || 'Category Name' }}</h4>
              <p class="text-sm text-secondary">2,540 products</p>
            </div>
          </div>
        </div>

        <div class="card">
          <div class="card-header"><h3 class="card-title">Status</h3></div>
          <div class="card-body space-y-4">
            <div class="form-group">
              <label class="form-label">Visibility</label>
              <select v-model="form.status" class="form-input">
                <option>Active</option>
                <option>Inactive</option>
              </select>
            </div>
            <div class="form-group">
              <label class="flex items-center gap-2">
                <input type="checkbox" v-model="form.showInNav">
                <span>Show in navigation</span>
              </label>
            </div>
            <div class="form-group">
              <label class="flex items-center gap-2">
                <input type="checkbox" v-model="form.showOnHomepage">
                <span>Show on homepage</span>
              </label>
            </div>
          </div>
        </div>

        <div class="card">
          <div class="card-body space-y-3">
            <button type="submit" class="btn btn-primary w-full"><i class="fas fa-save"></i> Update Category</button>
            <button type="button" class="btn btn-ghost w-full text-error"><i class="fas fa-trash"></i> Delete Category</button>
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

const icons = ref([
  'fas fa-tshirt', 'fas fa-mobile-alt', 'fas fa-couch', 'fas fa-gem', 'fas fa-futbol', 'fas fa-heart',
  'fas fa-laptop', 'fas fa-headphones', 'fas fa-camera', 'fas fa-shoe-prints', 'fas fa-book', 'fas fa-gift'
])

const colors = ref([
  'linear-gradient(135deg, #667eea, #764ba2)',
  'linear-gradient(135deg, #f093fb, #f5576c)',
  'linear-gradient(135deg, #10B981, #059669)',
  'linear-gradient(135deg, #F59E0B, #D97706)',
  'linear-gradient(135deg, #8B5CF6, #7C3AED)',
  'linear-gradient(135deg, #EF4444, #DC2626)',
  'linear-gradient(135deg, #06B6D4, #0891B2)',
  'linear-gradient(135deg, #EC4899, #DB2777)'
])

const form = ref({
  name: 'Fashion',
  slug: 'fashion',
  description: 'Explore our wide range of clothing and accessories for men, women, and kids.',
  parent: '',
  icon: 'fas fa-tshirt',
  color: 'linear-gradient(135deg, #667eea, #764ba2)',
  metaTitle: 'Fashion - Shop Clothing & Accessories | ShopVibe',
  metaDescription: 'Discover the latest fashion trends. Shop clothing, shoes, and accessories.',
  status: 'Active',
  showInNav: true,
  showOnHomepage: true
})

const updateCategory = () => {
  console.log('Updating category:', id, form.value)
}
</script>

<style scoped>
.icon-picker { display: grid; grid-template-columns: repeat(6, 1fr); gap: 0.5rem; padding: 1rem; background: var(--bg-secondary); border-radius: var(--radius); max-height: 200px; overflow-y: auto; }
.icon-option { width: 40px; height: 40px; border: 2px solid var(--border-color); border-radius: var(--radius); display: flex; align-items: center; justify-content: center; cursor: pointer; transition: all 0.2s; }
.icon-option:hover, .icon-option.selected { border-color: var(--primary); background: var(--primary); color: white; }
.color-picker { display: flex; gap: 0.5rem; flex-wrap: wrap; }
.color-option { width: 40px; height: 40px; border-radius: var(--radius); cursor: pointer; border: 3px solid transparent; transition: all 0.2s; }
.color-option:hover, .color-option.selected { border-color: var(--text-primary); transform: scale(1.1); }
.preview-card { padding: 2rem; background: var(--bg-secondary); border-radius: var(--radius-lg); text-align: center; }
.preview-icon { width: 80px; height: 80px; border-radius: var(--radius-lg); display: flex; align-items: center; justify-content: center; font-size: 2rem; color: white; margin: 0 auto 1rem; }
</style>
