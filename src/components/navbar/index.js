import { clearServerSideCookies } from "@/src/api/cookies/cookies"
import {
  getUserSession,
  removeUserSession,
  setUserSession,
} from "@/src/utils/utils"
import { Avatar, Dropdown, Navbar } from "flowbite-react"
import Image from "next/image"
import { useRouter } from "next/router"
import { useEffect, useState } from "react"

const Topbar = function () {
  const router = useRouter()
  const [user, setUser] = useState("")
  useEffect(() => {
    const userDetails = getUserSession()
    if (userDetails) {
      setUser(userDetails)
    }
  }, [])

  return (
    <Navbar fluid>
      <div className="w-full p-3 lg:px-5 lg:pl-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <Navbar.Brand href="/">
              <div className="relative h-6 md:h-8">
                <Image
                  alt=""
                  src="/images/logo.svg"
                  className="mr-3 h-6 sm:h-8"
                  fill
                />
              </div>
              <span className="self-center whitespace-nowrap text-2xl font-semibold dark:text-white">
                FBV Store
              </span>
            </Navbar.Brand>
          </div>
          <div className="">
            <Dropdown
              inline
              label={
                <Avatar alt="User settings" img="/images/Profile.png" rounded />
              }
            >
              <Dropdown.Header>
                <span className="block text-sm">{user?.name}</span>
              </Dropdown.Header>

              <Dropdown.Divider />
              <Dropdown.Item
                onClick={async () => {
                  await clearServerSideCookies()
                  removeUserSession()
                  router.push("/")
                }}
              >
                Sign out
              </Dropdown.Item>
            </Dropdown>
          </div>
        </div>
      </div>
    </Navbar>
  )
}

export default Topbar
