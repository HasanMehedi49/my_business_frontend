<template>
  <NuxtLayout name="admin">
    <div class="flex flex-wrap items-center justify-between gap-4 mb-6">
      <div class="search-wrapper" style="max-width: 300px;">
        <i class="fas fa-search search-icon"></i>
        <input type="text" class="search-input" placeholder="Search banners...">
      </div>
      <NuxtLink to="/admin/banners/add" class="btn btn-primary"><i class="fas fa-plus"></i> Add Banner</NuxtLink>
    </div>

    <div class="admin-stats mb-6">
      <div class="stat-card">
        <div class="stat-header"><div class="stat-icon purple"><i class="fas fa-images"></i></div></div>
        <div class="stat-value">8</div>
        <div class="stat-label">Total Banners</div>
      </div>
      <div class="stat-card">
        <div class="stat-header"><div class="stat-icon green"><i class="fas fa-check-circle"></i></div></div>
        <div class="stat-value">5</div>
        <div class="stat-label">Active</div>
      </div>
      <div class="stat-card">
        <div class="stat-header"><div class="stat-icon orange"><i class="fas fa-eye"></i></div></div>
        <div class="stat-value">125K</div>
        <div class="stat-label">Total Views</div>
      </div>
      <div class="stat-card">
        <div class="stat-header"><div class="stat-icon pink"><i class="fas fa-mouse-pointer"></i></div></div>
        <div class="stat-value">8.5%</div>
        <div class="stat-label">Click Rate</div>
      </div>
    </div>

    <div class="admin-table-wrapper">
      <table class="admin-table">
        <thead>
          <tr>
            <th><input type="checkbox"></th>
            <th>Banner</th>
            <th>Position</th>
            <th>Views</th>
            <th>Clicks</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="banner in banners" :key="banner.id">
            <td><input type="checkbox"></td>
            <td>
              <div class="flex items-center gap-3">
                <img :src="banner.image" :alt="banner.title" class="banner-thumb">
                <div>
                  <div class="font-semibold">{{ banner.title }}</div>
                  <div class="text-xs text-secondary">{{ banner.link }}</div>
                </div>
              </div>
            </td>
            <td>{{ banner.position }}</td>
            <td>{{ banner.views }}</td>
            <td>{{ banner.clicks }}</td>
            <td><span :class="['badge', banner.status === 'Active' ? 'badge-success' : 'badge-warning']">{{ banner.status }}</span></td>
            <td>
              <div class="table-actions">
                <NuxtLink :to="`/admin/banners/${banner.id}`" class="btn btn-ghost btn-sm btn-icon"><i class="fas fa-eye"></i></NuxtLink>
                <NuxtLink :to="`/admin/banners/${banner.id}/edit`" class="btn btn-ghost btn-sm btn-icon"><i class="fas fa-edit"></i></NuxtLink>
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

const banners = ref([
  { id: 1, title: 'Summer Sale 2024', image: 'https://images.unsplash.com/photo-1607082349566-187342175e2f?w=200&h=100&fit=crop', link: '/sale', position: 'Homepage Hero', views: '45.2K', clicks: '3.8K', status: 'Active' },
  { id: 2, title: 'New Arrivals', image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=200&h=100&fit=crop', link: '/new', position: 'Homepage Sidebar', views: '28.5K', clicks: '2.1K', status: 'Active' },
  { id: 3, title: 'Flash Sale', image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=200&h=100&fit=crop', link: '/flash-sale', position: 'Category Page', views: '18.9K', clicks: '1.5K', status: 'Inactive' }
])
</script>

<style scoped>
.banner-thumb { width: 100px; height: 50px; border-radius: var(--radius); object-fit: cover; }
.table-actions { display: flex; gap: 0.5rem; }
</style>
