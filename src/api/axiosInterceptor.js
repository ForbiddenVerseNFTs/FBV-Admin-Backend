import axios from "axios"
import { getUserSession } from "src/utils/utils"

const timeout = 30 * 1000

export const axiosInstance = axios.create({
  baseURL: `${process.env.NEXT_PUBLIC_BACKEND_URL}`,
  timeout,
})
axiosInstance.interceptors.request.use((config) => {
  const userSession = getUserSession()
  if (userSession) {
    config.headers.Authorization = userSession.token
  }

  return config
})

axiosInstance.interceptors.response.use(
  (response) => response.data,
  (error) => {
    if (error.response && error.response.data) {
      if (error.response.data.message) {
        const { message } = error.response.data
        return Promise.reject(new Error(message))
      }
      return Promise.reject(error.response.data)
    }
    return Promise.reject(error)
  },
)
