/**
 * Guest Middleware - For pages that should only be accessible to guests
 * Redirects to /admin if already authenticated
 */
export default defineNuxtRouteMiddleware(async (to, from) => {
  // Skip middleware on server
  if (import.meta.server) return

  const { initAuth, isAuthenticated } = useAuth()

  // Initialize auth state
  await initAuth()

  // Redirect to admin if already authenticated
  if (isAuthenticated.value) {
    return navigateTo('/admin')
  }
})
