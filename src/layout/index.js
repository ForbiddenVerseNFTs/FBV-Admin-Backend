import React from "react"

import { Breadcrumb, Layout, Menu, theme } from "antd"
import Topbar from "../components/navbar"
import Sidebar from "../components/sidebar"
import Link from "next/link"
import Head from "next/head"
const { Content } = Layout

const AppLayout = ({ children, title }) => {
  return (
    <Layout className="h-screen">
      <Head>
        <title>{title}</title>
      </Head>
      <Topbar />
      <Layout>
        <Sidebar />
        <Layout>
          <Content className="p-8 m-0 min-h-[280px] h-100% overflow-scroll">
            {children}
          </Content>
        </Layout>
      </Layout>
    </Layout>
  )
}
export default AppLayout
