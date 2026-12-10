import axios from 'axios'

// The backend URL lives only here (via env var). The backend itself has no link to the frontend.
export const API_URL = 'https://luxehaven-realty-backend-1.vercel.app/api'

const api = axios.create({ baseURL: API_URL, timeout: 25000 })

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('lh_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

export const errMsg = (e) => {
  if (e?.code === 'ERR_NETWORK') return 'Cannot reach the server. Please check your connection or API URL.'
  return e?.response?.data?.message || e?.message || 'Something went wrong'
}

export default api
