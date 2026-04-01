/**
 * API Composable - Handles all API calls to Laravel
 * Uses Sanctum token-based authentication
 */

const API_BASE = 'http://localhost:8000'

export const useApi = () => {
  // Get token from localStorage
  const getToken = (): string | null => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('auth_token')
    }
    return null
  }

  // Set token in localStorage
  const setToken = (token: string) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('auth_token', token)
    }
  }

  // Remove token from localStorage
  const removeToken = () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('auth_token')
    }
  }

  // Base fetch with auth header
  const apiFetch = async (
    endpoint: string,
    options: RequestInit = {}
  ): Promise<any> => {
    const url = `${API_BASE}/api${endpoint}`
    const token = getToken()

    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    }

    // Add auth header if token exists
    if (token) {
      headers['Authorization'] = `Bearer ${token}`
    }

    const response = await fetch(url, {
      ...options,
      headers: {
        ...headers,
        ...options.headers,
      },
    })

    // Handle 401 Unauthorized
    if (response.status === 401) {
      removeToken()
      throw new Error('Unauthorized')
    }

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.message || `API Error: ${response.status}`)
    }

    return data
  }

  // GET request
  const get = (endpoint: string) => apiFetch(endpoint, { method: 'GET' })

  // POST request
  const post = (endpoint: string, body?: any) =>
    apiFetch(endpoint, {
      method: 'POST',
      body: body ? JSON.stringify(body) : undefined,
    })

  // PUT request
  const put = (endpoint: string, body?: any) =>
    apiFetch(endpoint, {
      method: 'PUT',
      body: body ? JSON.stringify(body) : undefined,
    })

  // DELETE request
  const del = (endpoint: string) => apiFetch(endpoint, { method: 'DELETE' })

  return {
    get,
    post,
    put,
    del,
    setToken,
    getToken,
    removeToken,
  }
}
