<template>
  <NuxtLayout name="admin">
    <div class="flex items-center gap-2 text-sm mb-6">
      <NuxtLink to="/admin/features" class="text-secondary hover:text-primary">Features</NuxtLink>
      <i class="fas fa-chevron-right text-secondary" style="font-size: 0.75rem;"></i>
      <span>Edit</span>
    </div>

    <form @submit.prevent="updateFeature">
      <div class="grid lg:grid-cols-3 gap-6">
        <div class="lg:col-span-2">
          <div class="card mb-6">
            <div class="card-header"><h3 class="card-title">Feature Details</h3></div>
            <div class="card-body space-y-4">
              <div class="form-group">
                <label class="form-label">Title *</label>
                <input type="text" v-model="form.title" class="form-input">
              </div>
              <div class="form-group">
                <label class="form-label">Description *</label>
                <input type="text" v-model="form.description" class="form-input">
              </div>
              <div class="grid md:grid-cols-2 gap-4">
                <div class="form-group">
                  <label class="form-label">Display Order</label>
                  <input type="number" v-model="form.order" class="form-input" min="1">
                </div>
                <div class="form-group">
                  <label class="form-label">Status</label>
                  <select v-model="form.status" class="form-input">
                    <option>Active</option>
                    <option>Inactive</option>
                  </select>
                </div>
              </div>
              <div class="form-group">
                <label class="form-label">Link URL (Optional)</label>
                <input type="url" v-model="form.link" class="form-input">
              </div>
            </div>
          </div>

          <div class="card mb-6">
            <div class="card-header"><h3 class="card-title">Select Icon</h3></div>
            <div class="card-body">
              <div class="icon-picker">
                <div v-for="icon in icons" :key="icon" :class="['icon-option', form.icon === icon ? 'selected' : '']" @click="form.icon = icon">
                  <i :class="icon"></i>
                </div>
              </div>
            </div>
          </div>

          <div class="card">
            <div class="card-header"><h3 class="card-title">Icon Background Color</h3></div>
            <div class="card-body">
              <div class="color-picker-grid">
                <div v-for="(color, index) in colors" :key="index" :class="['color-option', form.color === color ? 'selected' : '']" :style="{ background: color }" @click="form.color = color"></div>
              </div>
            </div>
          </div>
        </div>

        <div class="lg:col-span-1">
          <div class="card mb-6">
            <div class="card-header"><h3 class="card-title">Preview</h3></div>
            <div class="card-body">
              <div class="preview-card">
                <div class="preview-icon" :style="{ background: form.color }">
                  <i :class="form.icon"></i>
                </div>
                <h4 class="font-semibold mb-1">{{ form.title || 'Feature Title' }}</h4>
                <p class="text-sm text-secondary">{{ form.description || 'Feature description' }}</p>
              </div>
            </div>
          </div>

          <div class="card mb-6">
            <div class="card-header"><h3 class="card-title">Publishing</h3></div>
            <div class="card-body space-y-4">
              <div class="form-group">
                <label class="flex items-center gap-2">
                  <input type="checkbox" v-model="form.showOnHomepage">
                  <span>Show on homepage</span>
                </label>
              </div>
              <div class="form-group">
                <label class="flex items-center gap-2">
                  <input type="checkbox" v-model="form.showInFooter">
                  <span>Show in footer</span>
                </label>
              </div>
            </div>
          </div>

          <div class="flex flex-col gap-3">
            <button type="submit" class="btn btn-primary btn-lg w-full"><i class="fas fa-save"></i> Update Feature</button>
            <button type="button" class="btn btn-ghost w-full text-error"><i class="fas fa-trash"></i> Delete Feature</button>
            <NuxtLink to="/admin/features" class="btn btn-secondary w-full">Cancel</NuxtLink>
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
  'fas fa-truck', 'fas fa-shipping-fast', 'fas fa-undo', 'fas fa-exchange-alt', 'fas fa-shield-alt', 'fas fa-lock',
  'fas fa-headset', 'fas fa-phone', 'fas fa-heart', 'fas fa-gift', 'fas fa-medal', 'fas fa-award',
  'fas fa-gem', 'fas fa-star', 'fas fa-thumbs-up', 'fas fa-check-circle', 'fas fa-clock', 'fas fa-bolt'
])

const colors = ref([
  'linear-gradient(135deg, #667eea, #764ba2)',
  'linear-gradient(135deg, #f093fb, #f5576c)',
  'linear-gradient(135deg, #10B981, #059669)',
  'linear-gradient(135deg, #F59E0B, #D97706)',
  'linear-gradient(135deg, #EF4444, #DC2626)',
  'linear-gradient(135deg, #8B5CF6, #7C3AED)',
  'linear-gradient(135deg, #3B82F6, #2563EB)',
  'linear-gradient(135deg, #EC4899, #DB2777)'
])

const form = ref({
  title: 'Free Shipping',
  description: 'On orders over $50',
  order: 1,
  status: 'Active',
  link: '',
  icon: 'fas fa-truck',
  color: 'linear-gradient(135deg, #667eea, #764ba2)',
  showOnHomepage: true,
  showInFooter: true
})

const updateFeature = () => {
  console.log('Updating feature:', id, form.value)
}
</script>

<style scoped>
.icon-picker { display: grid; grid-template-columns: repeat(auto-fill, minmax(50px, 1fr)); gap: 0.5rem; max-height: 200px; overflow-y: auto; padding: 1rem; background: var(--bg-secondary); border-radius: var(--radius); }
.icon-option { width: 45px; height: 45px; display: flex; align-items: center; justify-content: center; border: 2px solid var(--border-color); border-radius: var(--radius); cursor: pointer; transition: all 0.2s; font-size: 1.25rem; }
.icon-option:hover { border-color: var(--primary); background: var(--primary-light); }
.icon-option.selected { border-color: var(--primary); background: var(--primary); color: white; }
.color-picker-grid { display: flex; flex-wrap: wrap; gap: 0.5rem; }
.color-option { width: 40px; height: 40px; border-radius: 50%; cursor: pointer; border: 3px solid transparent; transition: all 0.2s; }
.color-option:hover { transform: scale(1.1); }
.color-option.selected { border-color: var(--text-primary); }
.preview-card { background: var(--bg-primary); border-radius: var(--radius-lg); padding: 1.5rem; text-align: center; border: 1px solid var(--border-color); }
.preview-icon { width: 70px; height: 70px; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 1rem; font-size: 1.75rem; color: white; }
</style>
