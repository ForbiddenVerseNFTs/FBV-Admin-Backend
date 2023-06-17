import { toast } from "react-toastify"

const toastConfig = {
  position: "top-right",
  autoClose: 3000,
  hideProgressBar: true,
  closeOnClick: true,
  pauseOnHover: false,
  draggable: false,
  progress: undefined,
  theme: "light",
}
export const successNotification = (message) => {
  toast.success(message, toastConfig)
}
export const errorNotification = (message) => {
  toast.error(message, toastConfig)
}
