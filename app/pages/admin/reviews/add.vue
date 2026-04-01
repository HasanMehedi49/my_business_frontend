<template>
  <NuxtLayout name="admin">
    <div class="flex items-center gap-2 mb-6">
      <NuxtLink to="/admin/reviews" class="btn btn-ghost btn-sm"><i class="fas fa-arrow-left"></i></NuxtLink>
      <span class="text-secondary">Back to Reviews</span>
    </div>

    <form @submit.prevent="saveReview">
      <div class="grid lg:grid-cols-3 gap-6">
        <div class="lg:col-span-2">
          <div class="card">
            <div class="card-header"><h3 class="card-title">Review Content</h3></div>
            <div class="card-body space-y-4">
              <div class="grid md:grid-cols-2 gap-4">
                <div class="form-group"><label class="form-label">Customer *</label><select v-model="form.customer" class="form-input" required><option>John Smith</option><option>Sarah Johnson</option><option>Emily Davis</option></select></div>
                <div class="form-group"><label class="form-label">Product *</label><select v-model="form.product" class="form-input" required><option>Premium Smart Watch Pro Max</option><option>Air Max Running Shoes</option><option>Wireless Headphones Pro</option></select></div>
              </div>
              <div class="form-group">
                <label class="form-label">Rating *</label>
                <select v-model="form.rating" class="form-input" required>
                  <option value="5">5 Stars</option>
                  <option value="4">4 Stars</option>
                  <option value="3">3 Stars</option>
                  <option value="2">2 Stars</option>
                  <option value="1">1 Star</option>
                </select>
              </div>
              <div class="form-group"><label class="form-label">Title</label><input v-model="form.title" class="form-input" placeholder="Excellent product"></div>
              <div class="form-group"><label class="form-label">Review *</label><textarea v-model="form.review" class="form-input" rows="5" required placeholder="Write review details..."></textarea></div>
            </div>
          </div>
        </div>

        <div class="lg:col-span-1">
          <div class="card">
            <div class="card-header"><h3 class="card-title">Moderation</h3></div>
            <div class="card-body space-y-4">
              <div class="form-group"><label class="form-label">Status</label><select v-model="form.status" class="form-input"><option>Approved</option><option>Pending</option><option>Rejected</option></select></div>
              <div class="form-group"><label class="flex items-center gap-2"><input type="checkbox" v-model="form.verified"><span>Mark as verified purchase</span></label></div>
              <div class="form-group"><label class="flex items-center gap-2"><input type="checkbox" v-model="form.notifyCustomer" checked><span>Notify customer</span></label></div>
            </div>
          </div>
        </div>
      </div>

      <div class="flex items-center justify-between mt-6 pt-6" style="border-top: 1px solid var(--border-color);">
        <NuxtLink to="/admin/reviews" class="btn btn-secondary"><i class="fas fa-arrow-left"></i> Back to Reviews</NuxtLink>
        <div class="flex gap-3">
          <button type="button" class="btn btn-secondary">Save Draft</button>
          <button type="submit" class="btn btn-primary"><i class="fas fa-plus"></i> Create Review</button>
        </div>
      </div>
    </form>
  </NuxtLayout>
</template>

<script setup>
definePageMeta({ layout: false })

const form = ref({
  customer: 'John Smith',
  product: 'Premium Smart Watch Pro Max',
  rating: '5',
  title: '',
  review: '',
  status: 'Approved',
  verified: false,
  notifyCustomer: true
})

const saveReview = () => {
  console.log('Saving review:', form.value)
}
</script>
