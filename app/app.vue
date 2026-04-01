<template>
  <div id="admin-app">
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>

<script setup>
// Check auth status on app mount
const { checkAuth } = useAuth()

onMounted(async () => {
  await checkAuth()
})
</script>
