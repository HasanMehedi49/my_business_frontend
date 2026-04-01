<template>
  <NuxtLayout name="admin">
    <div class="flex flex-wrap items-center justify-between gap-4 mb-6">
      <div class="flex items-center gap-2 text-sm">
        <NuxtLink to="/admin/banners" class="text-secondary hover:text-primary">Banners</NuxtLink>
        <i class="fas fa-chevron-right text-secondary" style="font-size: 0.75rem;"></i>
        <span>{{ banner.title }}</span>
      </div>
      <div class="flex gap-2">
        <NuxtLink :to="`/admin/banners/${id}/edit`" class="btn btn-secondary"><i class="fas fa-edit"></i> Edit</NuxtLink>
        <button class="btn btn-error"><i class="fas fa-trash"></i> Delete</button>
      </div>
    </div>

    <div class="card mb-6">
      <div class="card-body">
        <img :src="banner.image" :alt="banner.title" class="banner-hero">
      </div>
    </div>

    <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
      <div class="card analytics-card">
        <div class="analytics-value text-primary">{{ banner.clicks }}</div>
        <div class="analytics-label">Total Clicks</div>
      </div>
      <div class="card analytics-card">
        <div class="analytics-value text-success">{{ banner.impressions }}</div>
        <div class="analytics-label">Impressions</div>
      </div>
      <div class="card analytics-card">
        <div class="analytics-value text-warning">{{ banner.ctr }}</div>
        <div class="analytics-label">Click Rate (CTR)</div>
      </div>
      <div class="card analytics-card">
        <div class="analytics-value text-error">{{ banner.revenue }}</div>
        <div class="analytics-label">Revenue Generated</div>
      </div>
    </div>

    <div class="grid lg:grid-cols-2 gap-6">
      <div class="card">
        <div class="card-header"><h3 class="card-title">Banner Details</h3></div>
        <div class="card-body">
          <div class="info-grid">
            <div class="info-item">
              <div class="info-label">Title</div>
              <div class="info-value">{{ banner.title }}</div>
            </div>
            <div class="info-item">
              <div class="info-label">Position</div>
              <div class="info-value">{{ banner.position }}</div>
            </div>
            <div class="info-item">
              <div class="info-label">Status</div>
              <div class="info-value"><span :class="['badge', banner.status === 'Active' ? 'badge-success' : 'badge-warning']">{{ banner.status }}</span></div>
            </div>
            <div class="info-item">
              <div class="info-label">Priority</div>
              <div class="info-value">{{ banner.priority }}</div>
            </div>
            <div class="info-item">
              <div class="info-label">Link URL</div>
              <div class="info-value" style="word-break: break-all;">{{ banner.link }}</div>
            </div>
            <div class="info-item">
              <div class="info-label">Target</div>
              <div class="info-value">{{ banner.target }}</div>
            </div>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-header"><h3 class="card-title">Schedule & Meta</h3></div>
        <div class="card-body">
          <div class="info-grid">
            <div class="info-item">
              <div class="info-label">Start Date</div>
              <div class="info-value">{{ banner.startDate }}</div>
            </div>
            <div class="info-item">
              <div class="info-label">End Date</div>
              <div class="info-value">{{ banner.endDate }}</div>
            </div>
            <div class="info-item">
              <div class="info-label">Created</div>
              <div class="info-value">{{ banner.created }}</div>
            </div>
            <div class="info-item">
              <div class="info-label">Last Modified</div>
              <div class="info-value">{{ banner.modified }}</div>
            </div>
            <div class="info-item">
              <div class="info-label">Created By</div>
              <div class="info-value">{{ banner.createdBy }}</div>
            </div>
            <div class="info-item">
              <div class="info-label">Banner ID</div>
              <div class="info-value">#BNR-{{ id }}</div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="card mt-6">
      <div class="card-header"><h3 class="card-title">Slide Content</h3></div>
      <div class="card-body">
        <div class="grid md:grid-cols-2 gap-6">
          <div>
            <div class="info-item mb-4">
              <div class="info-label">Badge Text</div>
              <div class="info-value"><span class="badge badge-error"><i class="fas fa-fire"></i> {{ banner.badge }}</span></div>
            </div>
            <div class="info-item mb-4">
              <div class="info-label">Headline</div>
              <div class="info-value">{{ banner.headline }}</div>
            </div>
            <div class="info-item mb-4">
              <div class="info-label">Description</div>
              <div class="info-value" style="font-weight: 400;">{{ banner.description }}</div>
            </div>
          </div>
          <div>
            <div class="info-item mb-4">
              <div class="info-label">Current Price</div>
              <div class="info-value text-success">{{ banner.currentPrice }}</div>
            </div>
            <div class="info-item mb-4">
              <div class="info-label">Original Price</div>
              <div class="info-value" style="text-decoration: line-through;">{{ banner.originalPrice }}</div>
            </div>
            <div class="info-item mb-4">
              <div class="info-label">Discount</div>
              <div class="info-value"><span class="badge badge-error">{{ banner.discount }}</span></div>
            </div>
            <div class="info-item mb-4">
              <div class="info-label">Button Text</div>
              <div class="info-value">{{ banner.buttonText }}</div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="flex gap-4 mt-6">
      <NuxtLink to="/admin/banners" class="btn btn-secondary"><i class="fas fa-arrow-left"></i> Back to Banners</NuxtLink>
      <NuxtLink :to="`/admin/banners/${id}/edit`" class="btn btn-primary"><i class="fas fa-edit"></i> Edit Banner</NuxtLink>
    </div>
  </NuxtLayout>
</template>

<script setup>
definePageMeta({ layout: false })

const route = useRoute()
const id = route.params.id

const banner = ref({
  title: 'Smart Watch Promo',
  image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1200&h=400&fit=crop',
  position: 'Hero Slider - Slide 1',
  status: 'Active',
  priority: '1 (Highest)',
  link: '/products/smart-watch',
  target: 'Same Window',
  startDate: 'Jan 01, 2024',
  endDate: 'No End Date',
  created: 'Dec 15, 2023',
  modified: 'Jan 05, 2024',
  createdBy: 'Admin',
  clicks: '8,542',
  impressions: '245,890',
  ctr: '3.47%',
  revenue: '$12,450',
  badge: 'Hot Deal',
  headline: 'Premium Smart Watch',
  description: 'Experience the future on your wrist. Health tracking, notifications, and style combined.',
  currentPrice: '$199.99',
  originalPrice: '$289.99',
  discount: '30% OFF',
  buttonText: 'Shop Now'
})
</script>

<style scoped>
.banner-hero { width: 100%; max-height: 400px; object-fit: cover; border-radius: var(--radius-lg); }
.info-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1.5rem; }
.info-item { padding: 1rem; background: var(--bg-secondary); border-radius: var(--radius); }
.info-label { font-size: 0.75rem; color: var(--text-secondary); text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 0.25rem; }
.info-value { font-size: 1rem; font-weight: 600; color: var(--text-primary); }
.analytics-card { text-align: center; padding: 1.5rem; }
.analytics-value { font-size: 2rem; font-weight: 700; }
.analytics-label { font-size: 0.875rem; color: var(--text-secondary); }
</style>
