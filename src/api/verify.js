import axios from 'axios'

const BASE_URL = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/+$/, '')

export function verifyDocument(token) {
  return axios.get(`${BASE_URL}/api/verify/${encodeURIComponent(token)}`)
}

