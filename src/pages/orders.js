import { Table } from "flowbite-react"
import Layout from "../layout"
import { useEffect, useState } from "react"
import { getOrders, updateOrders } from "../api/orders/orders"

import CustomModal from "../components/modal"
import CustomTable from "../components/table"
import {
  errorNotification,
  successNotification,
} from "../components/notification"
import OrderForm from "../components/forms/order"

export default function Orders() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const getOrdersFromServer = () => {
    getOrders()
      .then((response) => {
        setLoading(false)
        setOrders(response)
      })
      .catch(setLoading(false))
  }
  useEffect(() => {
    getOrdersFromServer()
  }, [])

  return loading ? (
    <p>Loading</p>
  ) : (
    <>
      <div className="block items-center justify-between border-b border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800 sm:flex">
        <div className="mb-1 w-full">
          <div className="mb-4">
            <h1 className="text-xl font-semibold text-gray-900 dark:text-white sm:text-2xl">
              Orders (Showing {orders.length} Orders)
            </h1>
          </div>
          <div className="sm:flex"></div>
        </div>
      </div>

      <div className="flex flex-col">
        <div className="overflow-x-auto">
          <div className="inline-block min-w-full align-middle">
            <div className="overflow-hidden shadow ">
              <OrdersTable orders={orders} refetch={getOrdersFromServer} />
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

const OrdersTable = ({ orders, refetch }) => {
  return (
    <CustomTable
      columns={[
        { id: 0, name: "S.N" },
        { id: 1, name: "Order By" },
        { id: 2, name: "Order Number" },
        { id: 3, name: "Tracking Number" },
        { id: 4, name: "Status" },
        { id: 5, name: "Actions" },
      ]}
      tableBody={orders.map((order, key) => (
        <Table.Row className="table-row" key={order.key}>
          <Table.Cell>{key + 1}</Table.Cell>
          <Table.Cell className="table-col w-[150px] ">
            <div className="text-sm font-normal text-gray-500 dark:text-gray-400 ">
              <div className="text-base font-semibold text-gray-900 dark:text-white">
                {order.orderUser.fullName}
              </div>
              <div className="text-sm font-normal text-gray-500 dark:text-gray-400">
                <b>Email:</b> {order.orderUser.emailAddress}
              </div>
              <div className="text-sm font-normal text-gray-500 dark:text-gray-400">
                <b>Mobile Number</b> {order.orderUser.mobileNumber}
              </div>
              <div className="text-sm font-normal text-gray-500 dark:text-gray-400">
                <b>Location</b> {order.orderUser.location}
              </div>
              <div className="text-sm font-normal text-gray-500 dark:text-gray-400">
                <b>State</b> {order.orderUser.state}
              </div>
              <div className="text-sm font-normal text-gray-500 dark:text-gray-400">
                Pincode: {order.orderUser.pinCode}
              </div>
            </div>
          </Table.Cell>
          <Table.Cell className="table-col">
            {order.orderItems.map((item, key) => (
              <div
                key={key}
                className="text-sm font-normal text-gray-500 dark:text-gray-400"
              >
                {item._id.name} x {item.quantity}
              </div>
            ))}
          </Table.Cell>
          <Table.Cell className="table-col">
            {order?.referenceNumber || "Not Assigned"}
          </Table.Cell>
          <Table.Cell className="table-col">{order.orderStatus}</Table.Cell>
          <Table.Cell className="table-col">
            <div className="flex gap-1 flex-col">
              <UpdateOrder order={order} refetch={refetch} />
            </div>
          </Table.Cell>
        </Table.Row>
      ))}
    />
  )
}
const UpdateOrder = ({ order, refetch }) => {
  const [submitting, setSubmitting] = useState(false)
  const [closeModal, setCloseModal] = useState(false)
  const updateOrder = (data) => {
    setSubmitting(true)
    const selectedItemsMap = []
    order.orderItems.map((item) =>
      selectedItemsMap.push({
        _id: item._id._id,
        quantity: item.quantity,
      }),
    )
    let formData = {
      orderItems: selectedItemsMap,
      orderStatus: data.orderStatus,
      paymentType: order.paymentType,
      orderUser: order.orderUser,
    }
    if (data.referenceNumber) {
      formData = { ...formData, referenceNumber: data.referenceNumber }
    }
    updateOrders(order._id, formData)
      .then(() => {
        setSubmitting(false)
        successNotification("Order updated successfully")
        setCloseModal(true)
        refetch()
      })
      .catch((e) => {
        console.log(e)
        setSubmitting(false)
        errorNotification("Updating Order Failed")
      })
  }
  return (
    <CustomModal
      modalTitle="Edit Order"
      buttonTitle="Update Order"
      modalBody={
        <OrderForm
          initialValues={order}
          closeModal={closeModal}
          onSubmit={(data) => updateOrder(data)}
        />
      }
    />
  )
}

Orders.getLayout = function getLayout(page) {
  return <Layout>{page}</Layout>
}
