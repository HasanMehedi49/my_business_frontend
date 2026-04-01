<template>
  <NuxtLayout name="admin">
    <div class="flex items-center gap-2 mb-6">
      <NuxtLink to="/admin/customers" class="btn btn-ghost btn-sm"><i class="fas fa-arrow-left"></i></NuxtLink>
      <span class="text-secondary">Back to Customers</span>
    </div>

    <form @submit.prevent="saveCustomer">
      <div class="grid lg:grid-cols-3 gap-6">
        <div class="lg:col-span-2">
          <div class="card mb-6">
            <div class="card-header"><h3 class="card-title">Basic Information</h3></div>
            <div class="card-body space-y-4">
              <div class="grid md:grid-cols-2 gap-4">
                <div class="form-group"><label class="form-label">First Name *</label><input v-model="form.firstName" class="form-input" required placeholder="John"></div>
                <div class="form-group"><label class="form-label">Last Name *</label><input v-model="form.lastName" class="form-input" required placeholder="Smith"></div>
              </div>
              <div class="grid md:grid-cols-2 gap-4">
                <div class="form-group"><label class="form-label">Email *</label><input type="email" v-model="form.email" class="form-input" required placeholder="john@email.com"></div>
                <div class="form-group"><label class="form-label">Phone</label><input v-model="form.phone" class="form-input" placeholder="+1 (555) 123-4567"></div>
              </div>
              <div class="form-group"><label class="form-label">Customer Type</label><select v-model="form.customerType" class="form-input"><option>Regular</option><option>VIP</option><option>Wholesale</option></select></div>
            </div>
          </div>

          <div class="card">
            <div class="card-header"><h3 class="card-title">Address</h3></div>
            <div class="card-body space-y-4">
              <div class="form-group"><label class="form-label">Street Address</label><textarea v-model="form.address" class="form-input" rows="2" placeholder="123 Main Street"></textarea></div>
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
            <div class="card-header"><h3 class="card-title">Account Settings</h3></div>
            <div class="card-body space-y-4">
              <div class="form-group"><label class="form-label">Status</label><select v-model="form.status" class="form-input"><option>Active</option><option>Pending</option><option>Inactive</option></select></div>
              <div class="form-group"><label class="flex items-center gap-2"><input type="checkbox" v-model="form.sendWelcomeEmail"><span>Send welcome email</span></label></div>
              <div class="form-group"><label class="flex items-center gap-2"><input type="checkbox" v-model="form.marketingEmails"><span>Enable marketing emails</span></label></div>
            </div>
          </div>
        </div>
      </div>

      <div class="flex items-center justify-between mt-6 pt-6" style="border-top: 1px solid var(--border-color);">
        <NuxtLink to="/admin/customers" class="btn btn-secondary"><i class="fas fa-arrow-left"></i> Back to Customers</NuxtLink>
        <div class="flex gap-3">
          <button type="button" class="btn btn-secondary">Save Draft</button>
          <button type="submit" class="btn btn-primary"><i class="fas fa-plus"></i> Create Customer</button>
        </div>
      </div>
    </form>
  </NuxtLayout>
</template>

<script setup>
definePageMeta({ layout: false })

const form = ref({
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  customerType: 'Regular',
  address: '',
  city: '',
  state: '',
  zip: '',
  status: 'Active',
  sendWelcomeEmail: true,
  marketingEmails: false
})

const saveCustomer = () => {
  console.log('Saving customer:', form.value)
}
</script>
