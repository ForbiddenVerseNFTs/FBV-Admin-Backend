import axios from "axios"

export const getServerSideCookies = async () => {
  const { data } = await axios.get("/api/session")
  return data
}
export const clearServerSideCookies = async () => {
  const data = await axios.get("/api/clear-session")
  return data
}
