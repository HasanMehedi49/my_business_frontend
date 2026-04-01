<template>
  <NuxtLayout name="admin">
    <div class="flex items-center gap-2 mb-6">
      <NuxtLink to="/admin/banners" class="btn btn-ghost btn-sm"><i class="fas fa-arrow-left"></i></NuxtLink>
      <span class="text-secondary">Back to Banners</span>
    </div>

    <form class="grid lg:grid-cols-3 gap-6" @submit.prevent="saveBanner">
      <div class="lg:col-span-2 space-y-6">
        <div class="card">
          <div class="card-header"><h3 class="card-title">Banner Image</h3></div>
          <div class="card-body">
            <div class="upload-zone" @click="triggerFileInput">
              <i class="fas fa-cloud-upload-alt text-4xl text-secondary mb-3"></i>
              <p class="font-semibold mb-1">Click to upload or drag and drop</p>
              <p class="text-sm text-secondary">PNG, JPG or WebP (Recommended: 1920x600px)</p>
              <input type="file" ref="fileInput" class="hidden" accept="image/*" @change="handleFileUpload">
            </div>
          </div>
        </div>

        <div class="card">
          <div class="card-header"><h3 class="card-title">Banner Details</h3></div>
          <div class="card-body space-y-4">
            <div class="form-group">
              <label class="form-label">Banner Title *</label>
              <input type="text" v-model="form.title" class="form-input" placeholder="e.g., Summer Sale 2024">
            </div>
            <div class="form-group">
              <label class="form-label">Subtitle</label>
              <input type="text" v-model="form.subtitle" class="form-input" placeholder="e.g., Up to 50% off on selected items">
            </div>
            <div class="form-group">
              <label class="form-label">Description</label>
              <textarea v-model="form.description" class="form-input" rows="3" placeholder="Additional banner text..."></textarea>
            </div>
            <div class="grid md:grid-cols-2 gap-4">
              <div class="form-group">
                <label class="form-label">Button Text</label>
                <input type="text" v-model="form.buttonText" class="form-input" placeholder="e.g., Shop Now">
              </div>
              <div class="form-group">
                <label class="form-label">Button Link</label>
                <input type="text" v-model="form.buttonLink" class="form-input" placeholder="e.g., /products">
              </div>
            </div>
          </div>
        </div>

        <div class="card">
          <div class="card-header"><h3 class="card-title">Styling</h3></div>
          <div class="card-body space-y-4">
            <div class="grid md:grid-cols-2 gap-4">
              <div class="form-group">
                <label class="form-label">Text Color</label>
                <input type="color" v-model="form.textColor" class="form-input" style="height: 45px;">
              </div>
              <div class="form-group">
                <label class="form-label">Background Gradient</label>
                <select v-model="form.gradient" class="form-input">
                  <option>Purple to Pink</option>
                  <option>Green to Teal</option>
                  <option>Orange to Red</option>
                  <option>Blue to Purple</option>
                  <option>Custom</option>
                </select>
              </div>
            </div>
            <div class="form-group">
              <label class="form-label">Text Alignment</label>
              <div class="flex gap-2">
                <button type="button" :class="['btn', form.alignment === 'left' ? 'btn-primary' : 'btn-secondary']" @click="form.alignment = 'left'"><i class="fas fa-align-left"></i></button>
                <button type="button" :class="['btn', form.alignment === 'center' ? 'btn-primary' : 'btn-secondary']" @click="form.alignment = 'center'"><i class="fas fa-align-center"></i></button>
                <button type="button" :class="['btn', form.alignment === 'right' ? 'btn-primary' : 'btn-secondary']" @click="form.alignment = 'right'"><i class="fas fa-align-right"></i></button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="space-y-6">
        <div class="card">
          <div class="card-header"><h3 class="card-title">Preview</h3></div>
          <div class="card-body">
            <div class="banner-preview" style="background: linear-gradient(135deg, #667eea, #764ba2);">
              <span class="text-white text-secondary">Banner Preview</span>
            </div>
          </div>
        </div>

        <div class="card">
          <div class="card-header"><h3 class="card-title">Placement</h3></div>
          <div class="card-body space-y-4">
            <div class="form-group">
              <label class="form-label">Position</label>
              <select v-model="form.position" class="form-input">
                <option>Hero Slider</option>
                <option>Sidebar Top</option>
                <option>Sidebar Bottom</option>
                <option>Footer</option>
                <option>Popup</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">Slide Order</label>
              <input type="number" v-model="form.order" class="form-input" min="1">
            </div>
          </div>
        </div>

        <div class="card">
          <div class="card-header"><h3 class="card-title">Schedule</h3></div>
          <div class="card-body space-y-4">
            <div class="form-group">
              <label class="flex items-center gap-2"><input type="checkbox" v-model="form.scheduled"><span>Schedule this banner</span></label>
            </div>
            <div class="form-group">
              <label class="form-label">Start Date</label>
              <input type="datetime-local" v-model="form.startDate" class="form-input">
            </div>
            <div class="form-group">
              <label class="form-label">End Date</label>
              <input type="datetime-local" v-model="form.endDate" class="form-input">
            </div>
          </div>
        </div>

        <div class="card">
          <div class="card-header"><h3 class="card-title">Status</h3></div>
          <div class="card-body">
            <select v-model="form.status" class="form-input">
              <option>Active</option>
              <option>Inactive</option>
              <option>Draft</option>
            </select>
          </div>
        </div>

        <div class="card">
          <div class="card-body space-y-3">
            <button type="submit" class="btn btn-primary w-full"><i class="fas fa-save"></i> Save Banner</button>
            <button type="button" class="btn btn-secondary w-full">Save as Draft</button>
            <NuxtLink to="/admin/banners" class="btn btn-ghost w-full">Cancel</NuxtLink>
          </div>
        </div>
      </div>
    </form>
  </NuxtLayout>
</template>

<script setup>
definePageMeta({ layout: false })

const fileInput = ref(null)

const form = ref({
  title: '',
  subtitle: '',
  description: '',
  buttonText: '',
  buttonLink: '',
  textColor: '#ffffff',
  gradient: 'Purple to Pink',
  alignment: 'center',
  position: 'Hero Slider',
  order: 1,
  scheduled: false,
  startDate: '',
  endDate: '',
  status: 'Active'
})

const triggerFileInput = () => {
  fileInput.value?.click()
}

const handleFileUpload = (event) => {
  const file = event.target.files[0]
  if (file) {
    console.log('File selected:', file.name)
  }
}

const saveBanner = () => {
  console.log('Saving banner:', form.value)
}
</script>

<style scoped>
.upload-zone { border: 2px dashed var(--border-color); border-radius: var(--radius-lg); padding: 3rem; text-align: center; cursor: pointer; transition: all 0.3s; }
.upload-zone:hover { border-color: var(--primary); background: var(--bg-secondary); }
.banner-preview { width: 100%; height: 200px; border-radius: var(--radius-lg); object-fit: cover; background: var(--bg-secondary); display: flex; align-items: center; justify-content: center; }
</style>
