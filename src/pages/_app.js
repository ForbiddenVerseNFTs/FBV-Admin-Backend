import { useEffect, useState } from "react"
import { getServerSideCookies } from "@/src/api/cookies/cookies"
import { setUserSession } from "@/src/utils/utils"
import { ToastContainer } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"
import "@/src/styles/globals.css"

export default function App({ Component, pageProps }) {
  const getLayout = Component.getLayout ?? ((page) => page)
  return (
    <WrapperComponent>
      {getLayout(<Component {...pageProps} />)}
      <ToastContainer />
    </WrapperComponent>
  )
}

const WrapperComponent = ({ children }) => {
  const [isLoading, setIsLoading] = useState(true)
  const checkSession = () => {
    getServerSideCookies()
      .then((response) => {
        const userData = JSON.stringify(response)
        setUserSession(userData)
        setIsLoading(false)
      })
      .catch((error) => {
        setIsLoading(false)
      })
  }
  useEffect(() => {
    checkSession()
  }, [])
  return <>{isLoading ? <p>Loading</p> : children}</>
}
