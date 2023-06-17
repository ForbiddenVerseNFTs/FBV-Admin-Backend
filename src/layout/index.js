import Topbar from "@/src/components/navbar"
import SideMenu from "@/src/components/sidebar"

const Layout = function ({ children }) {
  return (
    <>
      <Topbar />
      <div className="flex items-start">
        <SideMenu />
        <MainContent>{children}</MainContent>
      </div>
    </>
  )
}

const MainContent = function ({ children, isFooter }) {
  return (
    <main className="relative h-full w-full overflow-y-auto bg-gray-50 dark:bg-gray-900">
      {children}
    </main>
  )
}

export default Layout
