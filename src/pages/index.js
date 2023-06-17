import { Card } from "flowbite-react"
import LoginForm from "../components/forms/login"
import { getCookie } from "cookies-next"

const Index = function () {
  return (
    <div className="flex flex-col items-center justify-center px-6 lg:h-screen lg:gap-y-12">
      <Card
        horizontal
        className="w-full md:max-w-screen-sm [&>img]:hidden md:[&>img]:w-96 md:[&>img]:p-0 md:[&>*]:w-full md:[&>*]:p-16 lg:[&>img]:block"
      >
        <h1 className="mb-3 text-2xl font-bold dark:text-white md:text-3xl">
          Sign In
        </h1>
        <LoginForm />
      </Card>
    </div>
  )
}
export const getServerSideProps = async ({ req, res }) => {
  const cookie = getCookie("fbv-admin-session", {
    req,
    res,
    maxAge: 60 * 6 * 24,
  })
  if (cookie) {
    return {
      redirect: {
        permanent: false,
        destination: "/dashboard",
      },
    }
  }

  return { props: {} }
}

export default Index
