import axios from "axios"

export const loginUser = async (formData) => {
  const userData = await axios.post("api/login", formData)
  return userData
}
