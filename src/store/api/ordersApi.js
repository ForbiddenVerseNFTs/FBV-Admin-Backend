import { createApi } from "@reduxjs/toolkit/query/react"
import apiWrapper from "./wrapper"

export const orderApi = createApi({
  reducerPath: "orderApi",
  baseQuery: apiWrapper,
  tagTypes: ["Orders", "OrderById", "UpdateOrder"],
  endpoints: (builder) => ({
    getOrders: builder.query({
      query: ({ page, search, filter }) => {
        let url = `/order?limit=10&sort=-createdAt`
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
    getOrdersById: builder.query({
      query: ({ id }) => {
        return {
          url: `/order/${id}`,
          method: "GET",
        }
      },
      providesTags: ["OrderById"],
      transformResponse: (response) => {
        return response.data[0]
      },
      transformErrorResponse: () => {
        return ""
      },
    }),
    updateOrders: builder.mutation({
      query: ({ id, data }) => {
        console.log(data)
        return {
          url: `/order/${id}`,
          method: "PUT",
          body: data,
        }
      },
      invalidatesTags: ["OrderById"],
      transformResponse: (response) => {
        return response
      },
      transformErrorResponse: (err) => {
        return err
      },
    }),
  }),
})

export const {
  useGetOrdersQuery,
  useGetOrdersByIdQuery,
  useUpdateOrdersMutation,
} = orderApi
