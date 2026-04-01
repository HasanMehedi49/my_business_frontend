<template>
  <NuxtLayout name="admin">
    <div class="flex flex-wrap items-center justify-between gap-4 mb-6">
      <div class="flex items-center gap-2 text-sm">
        <NuxtLink to="/admin/coupons" class="text-secondary hover:text-primary">Coupons</NuxtLink>
        <i class="fas fa-chevron-right text-secondary" style="font-size: 0.75rem;"></i>
        <span>{{ coupon.code }}</span>
      </div>
      <div class="flex gap-2">
        <NuxtLink :to="`/admin/coupons/${id}/edit`" class="btn btn-secondary"><i class="fas fa-edit"></i> Edit</NuxtLink>
        <button class="btn btn-error"><i class="fas fa-trash"></i> Delete</button>
      </div>
    </div>

    <div class="coupon-banner mb-6 text-center">
      <p style="opacity: 0.9; margin-bottom: 0.5rem;">Coupon Code</p>
      <div class="coupon-code-display">{{ coupon.code }}</div>
      <p style="margin-top: 1rem; font-size: 1.25rem;"><strong>{{ coupon.discountValue }}</strong> on your order</p>
      <span class="badge badge-success mt-2">{{ coupon.status }}</span>
    </div>

    <div class="admin-stats mb-6">
      <div class="stat-card">
        <div class="stat-header"><div class="stat-icon purple"><i class="fas fa-ticket-alt"></i></div></div>
        <div class="stat-value">{{ coupon.timesUsed }}</div>
        <div class="stat-label">Times Used</div>
      </div>
      <div class="stat-card">
        <div class="stat-header"><div class="stat-icon green"><i class="fas fa-dollar-sign"></i></div></div>
        <div class="stat-value">{{ coupon.totalSavings }}</div>
        <div class="stat-label">Total Savings</div>
      </div>
      <div class="stat-card">
        <div class="stat-header"><div class="stat-icon orange"><i class="fas fa-shopping-cart"></i></div></div>
        <div class="stat-value">{{ coupon.revenue }}</div>
        <div class="stat-label">Revenue Generated</div>
      </div>
      <div class="stat-card">
        <div class="stat-header"><div class="stat-icon pink"><i class="fas fa-chart-line"></i></div></div>
        <div class="stat-value">{{ coupon.roi }}</div>
        <div class="stat-label">ROI</div>
      </div>
    </div>

    <div class="card mb-6">
      <div class="card-body">
        <div class="flex items-center justify-between mb-2">
          <span class="font-semibold">Usage Limit</span>
          <span class="text-secondary">{{ coupon.used }} / {{ coupon.limit }} used</span>
        </div>
        <div class="usage-bar">
          <div class="usage-fill" :style="{ width: coupon.usagePercent + '%' }"></div>
        </div>
        <p class="text-sm text-secondary mt-2">{{ coupon.remaining }} remaining uses available</p>
      </div>
    </div>

    <div class="grid lg:grid-cols-2 gap-6">
      <div class="card">
        <div class="card-header"><h3 class="card-title">Coupon Details</h3></div>
        <div class="card-body">
          <div class="info-grid">
            <div class="info-item">
              <div class="info-label">Coupon Code</div>
              <div class="info-value">{{ coupon.code }}</div>
            </div>
            <div class="info-item">
              <div class="info-label">Discount Type</div>
              <div class="info-value">{{ coupon.discountType }}</div>
            </div>
            <div class="info-item">
              <div class="info-label">Discount Value</div>
              <div class="info-value">{{ coupon.discountValue }}</div>
            </div>
            <div class="info-item">
              <div class="info-label">Status</div>
              <div class="info-value"><span class="badge badge-success">{{ coupon.status }}</span></div>
            </div>
            <div class="info-item">
              <div class="info-label">Min. Order Amount</div>
              <div class="info-value">{{ coupon.minOrder }}</div>
            </div>
            <div class="info-item">
              <div class="info-label">Max. Discount</div>
              <div class="info-value">{{ coupon.maxDiscount }}</div>
            </div>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-header"><h3 class="card-title">Restrictions & Limits</h3></div>
        <div class="card-body">
          <div class="info-grid">
            <div class="info-item">
              <div class="info-label">Total Usage Limit</div>
              <div class="info-value">{{ coupon.limit }}</div>
            </div>
            <div class="info-item">
              <div class="info-label">Per User Limit</div>
              <div class="info-value">{{ coupon.perUserLimit }}</div>
            </div>
            <div class="info-item">
              <div class="info-label">Applicable To</div>
              <div class="info-value">{{ coupon.appliesTo }}</div>
            </div>
            <div class="info-item">
              <div class="info-label">Excluded Categories</div>
              <div class="info-value">{{ coupon.excludedCategories }}</div>
            </div>
            <div class="info-item">
              <div class="info-label">User Type</div>
              <div class="info-value">{{ coupon.userType }}</div>
            </div>
            <div class="info-item">
              <div class="info-label">Combine with Others</div>
              <div class="info-value">{{ coupon.canCombine }}</div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="card mt-6">
      <div class="card-header"><h3 class="card-title">Schedule & Meta</h3></div>
      <div class="card-body">
        <div class="info-grid">
          <div class="info-item">
            <div class="info-label">Start Date</div>
            <div class="info-value">{{ coupon.startDate }}</div>
          </div>
          <div class="info-item">
            <div class="info-label">End Date</div>
            <div class="info-value">{{ coupon.endDate }}</div>
          </div>
          <div class="info-item">
            <div class="info-label">Days Remaining</div>
            <div class="info-value">{{ coupon.daysRemaining }}</div>
          </div>
          <div class="info-item">
            <div class="info-label">Created</div>
            <div class="info-value">{{ coupon.created }}</div>
          </div>
          <div class="info-item">
            <div class="info-label">Created By</div>
            <div class="info-value">{{ coupon.createdBy }}</div>
          </div>
          <div class="info-item">
            <div class="info-label">Coupon ID</div>
            <div class="info-value">#CPN-{{ id }}</div>
          </div>
        </div>
      </div>
    </div>

    <div class="flex gap-4 mt-6">
      <NuxtLink to="/admin/coupons" class="btn btn-secondary"><i class="fas fa-arrow-left"></i> Back to Coupons</NuxtLink>
      <NuxtLink :to="`/admin/coupons/${id}/edit`" class="btn btn-primary"><i class="fas fa-edit"></i> Edit Coupon</NuxtLink>
    </div>
  </NuxtLayout>
