<template>
  <NuxtLayout name="admin">
    <div class="flex items-center gap-2 mb-6">
      <NuxtLink to="/admin/promotions" class="btn btn-ghost btn-sm"><i class="fas fa-arrow-left"></i></NuxtLink>
      <span class="text-secondary">Back to Promotions</span>
    </div>

    <form class="grid lg:grid-cols-3 gap-6" @submit.prevent="savePromotion">
      <div class="lg:col-span-2 space-y-6">
        <div class="card">
          <div class="card-header"><h3 class="card-title">Promotion Details</h3></div>
          <div class="card-body space-y-4">
            <div class="form-group">
              <label class="form-label">Promotion Name *</label>
              <input type="text" v-model="form.name" class="form-input" placeholder="e.g., Summer Flash Sale">
            </div>
            <div class="form-group">
              <label class="form-label">Description</label>
              <textarea v-model="form.description" class="form-input" rows="3" placeholder="Describe this promotion..."></textarea>
            </div>
            <div class="form-group">
              <label class="form-label">Promotion Type *</label>
              <select v-model="form.type" class="form-input">
                <option>Percentage Discount</option>
                <option>Fixed Amount Discount</option>
                <option>Buy X Get Y Free</option>
                <option>Free Shipping</option>
                <option>Flash Sale</option>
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
                <div class="flex gap-2">
                  <input type="number" v-model="form.discountValue" class="form-input" placeholder="e.g., 20">
                  <select v-model="form.discountUnit" class="form-input" style="width: 100px;">
                    <option>%</option>
                    <option>$</option>
                  </select>
                </div>
              </div>
              <div class="form-group">
                <label class="form-label">Maximum Discount</label>
                <input type="number" v-model="form.maxDiscount" class="form-input" placeholder="e.g., $50 max">
              </div>
            </div>
            <div class="grid md:grid-cols-2 gap-4">
              <div class="form-group">
                <label class="form-label">Minimum Order Value</label>
                <input type="number" v-model="form.minOrder" class="form-input" placeholder="e.g., $50">
              </div>
              <div class="form-group">
                <label class="form-label">Usage Limit</label>
                <input type="number" v-model="form.usageLimit" class="form-input" placeholder="Unlimited">
              </div>
            </div>
          </div>
        </div>

        <div class="card">
          <div class="card-header"><h3 class="card-title">Apply To</h3></div>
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
              <label class="form-label">Select Categories</label>
              <div class="space-y-2">
                <label class="flex items-center gap-2"><input type="checkbox"><span>Fashion</span></label>
                <label class="flex items-center gap-2"><input type="checkbox"><span>Electronics</span></label>
                <label class="flex items-center gap-2"><input type="checkbox"><span>Beauty</span></label>
                <label class="flex items-center gap-2"><input type="checkbox"><span>Sports</span></label>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="space-y-6">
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
            <div class="form-group">
              <label class="flex items-center gap-2">
                <input type="checkbox" v-model="form.showCountdown">
                <span>Show countdown timer</span>
              </label>
            </div>
          </div>
        </div>

        <div class="card">
          <div class="card-header"><h3 class="card-title">Display Settings</h3></div>
          <div class="card-body space-y-4">
            <div class="form-group"><label class="flex items-center gap-2"><input type="checkbox" v-model="form.showOnHomepage" checked><span>Show on homepage</span></label></div>
            <div class="form-group"><label class="flex items-center gap-2"><input type="checkbox" v-model="form.showBadge" checked><span>Show sale badge on products</span></label></div>
          </div>
        </div>

        <div class="card">
          <div class="card-header"><h3 class="card-title">Status</h3></div>
          <div class="card-body">
            <select v-model="form.status" class="form-input">
              <option>Active</option>
              <option>Scheduled</option>
              <option>Draft</option>
              <option>Paused</option>
            </select>
          </div>
        </div>

        <div class="card">
          <div class="card-body space-y-3">
            <button type="submit" class="btn btn-primary w-full"><i class="fas fa-save"></i> Create Promotion</button>
            <button type="button" class="btn btn-secondary w-full">Save as Draft</button>
            <NuxtLink to="/admin/promotions" class="btn btn-ghost w-full">Cancel</NuxtLink>
          </div>
        </div>
      </div>
    </form>
  </NuxtLayout>
</template>

<script setup>
definePageMeta({ layout: false })

const form = ref({
  name: '',
  description: '',
  type: 'Percentage Discount',
  discountValue: '',
  discountUnit: '%',
  maxDiscount: '',
  minOrder: '',
  usageLimit: '',
  appliesTo: 'All Products',
  startDate: '',
  endDate: '',
  showCountdown: false,
  showOnHomepage: true,
  showBadge: true,
  status: 'Active'
})

const savePromotion = () => {
  console.log('Saving promotion:', form.value)
}
</script>
