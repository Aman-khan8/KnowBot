import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_PUBLIC_URL,
  withCredentials: true, // send httpOnly cookie on every request
})

// Unwrap the backend ApiResponse error message instead of exposing raw Axios errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.message ||
      error.message ||
      'Something went wrong. Please try again.'
    return Promise.reject(new Error(message))
  },
)

export default api
