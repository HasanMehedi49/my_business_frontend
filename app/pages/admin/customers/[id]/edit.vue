<template>
  <NuxtLayout name="admin">
    <div class="flex items-center gap-2 mb-6">
      <NuxtLink to="/admin/customers" class="btn btn-ghost btn-sm"><i class="fas fa-arrow-left"></i></NuxtLink>
      <span class="text-secondary">Back to Customers</span>
    </div>

    <form @submit.prevent="updateCustomer">
      <div class="grid lg:grid-cols-3 gap-6">
        <div class="lg:col-span-2">
          <div class="card mb-6">
            <div class="card-header"><h3 class="card-title">Basic Information</h3></div>
            <div class="card-body space-y-4">
              <div class="grid md:grid-cols-2 gap-4">
                <div class="form-group"><label class="form-label">First Name *</label><input v-model="form.firstName" class="form-input" required></div>
                <div class="form-group"><label class="form-label">Last Name *</label><input v-model="form.lastName" class="form-input" required></div>
              </div>
              <div class="grid md:grid-cols-2 gap-4">
                <div class="form-group"><label class="form-label">Email *</label><input type="email" v-model="form.email" class="form-input" required></div>
                <div class="form-group"><label class="form-label">Phone</label><input v-model="form.phone" class="form-input"></div>
              </div>
              <div class="form-group"><label class="form-label">Customer Type</label><select v-model="form.customerType" class="form-input"><option>Regular</option><option>VIP</option><option>Wholesale</option></select></div>
            </div>
          </div>

          <div class="card">
            <div class="card-header"><h3 class="card-title">Address</h3></div>
            <div class="card-body space-y-4">
              <div class="form-group"><label class="form-label">Street Address</label><textarea v-model="form.address" class="form-input" rows="2"></textarea></div>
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
            <div class="card-header"><h3 class="card-title">Statistics</h3></div>
            <div class="card-body space-y-3 text-sm">
              <div class="flex justify-between"><span class="text-secondary">Total Orders:</span><span class="font-semibold">24</span></div>
              <div class="flex justify-between"><span class="text-secondary">Total Spent:</span><span class="font-semibold">$2,456</span></div>
              <div class="flex justify-between"><span class="text-secondary">Joined:</span><span class="font-semibold">Jan 15, 2023</span></div>
            </div>
          </div>

          <div class="card mb-6">
            <div class="card-header"><h3 class="card-title">Account Settings</h3></div>
            <div class="card-body space-y-4">
              <div class="form-group"><label class="form-label">Status</label><select v-model="form.status" class="form-input"><option>Active</option><option>Pending</option><option>Inactive</option></select></div>
              <div class="form-group"><label class="flex items-center gap-2"><input type="checkbox" v-model="form.marketingEmails"><span>Marketing emails</span></label></div>
            </div>
          </div>

          <div class="card">
            <div class="card-body space-y-3">
              <button type="submit" class="btn btn-primary w-full"><i class="fas fa-save"></i> Update Customer</button>
              <button type="button" class="btn btn-ghost w-full text-error"><i class="fas fa-trash"></i> Delete Customer</button>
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
  firstName: 'John',
  lastName: 'Smith',
  email: 'john.smith@email.com',
  phone: '+1 (555) 123-4567',
  customerType: 'VIP',
  address: '123 Main Street, Apt 4B',
  city: 'New York',
  state: 'NY',
  zip: '10001',
  status: 'Active',
  marketingEmails: true
})

const updateCustomer = () => {
  console.log('Updating customer:', id, form.value)
}
</script>
