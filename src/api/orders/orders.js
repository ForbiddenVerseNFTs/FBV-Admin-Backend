const { axiosInstance } = require("src/api/axiosInterceptor")

export const getOrders = async () => {
  const { data } = await axiosInstance.get("/order")
  return data
}
export const getOrdersById = async (id) => {
  const { data } = await axiosInstance.get(`/order/${id}`)
  return data
}
export const createOrders = async (formData) => {
  const { data } = await axiosInstance.post(`/order`, formData)
  return data
}
export const updateOrders = async (id, formData) => {
  const { data } = await axiosInstance.put(`/order/${id}`, formData)
  return data
}
export const deleteOrders = async (id) => {
  const { data } = await axiosInstance.delete(`/order/${id}`)
  return data
}
