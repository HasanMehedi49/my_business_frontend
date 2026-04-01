<template>
  <NuxtLayout name="admin">
    <div class="flex flex-wrap items-center justify-between gap-4 mb-6">
      <div class="search-wrapper" style="max-width: 300px;">
        <i class="fas fa-search search-icon"></i>
        <input type="text" class="search-input" placeholder="Search videos...">
      </div>
      <NuxtLink to="/admin/videos/add" class="btn btn-primary"><i class="fas fa-plus"></i> Upload Video</NuxtLink>
    </div>

    <div class="admin-stats mb-6">
      <div class="stat-card">
        <div class="stat-header"><div class="stat-icon purple"><i class="fas fa-play-circle"></i></div></div>
        <div class="stat-value">156</div>
        <div class="stat-label">Total Videos</div>
      </div>
      <div class="stat-card">
        <div class="stat-header"><div class="stat-icon green"><i class="fas fa-eye"></i></div></div>
        <div class="stat-value">2.4M</div>
        <div class="stat-label">Total Views</div>
      </div>
      <div class="stat-card">
        <div class="stat-header"><div class="stat-icon orange"><i class="fas fa-heart"></i></div></div>
        <div class="stat-value">485K</div>
        <div class="stat-label">Total Likes</div>
      </div>
      <div class="stat-card">
        <div class="stat-header"><div class="stat-icon pink"><i class="fas fa-comment"></i></div></div>
        <div class="stat-value">32K</div>
        <div class="stat-label">Comments</div>
      </div>
    </div>

    <div class="admin-table-wrapper">
      <table class="admin-table">
        <thead>
          <tr>
            <th><input type="checkbox"></th>
            <th>Video</th>
            <th>Product</th>
            <th>Views</th>
            <th>Likes</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="video in videos" :key="video.id">
            <td><input type="checkbox"></td>
            <td>
              <div class="flex items-center gap-3">
                <div class="video-thumb">
                  <img :src="video.thumbnail" :alt="video.title">
                  <div class="video-duration">{{ video.duration }}</div>
                </div>
                <div>
                  <div class="font-semibold">{{ video.title }}</div>
                  <div class="text-xs text-secondary">{{ video.uploaded }}</div>
                </div>
              </div>
            </td>
            <td>{{ video.product }}</td>
            <td>{{ video.views }}</td>
            <td>{{ video.likes }}</td>
            <td><span :class="['badge', video.status === 'Published' ? 'badge-success' : 'badge-warning']">{{ video.status }}</span></td>
            <td>
              <div class="table-actions">
                <NuxtLink :to="`/admin/videos/${video.id}`" class="btn btn-ghost btn-sm btn-icon"><i class="fas fa-eye"></i></NuxtLink>
                <NuxtLink :to="`/admin/videos/${video.id}/edit`" class="btn btn-ghost btn-sm btn-icon"><i class="fas fa-edit"></i></NuxtLink>
                <button class="btn btn-ghost btn-sm btn-icon text-error"><i class="fas fa-trash"></i></button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </NuxtLayout>
</template>

<script setup>
definePageMeta({ layout: false })

const videos = ref([
  { id: 1, title: 'Smart Watch Unboxing', thumbnail: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200&h=300&fit=crop', duration: '2:45', product: 'Smart Watch Pro', views: '125K', likes: '8.5K', status: 'Published', uploaded: '2 days ago' },
  { id: 2, title: 'Headphones Review', thumbnail: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200&h=300&fit=crop', duration: '5:12', product: 'Wireless Headphones', views: '89K', likes: '6.2K', status: 'Published', uploaded: '1 week ago' },
  { id: 3, title: 'Running Shoes Test', thumbnail: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200&h=300&fit=crop', duration: '3:30', product: 'Air Max Running', views: '56K', likes: '4.1K', status: 'Draft', uploaded: '2 weeks ago' }
])
</script>

<style scoped>
.video-thumb { position: relative; width: 80px; height: 100px; border-radius: var(--radius); overflow: hidden; }
.video-thumb img { width: 100%; height: 100%; object-fit: cover; }
.video-duration { position: absolute; bottom: 4px; right: 4px; background: rgba(0,0,0,0.8); color: white; padding: 2px 6px; border-radius: 4px; font-size: 0.75rem; }
.table-actions { display: flex; gap: 0.5rem; }
</style>
