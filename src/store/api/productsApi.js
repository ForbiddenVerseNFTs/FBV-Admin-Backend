import { createApi } from "@reduxjs/toolkit/query/react"
import apiWrapper from "./wrapper"

export const productsApi = createApi({
  reducerPath: "productsApi",
  baseQuery: apiWrapper,
  tagTypes: ["ProductsList", "ProductById", "UpdateOrder"],
  endpoints: (builder) => ({
    getProducts: builder.query({
      query: ({ page, search, filter }) => {
        let url = `/products?limit=10&sort=-createdAt`
        if (page) {
          url += `&page=${page}`
        }
        if (search) {
          url += `&search=${search}`
        }

        return {
          url: url,
          method: "GET",
        }
      },
      providesTags: ["ProductsList"],
      transformResponse: (response) => {
        return response.data
      },
      transformErrorResponse: () => {
        return ""
      },
    }),
    getProductsById: builder.query({
      query: ({ id }) => {
        return {
          url: `/products/${id}`,
          method: "GET",
        }
      },
      providesTags: ["ProductById"],
      transformResponse: (response) => {
        return response.data[0]
      },
      transformErrorResponse: () => {
        return ""
      },
    }),
    createProduct: builder.mutation({
      query: (data) => {
        return {
          url: `/products`,
          method: "POST",
          body: data,
        }
      },
      invalidatesTags: ["CreateProduct"],
      transformResponse: (response) => {
        return response
      },
      transformErrorResponse: (err) => {
        return err
      },
    }),
    updateProduct: builder.mutation({
      query: ({ id, data }) => {
        return {
          url: `/products/${id}`,
          method: "PUT",
          body: data,
        }
      },
      invalidatesTags: ["ProductById"],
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
  useGetProductsQuery,
  useGetProductsByIdQuery,
  useCreateProductMutation,
  useUpdateProductMutation,
} = productsApi
