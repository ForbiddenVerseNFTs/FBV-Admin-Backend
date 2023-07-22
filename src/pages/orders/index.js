import { useState } from "react"
import AppLayout from "@/src/layout"
import { Button, Table, Tag, Pagination } from "antd"
import moment from "moment"
import Link from "next/link"
import { useGetOrdersQuery } from "@/src/store/api/ordersApi"
import { FaEye } from "react-icons/fa"
import { Input } from "antd"

const { Search } = Input

export default function Orders() {
  const [page, setPage] = useState(1)
  const onChange = (pageNumber) => {
    setPage(pageNumber)
  }
  const [search, setSearch] = useState("")
  const [filter, setFilter] = useState("Purchased")
  const { data: pageData, isLoading } = useGetOrdersQuery({
    page,
    search,
    filter,
  })
  const handleSearch = (e) => {
    console.log(e)
    setSearch(e)
  }
  const columns = [
    {
      title: "Id",
      dataIndex: "id",
      key: "id",
      render: (_, __, key) => {
        return key + 1
      },
    },
    {
      title: "Name",
      dataIndex: "userName",
      key: "userName",
      render: (_, data) => {
        return data?.orderUser?.fullName
      },
    },
    {
      title: "Payment Type",
      dataIndex: "paymentType",
      key: "paymentType",
    },
    {
      title: "Order Status",
      dataIndex: "orderStatus",
      render: (_, record) => {
        if (record.orderStatus === "Purchased") {
          return <Tag color="green">{record.orderStatus}</Tag>
        }
        return <Tag color="yellow">{record.orderStatus}</Tag>
      },
    },
    {
      title: "Purchased",
      dataIndex: "purchaseTime",
      render: (_, record) => moment(record.createdAt).fromNow(),
    },
    {
      title: "Action",
      key: "action",
      render: (_, record) => (
        <div className="flex gap-3">
          <Link href={`/orders/${record._id}`}>
            <Button>
              <FaEye />
            </Button>
          </Link>
        </div>
      ),
    },
  ]

  return (
    <>
      <h1 className="text-2xl my-2 font-bold">Orders</h1>
      {isLoading ? (
        <p>Loading</p>
      ) : (
        <>
          <div className="flex mt-3 mb-7 items-center gap-x-14">
            <div className="flex flex-1">
              <Search
                placeholder="Search for Orders"
                enterButton
                className="w-full"
                onSearch={handleSearch}
              />
            </div>
            <div className="flex gap-2">
              <Button
                onClick={() => setFilter("Purchased")}
                className={`btn-filter ${
                  filter === "Purchased" && "bg-green-500 !text-white"
                }`}
              >
                Purchased
              </Button>
              <Button
                onClick={() => setFilter("Ordered")}
                className={`btn-filter ${
                  filter === "Ordered" && "bg-green-500 !text-white"
                }`}
              >
                Ordered
              </Button>
              <Button
                onClick={() => setFilter("Dispatched")}
                className={`btn-filter ${
                  filter === "Dispatched" && "bg-green-500 !text-white"
                }`}
              >
                Dispatched
              </Button>
              <Button
                className={`btn-filter ${
                  filter === "Started" && "bg-green-500 !text-white"
                }`}
                onClick={() => setFilter("Started")}
              >
                Started
              </Button>
              <Button
                onClick={() => setFilter("")}
                className={`btn-filter ${
                  filter === "" && "bg-green-500 !text-white"
                }`}
              >
                All Orders
              </Button>
            </div>
          </div>
          <Table
            columns={columns}
            dataSource={pageData?.docs || []}
            pagination={false}
          />
          <div className="pt-4">
            <Pagination
              showQuickJumper
              current={pageData?.page}
              total={pageData?.totalDocs}
              onChange={onChange}
              showSizeChanger={false}
            />
          </div>
        </>
      )}
    </>
  )
}

Orders.getLayout = function getLayout(page) {
  return <AppLayout title="Orders">{page}</AppLayout>
}
