// Set VITE_API_BASE_URL in .env to point the app at your API.
// This default matches the local backend from the provided OpenAPI spec.
const configuredBaseUrl = import.meta.env.VITE_API_BASE_URL || '/api'

export const apiConfig = {
  baseUrl: configuredBaseUrl.replace(/\/+$/, ''),
  endpoints: {
    login: '/auth/login',
    logout: '/auth/logout',
    currentUser: '/auth/me',
    mr: '/mr',
  },
}
