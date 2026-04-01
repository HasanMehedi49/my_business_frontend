<template>
  <NuxtLayout name="admin">
    <div class="flex items-center gap-2 text-sm mb-6">
      <NuxtLink to="/admin/flash-sales" class="text-secondary hover:text-primary">Flash Sales</NuxtLink>
      <i class="fas fa-chevron-right text-secondary" style="font-size: 0.75rem;"></i>
      <span>Edit</span>
    </div>

    <form @submit.prevent="updateFlashSale">
      <div class="grid lg:grid-cols-3 gap-6">
        <div class="lg:col-span-2">
          <div class="card mb-6">
            <div class="card-header"><h3 class="card-title">Flash Sale Details</h3></div>
            <div class="card-body space-y-4">
              <div class="form-group">
                <label class="form-label">Sale Name *</label>
                <input type="text" v-model="form.name" class="form-input">
              </div>
              <div class="form-group">
                <label class="form-label">Banner Text</label>
                <input type="text" v-model="form.bannerText" class="form-input">
              </div>
              <div class="grid md:grid-cols-2 gap-4">
                <div class="form-group">
                  <label class="form-label">Discount Type *</label>
                  <select v-model="form.discountType" class="form-input">
                    <option>Percentage</option>
                    <option>Fixed Amount</option>
                  </select>
                </div>
                <div class="form-group">
                  <label class="form-label">Discount Value *</label>
                  <input type="number" v-model="form.discountValue" class="form-input" min="0">
                </div>
              </div>
              <div class="grid md:grid-cols-2 gap-4">
                <div class="form-group">
                  <label class="form-label">Start Date & Time *</label>
                  <input type="datetime-local" v-model="form.startDate" class="form-input">
                </div>
                <div class="form-group">
                  <label class="form-label">End Date & Time *</label>
                  <input type="datetime-local" v-model="form.endDate" class="form-input">
                </div>
              </div>
            </div>
          </div>

          <div class="card">
            <div class="card-header"><h3 class="card-title">Statistics</h3></div>
            <div class="card-body">
              <div class="grid grid-cols-3 gap-4 text-center">
                <div class="p-4 bg-secondary rounded">
                  <div class="text-2xl font-bold">156</div>
                  <div class="text-sm text-secondary">Orders</div>
                </div>
                <div class="p-4 bg-secondary rounded">
                  <div class="text-2xl font-bold">$12,450</div>
                  <div class="text-sm text-secondary">Revenue</div>
                </div>
                <div class="p-4 bg-secondary rounded">
                  <div class="text-2xl font-bold">234</div>
                  <div class="text-sm text-secondary">Items Sold</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="lg:col-span-1">
          <div class="card mb-6">
            <div class="card-header"><h3 class="card-title">Settings</h3></div>
            <div class="card-body space-y-4">
              <div class="form-group">
                <label class="form-label">Status</label>
                <select v-model="form.status" class="form-input">
                  <option>Active</option>
                  <option>Paused</option>
                  <option>Ended</option>
                </select>
              </div>
              <div class="form-group">
                <label class="flex items-center gap-2">
                  <input type="checkbox" v-model="form.showBanner">
                  <span>Show on Frontend Banner</span>
                </label>
              </div>
              <div class="form-group">
                <label class="flex items-center gap-2">
                  <input type="checkbox" v-model="form.showCountdown">
                  <span>Show Countdown Timer</span>
                </label>
              </div>
            </div>
          </div>

          <div class="flex flex-col gap-3">
            <button type="submit" class="btn btn-primary btn-lg w-full"><i class="fas fa-save"></i> Update Flash Sale</button>
            <button type="button" class="btn btn-ghost w-full text-error"><i class="fas fa-trash"></i> Delete Sale</button>
            <NuxtLink to="/admin/flash-sales" class="btn btn-secondary w-full">Cancel</NuxtLink>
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
  bannerText: 'Up to 50% Off on Selected Items!',
  discountType: 'Percentage',
  discountValue: 50,
  startDate: '',
  endDate: '',
  status: 'Active',
  showBanner: true,
  showCountdown: true
})

const updateFlashSale = () => {
  console.log('Updating flash sale:', id, form.value)
}
</script>
