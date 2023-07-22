import { createApi } from "@reduxjs/toolkit/query/react"
import apiWrapper from "./wrapper"

// Define a service using a base URL and expected endpoints
export const authApi = createApi({
  reducerPath: "authApi",
  baseQuery: apiWrapper,
  endpoints: (builder) => ({
    login: builder.mutation({
      query: (body) => {
        return {
          url: "/auth/login",
          method: "POST",
          body,
        }
      },
      transformResponse: (response) => {
        return response
      },
      transformErrorResponse: (error) => {
        const data = error.data
        return data.message
      },
    }),
  }),
})

export const { useLoginMutation } = authApi
