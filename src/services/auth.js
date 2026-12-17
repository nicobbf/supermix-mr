import { apiConfig } from '../config/api'

const tokenKey = 'supermix.authToken'

export function getAuthToken() {
  return sessionStorage.getItem(tokenKey)
}

export function setAuthToken(token) {
  sessionStorage.setItem(tokenKey, token)
}

export function clearAuthToken() {
  sessionStorage.removeItem(tokenKey)
}

export async function apiRequest(path, { token, ...options } = {}) {
  let response

  try {
    response = await fetch(`${apiConfig.baseUrl}${path}`, {
      ...options,
      headers: {
        Accept: 'application/json',
        ...(options.body ? { 'Content-Type': 'application/json' } : {}),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...options.headers,
      },
    })
  } catch {
    throw new Error('Unable to reach the API. Check that the backend is running and the API URL is correct.')
  }

  const payload = await response.json().catch(() => null)

  if (!response.ok) {
    const error = new Error(payload?.message || `The request failed (${response.status}).`)
    error.status = response.status
    error.errors = payload?.errors || null
    throw error
  }

  return payload
}

export const authApi = {
  login(email, password) {
    return apiRequest(apiConfig.endpoints.login, {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    })
  },

  logout(token) {
    return apiRequest(apiConfig.endpoints.logout, {
      method: 'POST',
      token,
    })
  },

  currentUser(token) {
    return apiRequest(apiConfig.endpoints.currentUser, { token })
  },
}
