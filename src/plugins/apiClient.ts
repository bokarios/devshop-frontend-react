import axios from "axios"

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: {
    "Content-type": "multipart/form, application/json",
    Accept: "application/json",
  },
})

export default apiClient
