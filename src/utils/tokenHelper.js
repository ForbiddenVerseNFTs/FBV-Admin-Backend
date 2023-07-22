import { deleteCookie, getCookie, setCookie } from "cookies-next"

export const getUserSession = () => {
  const user = getCookie("fbv-admin")
  if (user) {
    const userResponse = JSON.parse(String(user))
    return userResponse
  }
  return ""
}
export const setUserSession = (body) => {
  setCookie("fbv-admin", JSON.stringify(body))
}
export const updateUserAccessToken = (token) => {
  const user = JSON.parse(getCookie("fbv-admin"))
  user.accessToken = token
  setCookie("fbv-admin", JSON.stringify(user))
}
export const removeUserSession = () => {
  deleteCookie("fbv-admin")
}
