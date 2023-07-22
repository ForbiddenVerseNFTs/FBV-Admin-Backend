import { useState } from "react"
import { ToastContainer } from "react-toastify"
import { Provider } from "react-redux"
import { store } from "@/src/store"
import "react-toastify/dist/ReactToastify.css"
import "@/src/styles/globals.css"

export default function App({ Component, pageProps }) {
  const getLayout = Component.getLayout ?? ((page) => page)
  return (
    <Provider store={store}>
      <WrapperComponent>
        {getLayout(<Component {...pageProps} />)}
        <ToastContainer />
      </WrapperComponent>
    </Provider>
  )
}

const WrapperComponent = ({ children }) => {
  const [isLoading, setIsLoading] = useState(false)

  return <>{isLoading ? <p>Loading</p> : children}</>
}
