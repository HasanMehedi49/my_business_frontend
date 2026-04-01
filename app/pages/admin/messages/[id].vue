<template>
  <NuxtLayout name="admin">
    <div class="flex items-center gap-2 mb-6">
      <NuxtLink to="/admin/messages" class="btn btn-ghost btn-sm"><i class="fas fa-arrow-left"></i></NuxtLink>
      <span class="text-secondary">Back to Messages</span>
    </div>

    <div class="grid lg:grid-cols-3 gap-6">
      <div class="lg:col-span-2 space-y-6">
        <div class="card">
          <div class="card-body">
            <div class="flex items-center justify-between mb-4">
              <div class="flex items-center gap-3">
                <img :src="message.senderAvatar" :alt="message.senderName" style="width: 60px; height: 60px; border-radius: 50%; object-fit: cover;">
                <div>
                  <div class="font-semibold text-lg">{{ message.senderName }}</div>
                  <div class="text-sm text-secondary">{{ message.senderEmail }}</div>
                </div>
              </div>
              <div class="flex items-center gap-2">
                <button class="btn btn-ghost btn-icon" title="Star"><i class="far fa-star"></i></button>
                <button class="btn btn-ghost btn-icon" title="Archive"><i class="fas fa-archive"></i></button>
                <button class="btn btn-ghost btn-icon text-error" title="Delete"><i class="fas fa-trash"></i></button>
              </div>
            </div>
            <h2 class="text-xl font-semibold mb-2">{{ message.subject }}</h2>
            <div class="flex flex-wrap items-center gap-4 text-sm text-secondary">
              <span><i class="fas fa-clock"></i> {{ message.date }}</span>
              <span><i class="fas fa-tag"></i> {{ message.category }}</span>
              <span :class="['badge', message.status === 'Pending' ? 'badge-warning' : 'badge-success']">{{ message.status }}</span>
            </div>
          </div>
        </div>

        <div class="card">
          <div class="card-header"><h3 class="card-title">Conversation</h3></div>
          <div class="card-body">
            <div v-for="(msg, index) in conversation" :key="index" :class="['message-bubble', msg.type]">
              <div v-html="msg.content"></div>
              <div :class="['text-xs', msg.type === 'outgoing' ? '' : 'text-secondary', 'mt-3']" :style="msg.type === 'outgoing' ? 'opacity: 0.7;' : ''">{{ msg.time }}</div>
            </div>
          </div>
        </div>

        <div class="card">
          <div class="card-header"><h3 class="card-title">Reply</h3></div>
          <div class="card-body">
            <textarea v-model="reply" class="form-input mb-4" rows="4" placeholder="Type your reply..."></textarea>
            <div class="flex items-center justify-between">
              <div class="flex items-center gap-2">
                <button class="btn btn-ghost btn-icon"><i class="fas fa-paperclip"></i></button>
                <button class="btn btn-ghost btn-icon"><i class="fas fa-image"></i></button>
              </div>
              <button class="btn btn-primary" @click="sendReply"><i class="fas fa-paper-plane"></i> Send Reply</button>
            </div>
          </div>
        </div>
      </div>

      <div class="space-y-6">
        <div class="card">
          <div class="card-header"><h3 class="card-title">Customer Information</h3></div>
          <div class="card-body space-y-3 text-sm">
            <div class="flex justify-between"><span class="text-secondary">Name:</span><span>{{ message.senderName }}</span></div>
            <div class="flex justify-between"><span class="text-secondary">Email:</span><span>{{ message.senderEmail }}</span></div>
            <div class="flex justify-between"><span class="text-secondary">Phone:</span><span>{{ message.phone }}</span></div>
            <div class="flex justify-between"><span class="text-secondary">Orders:</span><span>{{ message.orders }}</span></div>
            <div class="flex justify-between"><span class="text-secondary">Total Spent:</span><span>{{ message.totalSpent }}</span></div>
            <hr>
            <NuxtLink to="/admin/customers/1" class="btn btn-secondary btn-sm w-full">View Customer Profile</NuxtLink>
          </div>
        </div>

        <div class="card">
          <div class="card-header"><h3 class="card-title">Related Order</h3></div>
          <div class="card-body space-y-3 text-sm">
            <div class="flex justify-between"><span class="text-secondary">Order ID:</span><span>{{ message.relatedOrder.id }}</span></div>
            <div class="flex justify-between"><span class="text-secondary">Date:</span><span>{{ message.relatedOrder.date }}</span></div>
            <div class="flex justify-between"><span class="text-secondary">Amount:</span><span>{{ message.relatedOrder.amount }}</span></div>
            <div class="flex justify-between"><span class="text-secondary">Status:</span><span class="badge badge-warning">{{ message.relatedOrder.status }}</span></div>
            <hr>
            <NuxtLink to="/admin/orders/1" class="btn btn-secondary btn-sm w-full">View Order Details</NuxtLink>
          </div>
        </div>

        <div class="card">
          <div class="card-header"><h3 class="card-title">Actions</h3></div>
          <div class="card-body space-y-3">
            <button class="btn btn-success w-full"><i class="fas fa-check"></i> Mark as Resolved</button>
            <button class="btn btn-secondary w-full"><i class="fas fa-user-tag"></i> Assign to Agent</button>
            <button class="btn btn-secondary w-full"><i class="fas fa-tag"></i> Add Tags</button>
            <button class="btn btn-ghost w-full"><i class="fas fa-archive"></i> Archive</button>
          </div>
        </div>

        <div class="card">
          <div class="card-header"><h3 class="card-title">Tags</h3></div>
          <div class="card-body">
            <div class="flex flex-wrap gap-2">
              <span class="badge badge-secondary">Order Issue</span>
              <span class="badge badge-secondary">Delivery</span>
              <span class="badge badge-secondary">Express</span>
              <button class="badge" style="background: var(--bg-secondary); border: 1px dashed var(--border-color);"><i class="fas fa-plus"></i></button>
            </div>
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

