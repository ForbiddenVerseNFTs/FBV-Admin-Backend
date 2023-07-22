import ProductForm from "@/src/components/forms/product"
import {
  errorNotification,
  successNotification,
} from "@/src/components/notification"
import AppLayout from "@/src/layout"
import {
  useGetProductsByIdQuery,
  useUpdateProductMutation,
} from "@/src/store/api/productsApi"
import { Button } from "flowbite-react"
import { useRouter } from "next/router"
import React from "react"
import { FaArrowLeft } from "react-icons/fa"
export default function ViewOrder() {
  const router = useRouter()
  const { id } = router.query
  const { data: product } = useGetProductsByIdQuery(
    { id },
    {
      skip: !id,
    },
  )
  console.log(product)
  const [updateProduct] = useUpdateProductMutation()
  const handleUpdateOrders = (items) => {
    const formData = {
      name: items.name,
      description: items.description,
      sizes: [],
      category: items.category,
      isSale: items.isSale,
      image: items.image,
      productImages: items.productImages,
      regular: items.regular,
      discount: items.discount,
      currency: items.currency,
      shipping: items.shipping,
    }
    if (data.sizes) {
      data.sizes = data.sizes.split(",")
    } else {
      data.sizes = []
    }
    updateProduct({
      id: String(id),
      data: formData,
    })
      .unwrap()
      .then(() => {
        successNotification("Updated Successfully")
      })
      .catch((err) => {
        console.log(err)
        errorNotification("Update Failed")
      })
  }

  return (
    <>
      <div className="flex items-center gap-x-2 mb-3">
        <Button
          className="!bg-transparent !border-slate-800 !text-slate-800"
          onClick={() => router.back()}
        >
          <FaArrowLeft />
        </Button>
        <h4 className="text-md font-semibold">
          Updating Product - {product?._id}
        </h4>
      </div>
      <ProductForm initialValues={product} onSubmit={handleUpdateOrders} />
    </>
  )
}

ViewOrder.getLayout = function getLayout(page) {
  return <AppLayout title="Order Details">{page}</AppLayout>
}
