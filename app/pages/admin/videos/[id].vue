<template>
  <NuxtLayout name="admin">
    <div class="flex flex-wrap items-center justify-between gap-4 mb-6">
      <div class="flex items-center gap-2 text-sm">
        <NuxtLink to="/admin/videos" class="text-secondary hover:text-primary">Videos</NuxtLink>
        <i class="fas fa-chevron-right text-secondary" style="font-size: 0.75rem;"></i>
        <span>{{ video.title }}</span>
      </div>
      <div class="flex gap-2">
        <NuxtLink :to="`/admin/videos/${id}/edit`" class="btn btn-secondary"><i class="fas fa-edit"></i> Edit</NuxtLink>
        <button class="btn btn-error"><i class="fas fa-trash"></i> Delete</button>
      </div>
    </div>

    <div class="grid lg:grid-cols-3 gap-6">
      <div class="lg:col-span-2">
        <div class="card mb-6">
          <div class="card-body" style="padding: 0;">
            <div class="video-player">
              <img :src="video.thumbnail" :alt="video.title" class="video-thumbnail">
              <div class="play-overlay">
                <i class="fas fa-play-circle"></i>
              </div>
            </div>
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <h3 class="card-title">{{ video.title }}</h3>
            <span :class="['badge', video.status === 'Published' ? 'badge-success' : 'badge-warning']">{{ video.status }}</span>
          </div>
          <div class="card-body">
            <p class="text-secondary mb-4">{{ video.description }}</p>
            <div class="flex flex-wrap gap-2 mb-4">
              <span v-for="tag in video.tags" :key="tag" class="badge badge-secondary">{{ tag }}</span>
            </div>
            <div class="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div><span class="text-secondary">Views:</span><br><span class="font-semibold">{{ video.views }}</span></div>
              <div><span class="text-secondary">Likes:</span><br><span class="font-semibold">{{ video.likes }}</span></div>
              <div><span class="text-secondary">Duration:</span><br><span class="font-semibold">{{ video.duration }}</span></div>
              <div><span class="text-secondary">Uploaded:</span><br><span class="font-semibold">{{ video.uploadedDate }}</span></div>
            </div>
          </div>
        </div>
      </div>

      <div class="space-y-6">
        <div class="card">
          <div class="card-header"><h3 class="card-title">Video Details</h3></div>
          <div class="card-body space-y-3 text-sm">
            <div class="flex justify-between"><span class="text-secondary">Category:</span><span>{{ video.category }}</span></div>
            <div class="flex justify-between"><span class="text-secondary">Visibility:</span><span>{{ video.visibility }}</span></div>
            <div class="flex justify-between"><span class="text-secondary">Slug:</span><span>{{ video.slug }}</span></div>
            <div class="flex justify-between"><span class="text-secondary">Video ID:</span><span>#VID-{{ id }}</span></div>
          </div>
        </div>

        <div class="card" v-if="video.linkedProduct">
          <div class="card-header"><h3 class="card-title">Linked Product</h3></div>
          <div class="card-body">
            <div class="flex items-center gap-3">
              <img :src="video.linkedProduct.image" alt="Product" style="width: 60px; height: 60px; border-radius: var(--radius); object-fit: cover;">
              <div>
                <div class="font-semibold">{{ video.linkedProduct.name }}</div>
                <div class="text-sm text-secondary">{{ video.linkedProduct.price }}</div>
              </div>
            </div>
          </div>
        </div>

        <div class="card">
          <div class="card-header"><h3 class="card-title">Performance</h3></div>
          <div class="card-body space-y-3 text-sm">
            <div class="flex justify-between"><span class="text-secondary">Engagement Rate:</span><span class="font-semibold">{{ video.engagementRate }}</span></div>
            <div class="flex justify-between"><span class="text-secondary">Avg Watch Time:</span><span class="font-semibold">{{ video.avgWatchTime }}</span></div>
            <div class="flex justify-between"><span class="text-secondary">Click-through:</span><span class="font-semibold">{{ video.ctr }}</span></div>
          </div>
        </div>

        <div class="card">
          <div class="card-body space-y-3">
            <NuxtLink :to="`/admin/videos/${id}/edit`" class="btn btn-primary w-full"><i class="fas fa-edit"></i> Edit Video</NuxtLink>
            <NuxtLink to="/admin/videos" class="btn btn-secondary w-full"><i class="fas fa-arrow-left"></i> Back to Videos</NuxtLink>
          </div>
        </div>
      </div>
    </div>
  </NuxtLayout>
</template>

<script setup>
definePageMeta({ layout: false })

const route = useRoute()
const id = route.params.id

const video = ref({
  title: 'Premium Smart Watch - Unboxing & Review',
  thumbnail: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&h=450&fit=crop',
  description: 'In this video, we unbox and review the all-new Premium Smart Watch. We cover all the features, build quality, battery life, and whether it\'s worth your money.',
  tags: ['Review', 'Smart Watch', 'Tech', 'Unboxing'],
  status: 'Published',
  category: 'Product Review',
  visibility: 'Public',
  slug: 'premium-smart-watch-review',
  views: '12,456',
  likes: '892',
  duration: '8:45',
  uploadedDate: 'Mar 15, 2024',
  engagementRate: '7.2%',
  avgWatchTime: '5:32',
  ctr: '3.8%',
  linkedProduct: {
    name: 'Premium Smart Watch Pro Max',
    price: '$289.99',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=100&h=100&fit=crop'
  }
})
</script>

<style scoped>
.video-player { position: relative; width: 100%; padding-top: 56.25%; overflow: hidden; border-radius: var(--radius-lg); }
.video-thumbnail { position: absolute; top: 0; left: 0; width: 100%; height: 100%; object-fit: cover; }
.play-overlay { position: absolute; top: 0; left: 0; width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; background: rgba(0,0,0,0.3); cursor: pointer; transition: all 0.3s; }
.play-overlay:hover { background: rgba(0,0,0,0.5); }
.play-overlay i { font-size: 5rem; color: white; opacity: 0.9; }
</style>
