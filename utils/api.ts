import axios from 'axios'
import useBoundStore from '../store/store'

const DEV = process.env.EXPO_PUBLIC_API_URL_DEV

axios.defaults.baseURL = DEV
// axios.defaults.withCredentials = true

const API = axios.create({
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
})

API.interceptors.request.use(
  async (config) => {
    config.headers.Authorization =
      'Bearer ' + useBoundStore.getState().user.token
    return config
  },
  (error) => {
    return Promise.reject(error)
  },
)

export default API
