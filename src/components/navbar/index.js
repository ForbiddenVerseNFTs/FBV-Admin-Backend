import { useLogoutMutation } from "@/src/store/api/authApi"
import { getUserSession, removeUserSession } from "@/src/utils/tokenHelper"
import { Avatar, Button, Dropdown, Layout, Space } from "antd"
import { useRouter } from "next/router"
import { useEffect, useState } from "react"
import { FaUser } from "react-icons/fa"

const { Header } = Layout

const Topbar = function () {
  const [user, setUser] = useState("")
  const [logoutUser] = useLogoutMutation()
  useEffect(() => {
    const userDetails = getUserSession()
    if (userDetails) {
      setUser(userDetails)
    }
  }, [])
  const router = useRouter()
  const handleLogout = async () => {
    const response = await logoutUser().unwrap()
    removeUserSession()
    router.push("/")
  }
  const items = [
    {
      key: "1",
      label: <p>{user.name}</p>,
    },
    {
      key: "2",
      label: <p onClick={handleLogout}>Logout</p>,
    },
  ]
  return (
    <Header className="bg-slate-800 flex justify-between items-center">
      <div className="text-white uppercase font-semibold">FBV Store</div>2
      <Dropdown menu={{ items }} placement="bottomLeft" arrow>
        <a onClick={(e) => e.preventDefault()}>
          <Avatar className="h-8 w-8 border-2 border-white flex justify-center items-center">
            <FaUser />
          </Avatar>
        </a>
      </Dropdown>
    </Header>
  )
}

export default Topbar
