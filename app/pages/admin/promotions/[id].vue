<template>
  <NuxtLayout name="admin">
    <div class="flex flex-wrap items-center justify-between gap-4 mb-6">
      <div class="flex items-center gap-2 text-sm">
        <NuxtLink to="/admin/promotions" class="text-secondary hover:text-primary">Promotions</NuxtLink>
        <i class="fas fa-chevron-right text-secondary" style="font-size: 0.75rem;"></i>
        <span>{{ promotion.name }}</span>
      </div>
      <div class="flex gap-2">
        <NuxtLink :to="`/admin/promotions/${id}/edit`" class="btn btn-secondary"><i class="fas fa-edit"></i> Edit</NuxtLink>
        <button class="btn btn-error"><i class="fas fa-trash"></i> Delete</button>
      </div>
    </div>

    <div class="promotion-banner mb-6">
      <div class="mb-2"><i class="fas fa-percent"></i> Promotion</div>
      <h2 style="font-size: 1.75rem; font-weight: 800;">{{ promotion.name }}</h2>
      <div class="discount-value">{{ promotion.discountValue }}</div>
      <span :class="['badge', promotion.status === 'Active' ? 'badge-success' : 'badge-warning', 'mt-2']">{{ promotion.status }}</span>
    </div>

    <div class="admin-stats mb-6">
      <div class="stat-card">
        <div class="stat-header"><div class="stat-icon purple"><i class="fas fa-shopping-cart"></i></div></div>
        <div class="stat-value">{{ promotion.orders }}</div>
        <div class="stat-label">Orders</div>
      </div>
      <div class="stat-card">
        <div class="stat-header"><div class="stat-icon green"><i class="fas fa-dollar-sign"></i></div></div>
        <div class="stat-value">{{ promotion.revenue }}</div>
        <div class="stat-label">Revenue</div>
      </div>
      <div class="stat-card">
        <div class="stat-header"><div class="stat-icon orange"><i class="fas fa-tag"></i></div></div>
        <div class="stat-value">{{ promotion.savings }}</div>
        <div class="stat-label">Total Savings</div>
      </div>
      <div class="stat-card">
        <div class="stat-header"><div class="stat-icon pink"><i class="fas fa-clock"></i></div></div>
        <div class="stat-value">{{ promotion.daysRemaining }}</div>
        <div class="stat-label">Days Left</div>
      </div>
    </div>

    <div class="grid lg:grid-cols-3 gap-6">
      <div class="lg:col-span-2">
        <div class="card">
          <div class="card-header"><h3 class="card-title">Promotion Details</h3></div>
          <div class="card-body">
            <div class="info-grid">
              <div class="info-item">
                <div class="info-label">Promotion Type</div>
                <div class="info-value">{{ promotion.type }}</div>
              </div>
              <div class="info-item">
                <div class="info-label">Discount Value</div>
                <div class="info-value">{{ promotion.discountValue }}</div>
              </div>
              <div class="info-item">
                <div class="info-label">Min. Order Amount</div>
                <div class="info-value">{{ promotion.minOrder }}</div>
              </div>
              <div class="info-item">
                <div class="info-label">Max. Discount</div>
                <div class="info-value">{{ promotion.maxDiscount }}</div>
              </div>
              <div class="info-item">
                <div class="info-label">Start Date</div>
                <div class="info-value">{{ promotion.startDate }}</div>
              </div>
              <div class="info-item">
                <div class="info-label">End Date</div>
                <div class="info-value">{{ promotion.endDate }}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="space-y-6">
        <div class="card">
          <div class="card-header"><h3 class="card-title">Applies To</h3></div>
          <div class="card-body space-y-3 text-sm">
            <div class="flex justify-between"><span class="text-secondary">Target:</span><span>{{ promotion.appliesTo }}</span></div>
            <div class="flex justify-between"><span class="text-secondary">Categories:</span><span>{{ promotion.categories }}</span></div>
            <div class="flex justify-between"><span class="text-secondary">Eligibility:</span><span>{{ promotion.eligibility }}</span></div>
          </div>
        </div>

        <div class="card">
          <div class="card-body space-y-3">
            <NuxtLink :to="`/admin/promotions/${id}/edit`" class="btn btn-primary w-full"><i class="fas fa-edit"></i> Edit Promotion</NuxtLink>
            <NuxtLink to="/admin/promotions" class="btn btn-secondary w-full"><i class="fas fa-arrow-left"></i> Back to Promotions</NuxtLink>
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

const promotion = ref({
  name: 'Summer Flash Sale',
  type: 'Percentage Discount',
  discountValue: '20% OFF',
  status: 'Active',
  minOrder: '$50.00',
  maxDiscount: '$100.00',
  startDate: 'Jun 01, 2024',
  endDate: 'Aug 31, 2024',
  appliesTo: 'Specific Categories',
  categories: 'Fashion, Electronics',
  eligibility: 'All Customers',
  orders: '1,234',
  revenue: '$89,456',
  savings: '$17,891',
  daysRemaining: '45'
})
</script>

<style scoped>
.promotion-banner { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 2rem; border-radius: var(--radius-lg); color: white; text-align: center; }
.discount-value { font-size: 2rem; font-weight: 800; margin-top: 0.5rem; }
.info-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1.5rem; }
.info-item { padding: 1rem; background: var(--bg-secondary); border-radius: var(--radius); }
.info-label { font-size: 0.75rem; color: var(--text-secondary); text-transform: uppercase; margin-bottom: 0.25rem; }
.info-value { font-size: 1rem; font-weight: 600; }
</style>
