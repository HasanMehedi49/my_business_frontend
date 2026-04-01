<template>
  <NuxtLayout name="admin">
    <div class="flex items-center gap-2 mb-6">
      <NuxtLink to="/admin/orders" class="btn btn-ghost btn-sm"><i class="fas fa-arrow-left"></i></NuxtLink>
      <span class="text-secondary">Back to Orders</span>
    </div>

    <form @submit.prevent="saveOrder">
      <div class="grid lg:grid-cols-3 gap-6">
        <div class="lg:col-span-2">
          <div class="card mb-6">
            <div class="card-header"><h3 class="card-title">Order Information</h3></div>
            <div class="card-body space-y-4">
              <div class="grid md:grid-cols-2 gap-4">
                <div class="form-group"><label class="form-label">Order Number *</label><input v-model="form.orderNumber" class="form-input" required placeholder="#12401"></div>
                <div class="form-group"><label class="form-label">Customer *</label><select v-model="form.customer" class="form-input" required><option>John Smith (#C001)</option><option>Sarah Johnson (#C002)</option><option>Emily Davis (#C005)</option></select></div>
              </div>
              <div class="grid md:grid-cols-2 gap-4">
                <div class="form-group"><label class="form-label">Payment Status</label><select v-model="form.paymentStatus" class="form-input"><option>Paid</option><option>Pending</option><option>Refunded</option></select></div>
                <div class="form-group"><label class="form-label">Order Status</label><select v-model="form.orderStatus" class="form-input"><option>Processing</option><option>Shipped</option><option>Delivered</option><option>Cancelled</option></select></div>
              </div>
              <div class="form-group"><label class="form-label">Internal Note</label><textarea v-model="form.note" class="form-input" rows="3" placeholder="Optional note for fulfillment team"></textarea></div>
            </div>
          </div>

          <div class="card">
            <div class="card-header"><h3 class="card-title">Shipping Address</h3></div>
            <div class="card-body space-y-4">
              <div class="form-group"><label class="form-label">Recipient *</label><input v-model="form.recipient" class="form-input" required placeholder="John Smith"></div>
              <div class="form-group"><label class="form-label">Address *</label><textarea v-model="form.address" class="form-input" rows="2" required placeholder="123 Main Street, Apt 4B"></textarea></div>
              <div class="grid md:grid-cols-3 gap-4">
                <div class="form-group"><label class="form-label">City</label><input v-model="form.city" class="form-input" placeholder="New York"></div>
                <div class="form-group"><label class="form-label">State</label><input v-model="form.state" class="form-input" placeholder="NY"></div>
                <div class="form-group"><label class="form-label">Zip</label><input v-model="form.zip" class="form-input" placeholder="10001"></div>
              </div>
            </div>
          </div>
        </div>

        <div class="lg:col-span-1">
          <div class="card">
            <div class="card-header"><h3 class="card-title">Order Summary</h3></div>
            <div class="card-body space-y-3">
              <div class="flex justify-between"><span class="text-secondary">Items</span><span>2</span></div>
              <div class="flex justify-between"><span class="text-secondary">Subtotal</span><span>$349.98</span></div>
              <div class="flex justify-between"><span class="text-secondary">Shipping</span><span>$9.99</span></div>
              <div class="flex justify-between"><span class="text-secondary">Tax</span><span>$28.00</span></div>
              <hr>
              <div class="flex justify-between"><span class="text-secondary">Total</span><span class="font-semibold text-lg">$387.97</span></div>
            </div>
          </div>
        </div>
      </div>

      <div class="flex items-center justify-between mt-6 pt-6" style="border-top: 1px solid var(--border-color);">
        <NuxtLink to="/admin/orders" class="btn btn-secondary"><i class="fas fa-arrow-left"></i> Back to Orders</NuxtLink>
        <div class="flex gap-3">
          <button type="button" class="btn btn-secondary">Save Draft</button>
          <button type="submit" class="btn btn-primary"><i class="fas fa-plus"></i> Create Order</button>
        </div>
      </div>
    </form>
  </NuxtLayout>
</template>

<script setup>
definePageMeta({ layout: false })

const form = ref({
  orderNumber: '',
  customer: 'John Smith (#C001)',
  paymentStatus: 'Paid',
  orderStatus: 'Processing',
  note: '',
  recipient: '',
  address: '',
  city: '',
  state: '',
  zip: ''
})

const saveOrder = () => {
  console.log('Saving order:', form.value)
}
</script>
