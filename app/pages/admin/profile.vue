<template>
  <div>
    <h1 class="text-2xl font-bold text-gray-900 mb-6">Profile Settings</h1>

    <div class="bg-white p-6 rounded-lg shadow max-w-2xl">
      <!-- Success Message -->
      <div v-if="successMessage" class="mb-4 p-4 bg-green-100 text-green-700 rounded-md">
        {{ successMessage }}
      </div>

      <!-- Error Message -->
      <div v-if="errorMessage" class="mb-4 p-4 bg-red-100 text-red-700 rounded-md">
        {{ errorMessage }}
      </div>

      <form @submit.prevent="updateProfile" class="space-y-6">
        <div>
          <label for="name" class="block text-sm font-medium text-gray-700">Name</label>
          <input
            id="name"
            v-model="form.name"
            type="text"
            required
            class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        <div>
          <label for="email" class="block text-sm font-medium text-gray-700">Email</label>
          <input
            id="email"
            v-model="form.email"
            type="email"
            required
            class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        <div class="flex justify-end">
          <button
            type="submit"
            :disabled="saving"
            class="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50"
          >
            {{ saving ? 'Saving...' : 'Save Changes' }}
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  middleware: 'auth',
})

const { user, initAuth } = useAuth()
const { put } = useApi()

const form = ref({
  name: '',
  email: '',
})

const saving = ref(false)
const successMessage = ref('')
const errorMessage = ref('')

// Initialize form with user data
watchEffect(() => {
  if (user.value) {
    form.value.name = user.value.name
    form.value.email = user.value.email
  }
})

const updateProfile = async () => {
  saving.value = true
  successMessage.value = ''
  errorMessage.value = ''

  try {
    await put('/user/profile', form.value)
    successMessage.value = 'Profile updated successfully!'
    await initAuth()
  } catch (error: any) {
    errorMessage.value = error.message || 'Failed to update profile. Please try again.'
  } finally {
    saving.value = false
  }
}
</script>

<style scoped>
.text-2xl { font-size: 1.5rem; }
.text-sm { font-size: 0.875rem; }
.font-bold { font-weight: 700; }
.font-medium { font-weight: 500; }
.text-gray-900 { color: #111827; }
.text-gray-700 { color: #374151; }
.text-green-700 { color: #15803d; }
.text-red-700 { color: #b91c1c; }
.text-white { color: #fff; }
.bg-white { background-color: #fff; }
.bg-green-100 { background-color: #dcfce7; }
.bg-red-100 { background-color: #fee2e2; }
.bg-blue-600 { background-color: #2563eb; }
.hover\:bg-blue-700:hover { background-color: #1d4ed8; }
.mb-6 { margin-bottom: 1.5rem; }
.mb-4 { margin-bottom: 1rem; }
.mt-1 { margin-top: 0.25rem; }
.p-4 { padding: 1rem; }
.p-6 { padding: 1.5rem; }
.px-3 { padding-left: 0.75rem; padding-right: 0.75rem; }
.px-4 { padding-left: 1rem; padding-right: 1rem; }
.py-2 { padding-top: 0.5rem; padding-bottom: 0.5rem; }
.rounded-lg { border-radius: 0.5rem; }
.rounded-md { border-radius: 0.375rem; }
.shadow { box-shadow: 0 1px 3px rgba(0,0,0,0.1); }
.max-w-2xl { max-width: 42rem; }
.block { display: block; }
.w-full { width: 100%; }
.border { border-width: 1px; }
.border-gray-300 { border-color: #d1d5db; }
.space-y-6 > * + * { margin-top: 1.5rem; }
.flex { display: flex; }
.justify-end { justify-content: flex-end; }
.disabled\:opacity-50:disabled { opacity: 0.5; }
</style>
