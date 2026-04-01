<template>
  <NuxtLayout name="admin">
    <div class="flex items-center gap-2 mb-6">
      <NuxtLink to="/admin/promotions" class="btn btn-ghost btn-sm"><i class="fas fa-arrow-left"></i></NuxtLink>
      <span class="text-secondary">Back to Promotions</span>
    </div>

    <form class="grid lg:grid-cols-3 gap-6" @submit.prevent="updatePromotion">
      <div class="lg:col-span-2 space-y-6">
        <div class="card">
          <div class="card-header"><h3 class="card-title">Promotion Details</h3></div>
          <div class="card-body space-y-4">
            <div class="form-group">
              <label class="form-label">Promotion Name *</label>
              <input type="text" v-model="form.name" class="form-input">
            </div>
            <div class="form-group">
              <label class="form-label">Description</label>
              <textarea v-model="form.description" class="form-input" rows="3"></textarea>
            </div>
            <div class="form-group">
              <label class="form-label">Promotion Type *</label>
              <select v-model="form.type" class="form-input">
                <option>Percentage Discount</option>
                <option>Fixed Amount Discount</option>
                <option>Buy X Get Y Free</option>
                <option>Free Shipping</option>
              </select>
            </div>
          </div>
        </div>

        <div class="card">
          <div class="card-header"><h3 class="card-title">Discount Settings</h3></div>
          <div class="card-body space-y-4">
            <div class="grid md:grid-cols-2 gap-4">
              <div class="form-group">
                <label class="form-label">Discount Value *</label>
                <input type="number" v-model="form.discountValue" class="form-input">
              </div>
              <div class="form-group">
                <label class="form-label">Maximum Discount</label>
                <input type="number" v-model="form.maxDiscount" class="form-input">
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="space-y-6">
        <div class="card">
          <div class="card-header"><h3 class="card-title">Statistics</h3></div>
          <div class="card-body space-y-3 text-sm">
            <div class="flex justify-between"><span class="text-secondary">Orders:</span><span class="font-semibold">1,234</span></div>
            <div class="flex justify-between"><span class="text-secondary">Revenue:</span><span class="font-semibold">$89,456</span></div>
            <div class="flex justify-between"><span class="text-secondary">Savings:</span><span class="font-semibold">$17,891</span></div>
          </div>
        </div>

        <div class="card">
          <div class="card-header"><h3 class="card-title">Schedule</h3></div>
          <div class="card-body space-y-4">
            <div class="form-group">
              <label class="form-label">Start Date *</label>
              <input type="datetime-local" v-model="form.startDate" class="form-input">
            </div>
            <div class="form-group">
              <label class="form-label">End Date *</label>
              <input type="datetime-local" v-model="form.endDate" class="form-input">
            </div>
          </div>
        </div>

        <div class="card">
          <div class="card-header"><h3 class="card-title">Status</h3></div>
          <div class="card-body">
            <select v-model="form.status" class="form-input">
              <option>Active</option>
              <option>Paused</option>
              <option>Scheduled</option>
              <option>Ended</option>
            </select>
          </div>
        </div>

        <div class="card">
          <div class="card-body space-y-3">
            <button type="submit" class="btn btn-primary w-full"><i class="fas fa-save"></i> Update Promotion</button>
            <button type="button" class="btn btn-ghost w-full text-error"><i class="fas fa-trash"></i> Delete Promotion</button>
            <NuxtLink to="/admin/promotions" class="btn btn-secondary w-full">Cancel</NuxtLink>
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
  name: 'Summer Flash Sale',
  description: 'Get 20% off on selected categories',
  type: 'Percentage Discount',
  discountValue: 20,
  maxDiscount: 100,
  startDate: '',
  endDate: '',
  status: 'Active'
})

const updatePromotion = () => {
  console.log('Updating promotion:', id, form.value)
}
</script>