</template>

<script setup>
definePageMeta({ layout: false })

const route = useRoute()
const id = route.params.id

const coupon = ref({
  code: 'SUMMER25',
  discountType: 'Percentage',
  discountValue: '25% OFF',
  status: 'Active',
  timesUsed: '456',
  totalSavings: '$8,925',
  revenue: '$35,700',
  roi: '4.5x',
  used: 456,
  limit: '1,000',
  usagePercent: 45.6,
  remaining: '544',
  minOrder: '$50.00',
  maxDiscount: '$50.00',
  perUserLimit: '1',
  appliesTo: 'All Products',
  excludedCategories: 'None',
  userType: 'All Users',
  canCombine: 'No',
  startDate: 'Jun 01, 2024 00:00',
  endDate: 'Aug 31, 2024 23:59',
  daysRemaining: '45 Days',
  created: 'May 20, 2024',
  createdBy: 'Admin'
})
</script>

<style scoped>
.coupon-banner { background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%); padding: 2rem; border-radius: var(--radius-lg); color: white; }
.coupon-code-display { background: rgba(255,255,255,0.2); padding: 1rem 2rem; border-radius: var(--radius); font-size: 2rem; font-weight: 800; letter-spacing: 4px; display: inline-block; border: 2px dashed rgba(255,255,255,0.5); }
.info-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1.5rem; }
.info-item { padding: 1rem; background: var(--bg-secondary); border-radius: var(--radius); }
.info-label { font-size: 0.75rem; color: var(--text-secondary); text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 0.25rem; }
.info-value { font-size: 1rem; font-weight: 600; color: var(--text-primary); }
.usage-bar { height: 8px; background: var(--bg-secondary); border-radius: 4px; overflow: hidden; }
.usage-fill { height: 100%; background: var(--gradient-primary); }
</style>
