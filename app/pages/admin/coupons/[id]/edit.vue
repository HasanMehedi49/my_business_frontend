<template>
  <NuxtLayout name="admin">
    <div class="flex items-center gap-2 mb-6">
      <NuxtLink to="/admin/coupons" class="btn btn-ghost btn-sm"><i class="fas fa-arrow-left"></i></NuxtLink>
      <span class="text-secondary">Back to Coupons</span>
    </div>

    <form class="grid lg:grid-cols-3 gap-6" @submit.prevent="updateCoupon">
      <div class="lg:col-span-2 space-y-6">
        <div class="card">
          <div class="card-header"><h3 class="card-title">Coupon Details</h3></div>
          <div class="card-body space-y-4">
            <div class="form-group">
              <label class="form-label">Coupon Code *</label>
              <input type="text" v-model="form.code" class="form-input" style="text-transform: uppercase;">
            </div>
            <div class="form-group">
              <label class="form-label">Description</label>
              <input type="text" v-model="form.description" class="form-input">
            </div>
            <div class="grid md:grid-cols-2 gap-4">
              <div class="form-group">
                <label class="form-label">Discount Type *</label>
                <select v-model="form.discountType" class="form-input">
                  <option>Percentage</option>
                  <option>Fixed Amount</option>
                  <option>Free Shipping</option>
                </select>
              </div>
              <div class="form-group">
                <label class="form-label">Discount Value *</label>
                <input type="number" v-model="form.discountValue" class="form-input">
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
                <input type="number" v-model="form.totalLimit" class="form-input">
              </div>
              <div class="form-group">
                <label class="form-label">Per Customer Limit</label>
                <input type="number" v-model="form.perCustomerLimit" class="form-input">
              </div>
            </div>
            <div class="grid md:grid-cols-2 gap-4">
              <div class="form-group">
                <label class="form-label">Minimum Order Amount</label>
                <input type="number" v-model="form.minOrderAmount" class="form-input">
              </div>
              <div class="form-group">
                <label class="form-label">Maximum Discount</label>
                <input type="number" v-model="form.maxDiscount" class="form-input">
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
              <label class="flex items-center gap-2"><input type="checkbox" v-model="form.exclusiveCoupon"><span>Cannot be combined with other coupons</span></label>
            </div>
          </div>
        </div>
      </div>

      <div class="space-y-6">
        <div class="card">
          <div class="card-header"><h3 class="card-title">Statistics</h3></div>
          <div class="card-body space-y-3 text-sm">
            <div class="flex justify-between"><span class="text-secondary">Times Used:</span><span class="font-semibold">456</span></div>
            <div class="flex justify-between"><span class="text-secondary">Total Savings:</span><span class="font-semibold">$8,925</span></div>
            <div class="flex justify-between"><span class="text-secondary">Revenue:</span><span class="font-semibold">$35,700</span></div>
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
            <button type="submit" class="btn btn-primary w-full"><i class="fas fa-save"></i> Update Coupon</button>
            <button type="button" class="btn btn-ghost w-full text-error"><i class="fas fa-trash"></i> Delete Coupon</button>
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
  code: 'SUMMER25',
  description: '25% off your entire order',
  discountType: 'Percentage',
  discountValue: 25,
  totalLimit: 1000,
  perCustomerLimit: 1,
  minOrderAmount: 50,
  maxDiscount: 50,
  appliesTo: 'All Products',
  exclusiveCoupon: true,
  startDate: '',
  expiryDate: '',
  status: 'Active'
})

const updateCoupon = () => {
  console.log('Updating coupon:', id, form.value)
}
</script>
