import OrderForm from "@/src/components/forms/order"
import PageHeader from "@/src/components/header"
import {
  errorNotification,
  successNotification,
} from "@/src/components/notification"
import AppLayout from "@/src/layout"
import {
  useGetOrdersByIdQuery,
  useUpdateOrdersMutation,
} from "@/src/store/api/ordersApi"
import { useRouter } from "next/router"
import React from "react"
export default function ViewOrder() {
  const router = useRouter()
  const { id } = router.query
  const { data: order } = useGetOrdersByIdQuery(
    { id },
    {
      skip: !id,
    },
  )
  const [updateOrders] = useUpdateOrdersMutation()
  const handleUpdateOrders = (items) => {
    updateOrders({
      id: String(id),
      data: {
        referenceNumber: String(items.referenceNumber),
        orderStatus: items.orderStatus,
        orderUser: items.orderUser,
        paymentType: items.paymentType,
      },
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
      <PageHeader message={`Viewing Order -${order?._id}`} />

      <OrderForm initialValues={order} onSubmit={handleUpdateOrders} />
    </>
  )
}

ViewOrder.getLayout = function getLayout(page) {
  return <AppLayout title="Order Details">{page}</AppLayout>
}
