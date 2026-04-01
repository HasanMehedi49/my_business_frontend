<template>
  <NuxtLayout name="admin">
    <div class="flex items-center gap-2 mb-6">
      <NuxtLink to="/admin/reviews" class="btn btn-ghost btn-sm"><i class="fas fa-arrow-left"></i></NuxtLink>
      <span class="text-secondary">Back to Reviews</span>
    </div>

    <form @submit.prevent="updateReview">
      <div class="grid lg:grid-cols-3 gap-6">
        <div class="lg:col-span-2">
          <div class="card">
            <div class="card-header"><h3 class="card-title">Review Content</h3></div>
            <div class="card-body space-y-4">
              <div class="grid md:grid-cols-2 gap-4">
                <div class="form-group"><label class="form-label">Customer</label><input v-model="form.customer" class="form-input" readonly></div>
                <div class="form-group"><label class="form-label">Product</label><input v-model="form.product" class="form-input" readonly></div>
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
              <div class="form-group"><label class="form-label">Title</label><input v-model="form.title" class="form-input"></div>
              <div class="form-group"><label class="form-label">Review *</label><textarea v-model="form.review" class="form-input" rows="5" required></textarea></div>
            </div>
          </div>
        </div>

        <div class="lg:col-span-1">
          <div class="card mb-6">
            <div class="card-header"><h3 class="card-title">Moderation</h3></div>
            <div class="card-body space-y-4">
              <div class="form-group"><label class="form-label">Status</label><select v-model="form.status" class="form-input"><option>Approved</option><option>Pending</option><option>Rejected</option></select></div>
              <div class="form-group"><label class="flex items-center gap-2"><input type="checkbox" v-model="form.verified"><span>Verified purchase</span></label></div>
              <div class="form-group"><label class="flex items-center gap-2"><input type="checkbox" v-model="form.featured"><span>Featured review</span></label></div>
            </div>
          </div>

          <div class="card">
            <div class="card-body space-y-3">
              <button type="submit" class="btn btn-primary w-full"><i class="fas fa-save"></i> Update Review</button>
              <button type="button" class="btn btn-ghost w-full text-error"><i class="fas fa-trash"></i> Delete Review</button>
              <NuxtLink to="/admin/reviews" class="btn btn-secondary w-full">Cancel</NuxtLink>
            </div>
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
  customer: 'John Smith',
  product: 'Premium Smart Watch Pro Max',
  rating: '5',
  title: 'Excellent product, highly recommend!',
  review: 'This smart watch exceeded my expectations. The battery life is amazing, and the health tracking features are incredibly accurate.',
  status: 'Approved',
  verified: true,
  featured: false
})

const updateReview = () => {
  console.log('Updating review:', id, form.value)
}
</script>
