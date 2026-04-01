<template>
  <NuxtLayout name="admin">
    <div class="flex flex-wrap items-center justify-between gap-4 mb-6">
      <div class="flex items-center gap-2 text-sm">
        <NuxtLink to="/admin/features" class="text-secondary hover:text-primary">Features</NuxtLink>
        <i class="fas fa-chevron-right text-secondary" style="font-size: 0.75rem;"></i>
        <span>{{ feature.title }}</span>
      </div>
      <div class="flex gap-2">
        <NuxtLink :to="`/admin/features/${id}/edit`" class="btn btn-secondary"><i class="fas fa-edit"></i> Edit</NuxtLink>
        <button class="btn btn-error"><i class="fas fa-trash"></i> Delete</button>
      </div>
    </div>

    <div class="grid lg:grid-cols-3 gap-6">
      <div class="lg:col-span-2">
        <div class="card mb-6">
          <div class="card-body text-center" style="padding: 3rem;">
            <div class="preview-icon" :style="{ background: feature.color }">
              <i :class="feature.icon"></i>
            </div>
            <h2 style="font-size: 1.5rem; font-weight: 700; margin-bottom: 0.5rem;">{{ feature.title }}</h2>
            <p class="text-secondary">{{ feature.description }}</p>
            <span :class="['badge', feature.status === 'Active' ? 'badge-success' : 'badge-warning', 'mt-4']">{{ feature.status }}</span>
          </div>
        </div>

        <div class="card">
          <div class="card-header"><h3 class="card-title">Feature Details</h3></div>
          <div class="card-body">
            <div class="info-grid">
              <div class="info-item">
                <div class="info-label">Title</div>
                <div class="info-value">{{ feature.title }}</div>
              </div>
              <div class="info-item">
                <div class="info-label">Description</div>
                <div class="info-value">{{ feature.description }}</div>
              </div>
              <div class="info-item">
                <div class="info-label">Display Order</div>
                <div class="info-value">{{ feature.order }}</div>
              </div>
              <div class="info-item">
                <div class="info-label">Status</div>
                <div class="info-value"><span :class="['badge', feature.status === 'Active' ? 'badge-success' : 'badge-warning']">{{ feature.status }}</span></div>
              </div>
              <div class="info-item">
                <div class="info-label">Icon Class</div>
                <div class="info-value">{{ feature.icon }}</div>
              </div>
              <div class="info-item">
                <div class="info-label">Link URL</div>
                <div class="info-value">{{ feature.link || 'No link' }}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="space-y-6">
        <div class="card">
          <div class="card-header"><h3 class="card-title">Meta Information</h3></div>
          <div class="card-body space-y-3 text-sm">
            <div class="flex justify-between"><span class="text-secondary">Feature ID:</span><span>#FTR-{{ id }}</span></div>
            <div class="flex justify-between"><span class="text-secondary">Created:</span><span>{{ feature.created }}</span></div>
            <div class="flex justify-between"><span class="text-secondary">Updated:</span><span>{{ feature.updated }}</span></div>
            <div class="flex justify-between"><span class="text-secondary">Created By:</span><span>{{ feature.createdBy }}</span></div>
          </div>
        </div>

        <div class="card">
          <div class="card-header"><h3 class="card-title">Display Settings</h3></div>
          <div class="card-body space-y-3 text-sm">
            <div class="flex justify-between"><span class="text-secondary">Show on Homepage:</span><span>{{ feature.showOnHomepage ? 'Yes' : 'No' }}</span></div>
            <div class="flex justify-between"><span class="text-secondary">Show in Footer:</span><span>{{ feature.showInFooter ? 'Yes' : 'No' }}</span></div>
          </div>
        </div>

        <div class="card">
          <div class="card-body space-y-3">
            <NuxtLink :to="`/admin/features/${id}/edit`" class="btn btn-primary w-full"><i class="fas fa-edit"></i> Edit Feature</NuxtLink>
            <NuxtLink to="/admin/features" class="btn btn-secondary w-full"><i class="fas fa-arrow-left"></i> Back to Features</NuxtLink>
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

const feature = ref({
  title: 'Free Shipping',
  description: 'On orders over $50',
  icon: 'fas fa-truck',
  color: 'linear-gradient(135deg, #667eea, #764ba2)',
  order: 1,
  status: 'Active',
  link: '',
  created: 'Jan 15, 2024',
  updated: 'Mar 28, 2024',
  createdBy: 'Admin',
  showOnHomepage: true,
  showInFooter: true
})
</script>

<style scoped>
.preview-icon { width: 100px; height: 100px; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 1rem; font-size: 2.5rem; color: white; }
.info-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1.5rem; }
.info-item { padding: 1rem; background: var(--bg-secondary); border-radius: var(--radius); }
.info-label { font-size: 0.75rem; color: var(--text-secondary); text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 0.25rem; }
.info-value { font-size: 1rem; font-weight: 600; color: var(--text-primary); }
</style>
