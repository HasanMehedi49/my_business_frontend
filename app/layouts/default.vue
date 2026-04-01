<template>
  <div class="min-h-screen bg-gray-100">
    <!-- Admin Navigation -->
    <nav class="bg-white shadow-sm border-b">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between h-16">
          <div class="flex items-center">
            <NuxtLink to="/admin" class="text-xl font-bold text-blue-600">Admin Panel</NuxtLink>
            <div class="ml-10 flex space-x-4">
              <NuxtLink
                to="/admin"
                class="px-3 py-2 rounded-md text-sm font-medium"
                :class="route.path === '/admin' ? 'bg-blue-100 text-blue-700' : 'text-gray-600 hover:text-gray-900'"
              >
                Dashboard
              </NuxtLink>
              <NuxtLink
                to="/admin/profile"
                class="px-3 py-2 rounded-md text-sm font-medium"
                :class="route.path === '/admin/profile' ? 'bg-blue-100 text-blue-700' : 'text-gray-600 hover:text-gray-900'"
              >
                Profile
              </NuxtLink>
              <NuxtLink
                to="/admin/users"
                class="px-3 py-2 rounded-md text-sm font-medium"
                :class="route.path === '/admin/users' ? 'bg-blue-100 text-blue-700' : 'text-gray-600 hover:text-gray-900'"
              >
                Users
              </NuxtLink>
            </div>
          </div>
          <div class="flex items-center space-x-4">
            <span v-if="user" class="text-sm text-gray-600">{{ user.name }}</span>
            <button
              @click="handleLogout"
              class="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-md hover:bg-red-700"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>

    <!-- Main Content -->
    <main class="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
      <slot />
    </main>
  </div>
</template>

<script setup lang="ts">
const route = useRoute()
const { user, logout } = useAuth()

const handleLogout = async () => {
  await logout()
}
</script>

<style>
.min-h-screen { min-height: 100vh; }
.bg-gray-100 { background-color: #f3f4f6; }
.bg-white { background-color: #fff; }
.bg-blue-100 { background-color: #dbeafe; }
.bg-red-600 { background-color: #dc2626; }
.hover\:bg-red-700:hover { background-color: #b91c1c; }
.shadow-sm { box-shadow: 0 1px 2px 0 rgba(0,0,0,0.05); }
.border-b { border-bottom: 1px solid #e5e7eb; }
.max-w-7xl { max-width: 80rem; }
.mx-auto { margin-left: auto; margin-right: auto; }
.px-4 { padding-left: 1rem; padding-right: 1rem; }
.py-2 { padding-top: 0.5rem; padding-bottom: 0.5rem; }
.py-6 { padding-top: 1.5rem; padding-bottom: 1.5rem; }
.px-3 { padding-left: 0.75rem; padding-right: 0.75rem; }
.flex { display: flex; }
.items-center { align-items: center; }
.justify-between { justify-content: space-between; }
.h-16 { height: 4rem; }
.ml-10 { margin-left: 2.5rem; }
.space-x-4 > * + * { margin-left: 1rem; }
.text-xl { font-size: 1.25rem; }
.text-sm { font-size: 0.875rem; }
.font-bold { font-weight: 700; }
.font-medium { font-weight: 500; }
.text-blue-600 { color: #2563eb; }
.text-blue-700 { color: #1d4ed8; }
.text-gray-600 { color: #4b5563; }
.text-gray-900 { color: #111827; }
.hover\:text-gray-900:hover { color: #111827; }
.text-white { color: #fff; }
.rounded-md { border-radius: 0.375rem; }
</style>
