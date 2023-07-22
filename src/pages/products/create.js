import ProductForm from "@/src/components/forms/product"
import PageHeader from "@/src/components/header"
import {
  errorNotification,
  successNotification,
} from "@/src/components/notification"
import AppLayout from "@/src/layout"
import { useCreateProductMutation } from "@/src/store/api/productsApi"
import { useRouter } from "next/router"
import React from "react"

export default function CreateProduct() {
  const [createProduct] = useCreateProductMutation()
  const router = useRouter()
  const handleProductCreate = (data) => {
    if (data.sizes) {
      data.sizes = data.sizes.split(",")
    } else {
      data.sizes = []
    }
    createProduct(data)
      .unwrap()
      .then(() => {
        successNotification("Product Created Successfully")
        router.push("/products")
      })
      .catch((err) => {
        errorNotification("Failed while creating product")
      })
  }
  return (
    <div>
      <div className="flex justify-between">
        <h1 className="text-2xl my-2 font-bold">Create a Product</h1>
      </div>
      <ProductForm onSubmit={handleProductCreate} />
    </div>
  )
}
CreateProduct.getLayout = function getLayout(page) {
  return <AppLayout title="Create Product">{page}</AppLayout>
}
