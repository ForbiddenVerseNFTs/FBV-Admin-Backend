import { useState } from "react"
import AppLayout from "@/src/layout"
import { Button, Table, Pagination, Tag } from "antd"
import moment from "moment"
import Link from "next/link"
import { FaEdit, FaEye } from "react-icons/fa"
import { Input } from "antd"
import { useGetProductsQuery } from "@/src/store/api/productsApi"
import ImageWithFallback from "@/src/components/image"
import { useGetUsersQuery } from "@/src/store/api/userApi"

const { Search } = Input

export default function Users() {
  const [page, setPage] = useState(1)
  const onChange = (pageNumber) => {
    setPage(pageNumber)
  }
  const [search, setSearch] = useState("")
  const { data: pageData, isLoading } = useGetUsersQuery({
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
      title: "Username",
      dataIndex: "name",
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
    },
    {
      title: "Phone Number",
      dataIndex: "mobile",
      key: "mobile",
    },
    {
      title: "Is Verified",
      dataIndex: "isVerified",
      key: "isVerified",
      render: (_, record) => {
        if (record.isVerified) {
          return <Tag color="green">Verified</Tag>
        }
        return <Tag color="yellow">Not Verified</Tag>
      },
    },

    {
      title: "Created",
      dataIndex: "purchaseTime",
      render: (_, record) => moment(record.createdAt).fromNow(),
    },
  ]

  return (
    <>
      <div className="flex justify-between">
        <h1 className="text-2xl my-2 font-bold">Users</h1>
      </div>
      {isLoading ? (
        <p>Loading</p>
      ) : (
        <>
          <div className="flex mt-3 mb-7 items-center gap-x-14">
            <div className="flex flex-1">
              <Search
                placeholder="Search for Users"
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
              showSizeChanger={false}
              onChange={onChange}
            />
          </div>
        </>
      )}
    </>
  )
}

Users.getLayout = function getLayout(page) {
  return <AppLayout title="Users">{page}</AppLayout>
}
