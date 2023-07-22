import { createApi } from "@reduxjs/toolkit/query/react"
import apiWrapper from "./wrapper"

export const userApi = createApi({
  reducerPath: "userApi",
  baseQuery: apiWrapper,
  tagTypes: ["UserList"],
  endpoints: (builder) => ({
    getUsers: builder.query({
      query: ({ page, search, filter }) => {
        let url = `/user?limit=10&sort=-createdAt`
        if (page) {
          url += `&page=${page}`
        }
        if (search) {
          url += `&search=${search}`
        }
        if (filter) {
          url += `&filter=${filter}`
        }

        return {
          url: url,
          method: "GET",
        }
      },
      providesTags: ["Orders"],
      transformResponse: (response) => {
        return response.data
      },
      transformErrorResponse: () => {
        return ""
      },
    }),
  }),
})

export const { useGetUsersQuery } = userApi
