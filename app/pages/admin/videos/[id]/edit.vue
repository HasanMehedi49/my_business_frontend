<template>
  <NuxtLayout name="admin">
    <div class="flex items-center gap-2 mb-6">
      <NuxtLink to="/admin/videos" class="btn btn-ghost btn-sm"><i class="fas fa-arrow-left"></i></NuxtLink>
      <span class="text-secondary">Back to Videos</span>
    </div>

    <form @submit.prevent="updateVideo">
      <div class="grid lg:grid-cols-3 gap-6">
        <div class="lg:col-span-2">
          <div class="card mb-6">
            <div class="card-header"><h3 class="card-title">Video Details</h3></div>
            <div class="card-body space-y-4">
              <div class="form-group"><label class="form-label">Video Title *</label><input v-model="form.title" class="form-input" required></div>
              <div class="grid md:grid-cols-2 gap-4">
                <div class="form-group"><label class="form-label">Slug *</label><input v-model="form.slug" class="form-input" required></div>
                <div class="form-group"><label class="form-label">Category</label><select v-model="form.category" class="form-input"><option>Product Review</option><option>Unboxing</option><option>Tutorial</option><option>Promo</option></select></div>
              </div>
              <div class="form-group"><label class="form-label">Description *</label><textarea v-model="form.description" class="form-input" rows="4" required></textarea></div>
            </div>
          </div>

          <div class="card">
            <div class="card-header"><h3 class="card-title">Current Video</h3></div>
            <div class="card-body">
              <div class="current-video">
                <img :src="form.thumbnail" alt="Video thumbnail" class="current-thumbnail">
                <div class="video-overlay">
                  <i class="fas fa-play"></i>
                </div>
              </div>
              <div class="form-group mt-4"><label class="form-label">Replace thumbnail URL</label><input v-model="form.thumbnail" class="form-input"></div>
            </div>
          </div>
        </div>

        <div class="lg:col-span-1">
          <div class="card mb-6">
            <div class="card-header"><h3 class="card-title">Statistics</h3></div>
            <div class="card-body space-y-3 text-sm">
              <div class="flex justify-between"><span class="text-secondary">Views:</span><span class="font-semibold">12,456</span></div>
              <div class="flex justify-between"><span class="text-secondary">Likes:</span><span class="font-semibold">892</span></div>
              <div class="flex justify-between"><span class="text-secondary">Duration:</span><span class="font-semibold">8:45</span></div>
            </div>
          </div>

          <div class="card mb-6">
            <div class="card-header"><h3 class="card-title">Publishing</h3></div>
            <div class="card-body space-y-4">
              <div class="form-group"><label class="form-label">Status</label><select v-model="form.status" class="form-input"><option>Draft</option><option>Published</option><option>Archived</option></select></div>
              <div class="form-group"><label class="form-label">Visibility</label><select v-model="form.visibility" class="form-input"><option>Public</option><option>Private</option><option>Unlisted</option></select></div>
              <div class="form-group">
                <label class="form-label">Tags</label>
                <input v-model="form.tags" class="form-input">
              </div>
            </div>
          </div>

          <div class="card">
            <div class="card-body space-y-3">
              <button type="submit" class="btn btn-primary w-full"><i class="fas fa-save"></i> Update Video</button>
              <button type="button" class="btn btn-ghost w-full text-error"><i class="fas fa-trash"></i> Delete Video</button>
              <NuxtLink to="/admin/videos" class="btn btn-secondary w-full">Cancel</NuxtLink>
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
  title: 'Premium Smart Watch - Unboxing & Review',
  slug: 'premium-smart-watch-review',
  category: 'Product Review',
  description: 'In this video, we unbox and review the all-new Premium Smart Watch. We cover all the features, build quality, battery life, and whether it\'s worth your money.',
  thumbnail: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=225&fit=crop',
  status: 'Published',
  visibility: 'Public',
  tags: 'Review, Smart Watch, Tech, Unboxing'
})

const updateVideo = () => {
  console.log('Updating video:', id, form.value)
}
</script>

<style scoped>
.current-video { position: relative; width: 100%; padding-top: 56.25%; border-radius: var(--radius-lg); overflow: hidden; }
.current-thumbnail { position: absolute; top: 0; left: 0; width: 100%; height: 100%; object-fit: cover; }
.video-overlay { position: absolute; top: 0; left: 0; width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; background: rgba(0,0,0,0.3); }
.video-overlay i { font-size: 3rem; color: white; }
</style>