const reply = ref('')

const message = ref({
  senderName: 'Sarah Johnson',
  senderEmail: 'sarah.johnson@email.com',
  senderAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
  subject: 'Order #12456 - Delivery Issue',
  date: 'Mar 30, 2024 at 10:45 AM',
  category: 'Order Issue',
  status: 'Pending',
  phone: '+1 234 567 890',
  orders: '12',
  totalSpent: '$1,245.00',
  relatedOrder: {
    id: '#12456',
    date: 'Mar 25, 2024',
    amount: '$199.99',
    status: 'In Transit'
  }
})

const conversation = ref([
  {
    type: 'incoming',
    content: `<p>Hi,</p><p class="mt-2">I placed an order (#12456) on March 25th and selected express shipping. It's been 5 days now and I still haven't received my package.</p><p class="mt-2">The tracking shows it's still in transit. Can you please help me locate my order?</p><p class="mt-2">Thanks,<br>Sarah</p>`,
    time: 'Mar 30, 2024 at 10:45 AM'
  },
  {
    type: 'outgoing',
    content: `<p>Hi Sarah,</p><p class="mt-2">Thank you for reaching out. I'm sorry to hear about the delay with your order.</p><p class="mt-2">I've checked the tracking and it appears your package is currently at the local distribution center. It should be delivered within the next 24 hours.</p><p class="mt-2">I've also added a 15% discount code (SORRY15) for your next order as an apology for the inconvenience.</p><p class="mt-2">Best regards,<br>Support Team</p>`,
    time: 'Mar 30, 2024 at 11:15 AM'
  },
  {
    type: 'incoming',
    content: `<p>Thank you so much for the quick response and the discount code! I really appreciate it.</p><p class="mt-2">I'll keep an eye out for the delivery.</p>`,
    time: 'Mar 30, 2024 at 11:30 AM'
  }
])

const sendReply = () => {
  if (reply.value.trim()) {
    console.log('Sending reply:', reply.value)
    reply.value = ''
  }
}
</script>

<style scoped>
.message-bubble { max-width: 80%; padding: 1rem; border-radius: var(--radius-lg); margin-bottom: 1rem; }
.message-bubble.incoming { background: var(--bg-secondary); border-bottom-left-radius: 4px; }
.message-bubble.outgoing { background: var(--primary); color: white; margin-left: auto; border-bottom-right-radius: 4px; }
</style>
