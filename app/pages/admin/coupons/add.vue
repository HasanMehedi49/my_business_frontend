<template>
  <NuxtLayout name="admin">
    <div class="flex items-center gap-2 mb-6">
      <NuxtLink to="/admin/coupons" class="btn btn-ghost btn-sm"><i class="fas fa-arrow-left"></i></NuxtLink>
      <span class="text-secondary">Back to Coupons</span>
    </div>

    <form class="grid lg:grid-cols-3 gap-6" @submit.prevent="saveCoupon">
      <div class="lg:col-span-2 space-y-6">
        <div class="card">
          <div class="card-header"><h3 class="card-title">Coupon Details</h3></div>
          <div class="card-body space-y-4">
            <div class="form-group">
              <label class="form-label">Coupon Code *</label>
              <div class="flex gap-2">
                <input type="text" v-model="form.code" class="form-input" placeholder="e.g., SAVE20" style="text-transform: uppercase;">
                <button type="button" class="btn btn-secondary" @click="generateCode"><i class="fas fa-random"></i> Generate</button>
              </div>
              <span class="text-xs text-secondary">Customers will enter this code at checkout</span>
            </div>
            <div class="form-group">
              <label class="form-label">Description</label>
              <input type="text" v-model="form.description" class="form-input" placeholder="e.g., 20% off your entire order">
            </div>
            <div class="grid md:grid-cols-2 gap-4">
              <div class="form-group">
                <label class="form-label">Discount Type *</label>
                <select v-model="form.discountType" class="form-input">
                  <option>Percentage</option>
                  <option>Fixed Amount</option>
                  <option>Free Shipping</option>
                  <option>Buy X Get Y</option>
                </select>
              </div>
              <div class="form-group">
                <label class="form-label">Discount Value *</label>
                <div class="flex gap-2">
                  <input type="number" v-model="form.discountValue" class="form-input" placeholder="e.g., 20">
                  <span class="btn btn-secondary" style="pointer-events: none;">{{ form.discountType === 'Percentage' ? '%' : '$' }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="card">
          <div class="card-header"><h3 class="card-title">Usage Limits</h3></div>
          <div class="card-body space-y-4">
            <div class="grid md:grid-cols-2 gap-4">
              <div class="form-group">
                <label class="form-label">Total Usage Limit</label>
                <input type="number" v-model="form.totalLimit" class="form-input" placeholder="Unlimited">
                <span class="text-xs text-secondary">Leave empty for unlimited uses</span>
              </div>
              <div class="form-group">
                <label class="form-label">Per Customer Limit</label>
                <input type="number" v-model="form.perCustomerLimit" class="form-input">
              </div>
            </div>
            <div class="grid md:grid-cols-2 gap-4">
              <div class="form-group">
                <label class="form-label">Minimum Order Amount</label>
                <input type="number" v-model="form.minOrderAmount" class="form-input" placeholder="$0">
              </div>
              <div class="form-group">
                <label class="form-label">Maximum Discount</label>
                <input type="number" v-model="form.maxDiscount" class="form-input" placeholder="No limit">
              </div>
            </div>
          </div>
        </div>

        <div class="card">
          <div class="card-header"><h3 class="card-title">Restrictions</h3></div>
          <div class="card-body space-y-4">
            <div class="form-group">
              <label class="form-label">Applies To</label>
              <select v-model="form.appliesTo" class="form-input">
                <option>All Products</option>
                <option>Specific Categories</option>
                <option>Specific Products</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">Customer Eligibility</label>
              <select v-model="form.customerEligibility" class="form-input">
                <option>All Customers</option>
                <option>New Customers Only</option>
                <option>Returning Customers</option>
                <option>VIP Members</option>
              </select>
            </div>
            <div class="form-group">
              <label class="flex items-center gap-2"><input type="checkbox" v-model="form.exclusiveCoupon"><span>Cannot be combined with other coupons</span></label>
            </div>
            <div class="form-group">
              <label class="flex items-center gap-2"><input type="checkbox" v-model="form.excludeSaleItems"><span>Exclude sale items</span></label>
            </div>
          </div>
        </div>
      </div>

      <div class="space-y-6">
        <div class="card">
          <div class="card-header"><h3 class="card-title">Preview</h3></div>
          <div class="card-body">
            <div class="coupon-preview">
              <i class="fas fa-ticket-alt text-3xl mb-2"></i>
              <div class="coupon-preview-code">{{ form.code || 'CODE' }}</div>
              <p class="text-sm opacity-90">{{ form.description || 'Get discount on your order' }}</p>
            </div>
          </div>
        </div>

        <div class="card">
          <div class="card-header"><h3 class="card-title">Schedule</h3></div>
          <div class="card-body space-y-4">
            <div class="form-group">
              <label class="form-label">Start Date</label>
              <input type="datetime-local" v-model="form.startDate" class="form-input">
            </div>
            <div class="form-group">
              <label class="form-label">Expiry Date</label>
              <input type="datetime-local" v-model="form.expiryDate" class="form-input">
            </div>
            <div class="form-group">
              <label class="flex items-center gap-2"><input type="checkbox" v-model="form.noExpiry"><span>No expiry date</span></label>
            </div>
          </div>
        </div>

        <div class="card">
          <div class="card-header"><h3 class="card-title">Status</h3></div>
          <div class="card-body">
            <select v-model="form.status" class="form-input">
              <option>Active</option>
              <option>Disabled</option>
              <option>Scheduled</option>
            </select>
          </div>
        </div>

        <div class="card">
          <div class="card-body space-y-3">
            <button type="submit" class="btn btn-primary w-full"><i class="fas fa-save"></i> Create Coupon</button>
            <NuxtLink to="/admin/coupons" class="btn btn-ghost w-full">Cancel</NuxtLink>
          </div>
        </div>
      </div>
    </form>
  </NuxtLayout>
</template>

<script setup>
definePageMeta({ layout: false })

const form = ref({
  code: '',
  description: '',
  discountType: 'Percentage',
  discountValue: '',
  totalLimit: '',
  perCustomerLimit: 1,
  minOrderAmount: '',
  maxDiscount: '',
  appliesTo: 'All Products',
  customerEligibility: 'All Customers',
  exclusiveCoupon: false,
  excludeSaleItems: false,
  startDate: '',
  expiryDate: '',
  noExpiry: false,
  status: 'Active'
})

const generateCode = () => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
  let code = ''
  for (let i = 0; i < 8; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  form.value.code = code
}

const saveCoupon = () => {
  console.log('Saving coupon:', form.value)
}
</script>

<style scoped>
.coupon-preview { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 2rem; border-radius: var(--radius-lg); text-align: center; }
.coupon-preview-code { font-family: monospace; font-size: 1.5rem; font-weight: 800; background: rgba(255,255,255,0.2); padding: 0.75rem 1.5rem; border-radius: var(--radius); border: 2px dashed rgba(255,255,255,0.5); margin: 1rem 0; display: inline-block; }
</style>
