import { Card } from "flowbite-react"
import LoginForm from "../components/forms/login"
import { useLoginMutation } from "../store/api/authApi"
import { setUserSession } from "../utils/tokenHelper"
import { errorNotification } from "../components/notification"
import { useRouter } from "next/router"

const Index = function () {
  const [loginToPlatform] = useLoginMutation()
  const router = useRouter()
  const handleLogin = async (data) => {
    loginToPlatform(data)
      .unwrap()
      .then((response) => {
        if (response.data.role !== "Admin") {
          errorNotification("You have no rights to access this page.")
          return
        }
        setUserSession(response.data)
        router.push("/dashboard")
      })
      .catch((err) => {
        errorNotification(err)
      })
  }
  return (
    <div className="flex flex-col items-center justify-center px-6 lg:h-screen lg:gap-y-12">
      <Card
        horizontal
        className="w-full md:max-w-screen-sm [&>img]:hidden md:[&>img]:w-96 md:[&>img]:p-0 md:[&>*]:w-full md:[&>*]:p-16 lg:[&>img]:block"
      >
        <h1 className="mb-3 text-2xl font-bold dark:text-white md:text-3xl">
          Sign In
        </h1>
        <LoginForm onLogin={handleLogin} />
      </Card>
    </div>
  )
}

export default Index
