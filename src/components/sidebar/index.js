import { Sidebar, TextInput } from "flowbite-react"
import { useRouter } from "next/router"
import { HiChartPie, HiGift, HiSearch } from "react-icons/hi"

const SideMenu = function () {
  const router = useRouter()

  const sidebarItems = [
    {
      id: 0,
      name: "Dashboard",
      href: "/dashboard",
      icon: HiChartPie,
      active: router.pathname === "/dashboard",
    },
    {
      id: 1,
      name: "Orders",
      href: "/orders",
      icon: HiGift,
      active: router.pathname === "/orders",
    },
  ]

  return (
    <Sidebar aria-label="Sidebar with multi-level dropdown example">
      <div className="flex h-screen flex-col justify-between py-2">
        <div>
          <form className="pb-3 md:hidden">
            <TextInput
              icon={HiSearch}
              type="search"
              placeholder="Search"
              required
              size={32}
            />
          </form>
          <Sidebar.Items>
            <Sidebar.ItemGroup>
              {sidebarItems.map((item) => (
                <Sidebar.Item
                  key={item.id}
                  href={item.href}
                  icon={item.icon}
                  className={item.active ? "bg-gray-100 dark:bg-gray-700" : ""}
                >
                  {item.name}
                </Sidebar.Item>
              ))}
            </Sidebar.ItemGroup>
          </Sidebar.Items>
        </div>
      </div>
    </Sidebar>
  )
}

export default SideMenu
