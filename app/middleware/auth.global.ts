/**
 * Auth Middleware - Protects routes that require authentication
 * Redirects to /login if not authenticated
 */
export default defineNuxtRouteMiddleware(async (to, from) => {
  // Skip middleware on server
  if (import.meta.server) return

  // Only protect /admin routes
  if (!to.path.startsWith('/admin')) return

  const { initAuth, isAuthenticated } = useAuth()

  // Initialize auth state
  await initAuth()

  // Redirect to login if not authenticated
  if (!isAuthenticated.value) {
    return navigateTo('/login')
  }
})
