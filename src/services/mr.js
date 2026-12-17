import { apiConfig } from '../config/api'
import { apiRequest } from './auth'

export const mrApi = {
  list(token) {
    return apiRequest(apiConfig.endpoints.mr, { token })
  },

  create(token, payload) {
    return apiRequest(apiConfig.endpoints.mr, {
      method: 'POST',
      token,
      body: JSON.stringify(payload),
    })
  },

  view(token, mr) {
    return apiRequest(`${apiConfig.endpoints.mr}/${encodeURIComponent(mr)}`, { token })
  },
}
