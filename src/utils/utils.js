export const setUserSession = (sessionInfo) => {
  window.localStorage.setItem("fbv-admin-session", sessionInfo)
}

export const getUserSession = (sessionInfo) => {
  const user = window.localStorage.getItem("fbv-admin-session", sessionInfo)
  console.log(user)
  if (user) {
    return JSON.parse(user)
  }
  return ""
}

export const removeUserSession = () => {
  window.localStorage.removeItem("fbv-admin-session")
}
