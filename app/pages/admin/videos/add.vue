<template>
  <NuxtLayout name="admin">
    <div class="flex items-center gap-2 mb-6">
      <NuxtLink to="/admin/videos" class="btn btn-ghost btn-sm"><i class="fas fa-arrow-left"></i></NuxtLink>
      <span class="text-secondary">Back to Videos</span>
    </div>

    <form @submit.prevent="saveVideo">
      <div class="grid lg:grid-cols-3 gap-6">
        <div class="lg:col-span-2">
          <div class="card mb-6">
            <div class="card-header"><h3 class="card-title">Video Details</h3></div>
            <div class="card-body space-y-4">
              <div class="form-group"><label class="form-label">Video Title *</label><input v-model="form.title" class="form-input" required placeholder="Headphones Review"></div>
              <div class="grid md:grid-cols-2 gap-4">
                <div class="form-group"><label class="form-label">Slug *</label><input v-model="form.slug" class="form-input" required placeholder="headphones-review"></div>
                <div class="form-group"><label class="form-label">Category</label><select v-model="form.category" class="form-input"><option>Product Review</option><option>Unboxing</option><option>Tutorial</option><option>Promo</option></select></div>
              </div>
              <div class="form-group"><label class="form-label">Description *</label><textarea v-model="form.description" class="form-input" rows="4" required placeholder="Write a short description..."></textarea></div>
            </div>
          </div>

          <div class="card">
            <div class="card-header"><h3 class="card-title">Media</h3></div>
            <div class="card-body">
              <div class="upload-area">
                <div class="upload-icon"><i class="fas fa-cloud-upload-alt"></i></div>
                <h4 class="font-semibold mb-2">Upload Video File</h4>
                <p class="text-secondary mb-3">MP4 or MOV up to 500MB</p>
                <button type="button" class="btn btn-primary"><i class="fas fa-upload"></i> Choose Video</button>
              </div>
              <div class="form-group mt-4"><label class="form-label">Or paste video URL</label><input v-model="form.videoUrl" class="form-input" placeholder="https://youtube.com/..."></div>
              <div class="form-group mt-4"><label class="form-label">Thumbnail URL</label><input v-model="form.thumbnailUrl" class="form-input" placeholder="https://.../thumb.jpg"></div>
            </div>
          </div>
        </div>

        <div class="lg:col-span-1">
          <div class="card mb-6">
            <div class="card-header"><h3 class="card-title">Publishing</h3></div>
            <div class="card-body space-y-4">
              <div class="form-group"><label class="form-label">Status</label><select v-model="form.status" class="form-input"><option>Draft</option><option>Published</option><option>Processing</option></select></div>
              <div class="form-group"><label class="form-label">Visibility</label><select v-model="form.visibility" class="form-input"><option>Public</option><option>Private</option><option>Unlisted</option></select></div>
              <div class="form-group">
                <label class="form-label">Tags</label>
                <input v-model="form.tags" class="form-input" placeholder="video, review, product">
              </div>
            </div>
          </div>

          <div class="card mb-6">
            <div class="card-header"><h3 class="card-title">Link to Product</h3></div>
            <div class="card-body">
              <select v-model="form.linkedProduct" class="form-input">
                <option value="">No linked product</option>
                <option>Premium Smart Watch</option>
                <option>Wireless Headphones</option>
                <option>Running Shoes</option>
              </select>
            </div>
          </div>

          <div class="card">
            <div class="card-body space-y-3">
              <button type="submit" class="btn btn-primary w-full"><i class="fas fa-plus"></i> Create Video</button>
              <button type="button" class="btn btn-secondary w-full">Save Draft</button>
              <NuxtLink to="/admin/videos" class="btn btn-ghost w-full">Cancel</NuxtLink>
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
  title: '',
  slug: '',
  category: 'Product Review',
  description: '',
  videoUrl: '',
  thumbnailUrl: '',
  status: 'Draft',
  visibility: 'Public',
  tags: '',
  linkedProduct: ''
})

const saveVideo = () => {
  console.log('Saving video:', form.value)
}
</script>

<style scoped>
.upload-area { padding: 2rem; border: 2px dashed var(--border-color); border-radius: var(--radius-lg); text-align: center; cursor: pointer; transition: all 0.3s; }
.upload-area:hover { border-color: var(--primary); background: var(--bg-secondary); }
.upload-icon { font-size: 3rem; color: var(--text-secondary); margin-bottom: 1rem; }
</style>
