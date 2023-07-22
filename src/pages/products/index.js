import { useState } from "react"
import AppLayout from "@/src/layout"
import { Button, Table, Pagination } from "antd"
import moment from "moment"
import Link from "next/link"
import { FaEdit, FaEye } from "react-icons/fa"
import { Input } from "antd"
import { useGetProductsQuery } from "@/src/store/api/productsApi"
import ImageWithFallback from "@/src/components/image"

const { Search } = Input

export default function Orders() {
  const [page, setPage] = useState(1)
  const onChange = (pageNumber) => {
    setPage(pageNumber)
  }
  const [search, setSearch] = useState("")
  const { data: pageData, isLoading } = useGetProductsQuery({
    page,
    search,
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
      title: "Product",
      dataIndex: "name",
      render: (_, value) => {
        return (
          <div className="flex gap-2 items-center">
            <ImageWithFallback
              fallbackSrc="/images/default.jpg"
              height={70}
              width={70}
              src={value.image}
              alt="product_image"
            />
            <div>
              <h6 className="text-md font-semibold">{value?.name}</h6>
            </div>
          </div>
        )
      },
    },
    {
      title: "Category",
      dataIndex: "category",
      key: "category",
    },
    {
      title: "Location",
      dataIndex: "productFor",
      render: (_, record) => {
        if (record.currency === "INR") {
          return "India"
        }
        return "Global"
      },
    },
    {
      title: "Price",
      dataIndex: "productFor",
      render: (_, record) => (
        <div className="flex flex-col">
          <h6 className="flex items-center gap-2">
            <span className="uppercase text-xs font-light">Regular</span>
            {record.regular} {record.currency}
          </h6>
          <h6 className="flex items-center gap-2">
            <span className="uppercase text-xs font-light">On Sale</span>
            {record.onSale ? "Yes" : "No"}
          </h6>
          <h6 className="flex items-center gap-2">
            <span className="uppercase text-xs font-light">Discount</span>
            {record.discount} {record.currency}
          </h6>
          <h6 className="flex items-center gap-2">
            <span className="uppercase text-xs font-light">Shipping</span>
            {record.shipping} {record.currency}
          </h6>
        </div>
      ),
    },
    {
      title: "Created",
      dataIndex: "purchaseTime",
      render: (_, record) => moment(record.createdAt).fromNow(),
    },
    {
      title: "Action",
      key: "action",
      render: (_, record) => (
        <div className="flex gap-3">
          <Link href={`/products/update/${record._id}`}>
            <Button>
              <FaEdit />
            </Button>
          </Link>
          <Link href={`/products/${record._id}`}>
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
      <div className="flex justify-between">
        <h1 className="text-2xl my-2 font-bold">Products</h1>
      </div>
      {isLoading ? (
        <p>Loading</p>
      ) : (
        <>
          <div className="flex mt-3 mb-7 items-center gap-x-14">
            <div className="flex flex-1">
              <Search
                placeholder="Search for Products"
                enterButton
                className="w-full"
                onSearch={handleSearch}
              />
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
