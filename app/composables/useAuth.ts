/**
 * Auth Composable - Manages authentication state with Sanctum tokens
 */

interface User {
  id: number
  name: string
  email: string
  email_verified_at: string | null
  created_at: string
  updated_at: string
}

// Global reactive state
const user = ref<User | null>(null)
const isAuthenticated = ref(false)
const isLoading = ref(true)

export const useAuth = () => {
  const { get, post, setToken, getToken, removeToken } = useApi()
  const router = useRouter()

  // Initialize auth state from token
  const initAuth = async () => {
    isLoading.value = true
    const token = getToken()

    if (token) {
      try {
        const response = await get('/user')
        user.value = response.user
        isAuthenticated.value = true
      } catch (error) {
        // Token invalid, clear it
        removeToken()
        user.value = null
        isAuthenticated.value = false
      }
    } else {
      user.value = null
      isAuthenticated.value = false
    }

    isLoading.value = false
  }

  // Login
  const login = async (email: string, password: string) => {
    const response = await post('/login', { email, password })
    setToken(response.token)
    user.value = response.user
    isAuthenticated.value = true
    return response
  }

  // Register
  const register = async (name: string, email: string, password: string, password_confirmation: string) => {
    const response = await post('/register', { name, email, password, password_confirmation })
    setToken(response.token)
    user.value = response.user
    isAuthenticated.value = true
    return response
  }

  // Logout
  const logout = async () => {
    try {
      await post('/logout')
    } catch (error) {
      // Ignore errors on logout
    }
    removeToken()
    user.value = null
    isAuthenticated.value = false
    router.push('/login')
  }

  // Forgot Password
  const forgotPassword = async (email: string) => {
    return await post('/forgot-password', { email })
  }

  // Reset Password
  const resetPassword = async (email: string, password: string, password_confirmation: string, token: string) => {
    return await post('/reset-password', { email, password, password_confirmation, token })
  }

  // Check if authenticated
  const checkAuth = () => {
    return !!getToken()
  }

  return {
    // State
    user: computed(() => user.value),
    isAuthenticated: computed(() => isAuthenticated.value),
    isLoading: computed(() => isLoading.value),

    // Methods
    initAuth,
    login,
    register,
    logout,
    forgotPassword,
    resetPassword,
    checkAuth,
  }
}
