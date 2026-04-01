<template>
  <NuxtLayout name="admin">
    <div class="flex items-center gap-2 mb-6">
      <NuxtLink to="/admin/orders" class="btn btn-ghost btn-sm"><i class="fas fa-arrow-left"></i></NuxtLink>
      <span class="text-secondary">Back to Orders</span>
    </div>

    <form @submit.prevent="updateOrder">
      <div class="grid lg:grid-cols-3 gap-6">
        <div class="lg:col-span-2">
          <div class="card mb-6">
            <div class="card-header"><h3 class="card-title">Order Information</h3></div>
            <div class="card-body space-y-4">
              <div class="grid md:grid-cols-2 gap-4">
                <div class="form-group"><label class="form-label">Order Number</label><input v-model="form.orderNumber" class="form-input" readonly></div>
                <div class="form-group"><label class="form-label">Customer</label><input v-model="form.customer" class="form-input" readonly></div>
              </div>
              <div class="grid md:grid-cols-2 gap-4">
                <div class="form-group"><label class="form-label">Payment Status</label><select v-model="form.paymentStatus" class="form-input"><option>Paid</option><option>Pending</option><option>Refunded</option></select></div>
                <div class="form-group"><label class="form-label">Order Status</label><select v-model="form.orderStatus" class="form-input"><option>Processing</option><option>Shipped</option><option>Delivered</option><option>Cancelled</option></select></div>
              </div>
              <div class="form-group"><label class="form-label">Internal Note</label><textarea v-model="form.note" class="form-input" rows="3"></textarea></div>
            </div>
          </div>

          <div class="card mb-6">
            <div class="card-header"><h3 class="card-title">Shipping Information</h3></div>
            <div class="card-body space-y-4">
              <div class="form-group"><label class="form-label">Tracking Number</label><input v-model="form.trackingNumber" class="form-input" placeholder="Enter tracking number"></div>
              <div class="form-group"><label class="form-label">Carrier</label><select v-model="form.carrier" class="form-input"><option>FedEx</option><option>UPS</option><option>USPS</option><option>DHL</option></select></div>
            </div>
          </div>

          <div class="card">
            <div class="card-header"><h3 class="card-title">Shipping Address</h3></div>
            <div class="card-body space-y-4">
              <div class="form-group"><label class="form-label">Recipient</label><input v-model="form.recipient" class="form-input"></div>
              <div class="form-group"><label class="form-label">Address</label><textarea v-model="form.address" class="form-input" rows="2"></textarea></div>
              <div class="grid md:grid-cols-3 gap-4">
                <div class="form-group"><label class="form-label">City</label><input v-model="form.city" class="form-input"></div>
                <div class="form-group"><label class="form-label">State</label><input v-model="form.state" class="form-input"></div>
                <div class="form-group"><label class="form-label">Zip</label><input v-model="form.zip" class="form-input"></div>
              </div>
            </div>
          </div>
        </div>

        <div class="lg:col-span-1">
          <div class="card mb-6">
            <div class="card-header"><h3 class="card-title">Order Summary</h3></div>
            <div class="card-body space-y-3 text-sm">
              <div class="flex justify-between"><span class="text-secondary">Subtotal:</span><span>$349.98</span></div>
              <div class="flex justify-between"><span class="text-secondary">Shipping:</span><span>$9.99</span></div>
              <div class="flex justify-between"><span class="text-secondary">Tax:</span><span>$28.00</span></div>
              <hr>
              <div class="flex justify-between font-semibold"><span>Total:</span><span>$387.97</span></div>
            </div>
          </div>

          <div class="flex flex-col gap-3">
            <button type="submit" class="btn btn-primary btn-lg w-full"><i class="fas fa-save"></i> Update Order</button>
            <button type="button" class="btn btn-ghost w-full text-error"><i class="fas fa-times"></i> Cancel Order</button>
            <NuxtLink to="/admin/orders" class="btn btn-secondary w-full">Back</NuxtLink>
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
  orderNumber: '#ORD-2024-1234',
  customer: 'John Smith',
  paymentStatus: 'Paid',
  orderStatus: 'Processing',
  note: '',
  trackingNumber: '',
  carrier: 'FedEx',
  recipient: 'John Smith',
  address: '123 Main Street, Apt 4B',
  city: 'New York',
  state: 'NY',
  zip: '10001'
})

const updateOrder = () => {
  console.log('Updating order:', id, form.value)
}
</script>
