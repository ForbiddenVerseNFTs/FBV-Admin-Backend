import { fetchBaseQuery } from "@reduxjs/toolkit/query"
import {
  getUserSession,
  removeUserSession,
  updateUserAccessToken,
} from "@/src/utils/tokenHelper"

const baseQuery = fetchBaseQuery({
  baseUrl: process.env.NEXT_PUBLIC_BACKEND_API,
  prepareHeaders: (headers, data) => {
    const user = getUserSession()
    if (user.accessToken) {
      headers.set("Authorization", user.accessToken)
    }
    return headers
  },
})
const baseQueryRefresh = fetchBaseQuery({
  baseUrl: process.env.NEXT_PUBLIC_BACKEND_API,
  prepareHeaders: (headers) => {
    const user = getUserSession()
    if (user.accessToken) {
      headers.set("Authorization", user.refreshToken)
    }
    return headers
  },
})
let retry = false
const apiWrapper = async (args, api, extraOptions) => {
  const result = await baseQuery(args, api, extraOptions)
  if (result.error) {
    if (result.error.status === 401 && !retry) {
      const user = getUserSession()
      if (user.refreshToken) {
        try {
          const refreshResult = await baseQueryRefresh(
            {
              url: "/auth/refresh-token",
              method: "GET",
              headers: {
                Authorization: user.refreshToken,
              },
            },
            api,
            extraOptions,
          )

          if (refreshResult.data && refreshResult.data.status === "success") {
            updateUserAccessToken(refreshResult.data.data)
            await baseQuery(args, api, extraOptions)
            retry = true
          } else {
            console.log("Here")
            removeUserSession()
            window.location.replace("/")
          }
        } catch (e) {
          console.log("Here")
          removeUserSession()
          window.location.replace("/")
        }
      }
    }
  }
  return result
}

export default apiWrapper
