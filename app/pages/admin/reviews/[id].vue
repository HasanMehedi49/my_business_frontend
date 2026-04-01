<template>
  <NuxtLayout name="admin">
    <div class="flex flex-wrap items-center justify-between gap-4 mb-6">
      <div class="flex items-center gap-2 text-sm">
        <NuxtLink to="/admin/reviews" class="text-secondary hover:text-primary">Reviews</NuxtLink>
        <i class="fas fa-chevron-right text-secondary" style="font-size: 0.75rem;"></i>
        <span>Review #{{ id }}</span>
      </div>
      <div class="flex gap-2">
        <NuxtLink :to="`/admin/reviews/${id}/edit`" class="btn btn-secondary"><i class="fas fa-edit"></i> Edit</NuxtLink>
        <button class="btn btn-error"><i class="fas fa-trash"></i> Delete</button>
      </div>
    </div>

    <div class="grid lg:grid-cols-3 gap-6">
      <div class="lg:col-span-2">
        <div class="card mb-6">
          <div class="card-header">
            <h3 class="card-title">Review Details</h3>
            <span :class="['badge', review.status === 'Approved' ? 'badge-success' : 'badge-warning']">{{ review.status }}</span>
          </div>
          <div class="card-body">
            <div class="flex items-center gap-4 mb-4">
              <img :src="review.productImage" :alt="review.productName" class="product-thumb">
              <div>
                <h4 class="font-semibold">{{ review.productName }}</h4>
                <div class="flex items-center gap-1 text-warning">
                  <i v-for="i in 5" :key="i" :class="['fas', i <= review.rating ? 'fa-star' : 'fa-star text-secondary']"></i>
                </div>
              </div>
            </div>
            <h3 class="text-lg font-semibold mb-2">{{ review.title }}</h3>
            <p class="text-secondary mb-4">{{ review.content }}</p>
            <div class="flex items-center gap-4 text-sm text-secondary">
              <span><i class="fas fa-calendar"></i> {{ review.date }}</span>
              <span v-if="review.verified" class="badge badge-success"><i class="fas fa-check"></i> Verified Purchase</span>
            </div>
          </div>
        </div>

        <div class="card" v-if="review.reply">
          <div class="card-header"><h3 class="card-title">Admin Reply</h3></div>
          <div class="card-body">
            <p class="text-secondary">{{ review.reply }}</p>
            <p class="text-sm text-secondary mt-2">Replied on {{ review.replyDate }}</p>
          </div>
        </div>

        <div class="card" v-else>
          <div class="card-header"><h3 class="card-title">Reply to Review</h3></div>
          <div class="card-body">
            <textarea v-model="replyText" class="form-input mb-4" rows="4" placeholder="Type your reply..."></textarea>
            <button class="btn btn-primary" @click="submitReply"><i class="fas fa-reply"></i> Submit Reply</button>
          </div>
        </div>
      </div>

      <div class="space-y-6">
        <div class="card">
          <div class="card-header"><h3 class="card-title">Reviewer</h3></div>
          <div class="card-body">
            <div class="flex items-center gap-3 mb-4">
              <img :src="review.customerAvatar" :alt="review.customerName" style="width: 50px; height: 50px; border-radius: 50%;">
              <div>
                <div class="font-semibold">{{ review.customerName }}</div>
                <div class="text-sm text-secondary">{{ review.customerEmail }}</div>
              </div>
            </div>
            <div class="space-y-2 text-sm">
              <div class="flex justify-between"><span class="text-secondary">Total Reviews:</span><span>{{ review.customerReviews }}</span></div>
              <div class="flex justify-between"><span class="text-secondary">Total Orders:</span><span>{{ review.customerOrders }}</span></div>
            </div>
          </div>
        </div>

        <div class="card">
          <div class="card-header"><h3 class="card-title">Actions</h3></div>
          <div class="card-body space-y-3">
            <button v-if="review.status === 'Pending'" class="btn btn-success w-full"><i class="fas fa-check"></i> Approve</button>
            <button v-if="review.status === 'Approved'" class="btn btn-warning w-full"><i class="fas fa-pause"></i> Unapprove</button>
            <button class="btn btn-error w-full"><i class="fas fa-trash"></i> Delete Review</button>
          </div>
        </div>

        <div class="card">
          <div class="card-body space-y-3">
            <NuxtLink :to="`/admin/reviews/${id}/edit`" class="btn btn-primary w-full"><i class="fas fa-edit"></i> Edit Review</NuxtLink>
            <NuxtLink to="/admin/reviews" class="btn btn-secondary w-full"><i class="fas fa-arrow-left"></i> Back to Reviews</NuxtLink>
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

const replyText = ref('')

const review = ref({
  productName: 'Premium Smart Watch Pro Max',
  productImage: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=100&h=100&fit=crop',
  rating: 5,
  title: 'Excellent product, highly recommend!',
  content: 'This smart watch exceeded my expectations. The battery life is amazing, and the health tracking features are incredibly accurate. The build quality is premium and it looks great on my wrist. Definitely worth the price!',
  date: 'Mar 28, 2024',
  status: 'Approved',
  verified: true,
  customerName: 'John Smith',
  customerEmail: 'john.smith@email.com',
  customerAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
  customerReviews: '12',
  customerOrders: '24',
  reply: null,
  replyDate: null
})

const submitReply = () => {
  if (replyText.value.trim()) {
    console.log('Submitting reply:', replyText.value)
    review.value.reply = replyText.value
    review.value.replyDate = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
    replyText.value = ''
  }
}
</script>

<style scoped>
.product-thumb { width: 80px; height: 80px; border-radius: var(--radius); object-fit: cover; }
</style>
