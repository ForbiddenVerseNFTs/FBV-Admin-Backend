import { Layout, Menu } from "antd"
import React, { useEffect, useState } from "react"
import {
  FaBox,
  FaDashcube,
  FaMoneyBill,
  FaPlus,
  FaShippingFast,
  FaUsers,
} from "react-icons/fa"
import Link from "next/link"
import { useRouter } from "next/router"
const { Sider } = Layout

const Sidebar = function () {
  const router = useRouter()

  const [current, setCurrent] = useState(router.pathname)
  useEffect(() => {
    if (current !== router.pathname) {
      setCurrent(router.pathname)
    }
  }, [router])
  function handleClick(e) {
    setCurrent(e.key)
  }
  return (
    <Sider width={230}>
      <Menu
        mode="vertical"
        onClick={handleClick}
        className="h-full bg-slate-800 !text-white"
        defaultSelectedKeys={[current]}
      >
        <Menu.Item key="/dashboard" icon={<FaDashcube />}>
          <Link href="/dashboard">Dashboard</Link>
        </Menu.Item>
        <Menu.ItemGroup key="g1" title="Users">
          <Menu.Item key="/users" icon={<FaUsers />}>
            <Link href="/users">Manage Users</Link>
          </Menu.Item>
        </Menu.ItemGroup>
        <Menu.ItemGroup key="g1" title="Products">
          <Menu.Item key="/products/create" icon={<FaPlus />}>
            <Link href="/products/create">Add Product</Link>
          </Menu.Item>
          <Menu.Item key="/products" icon={<FaBox />}>
            <Link href="/products">Manage Products</Link>
          </Menu.Item>
        </Menu.ItemGroup>

        <Menu.ItemGroup key="g2" title="Orders">
          <Menu.Item key="/orders" icon={<FaShippingFast />}>
            <Link href="/orders">Manage Orders</Link>
          </Menu.Item>
        </Menu.ItemGroup>
      </Menu>
      <style>
        {`
          .ant-menu-item-group-title {
            color: #fff !important;
            text-transform:uppercase;
            font-size:12px !important;
            padding:8px !important;
          }
          .ant-menu-item{
            color:#fff;
            background:#1d2a3c;
          
          }
          .ant-menu-item:hover{
              background:#1d2a3c;
              color:#fff;
          }
         .ant-menu-item-active{
            color:#1d2a3c !important;
            background:#fff !important;
          }
        `}
      </style>
    </Sider>
  )
}

export default Sidebar
