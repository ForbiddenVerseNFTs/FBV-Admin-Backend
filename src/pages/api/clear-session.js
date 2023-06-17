import axios from "axios"
import { deleteCookie, getCookie } from "cookies-next"

export default async function handler(req, res) {
  try {
    deleteCookie("fbv-admin-session", {
      req,
      res,
      maxAge: 60 * 6 * 24,
    })

    return res.status(200).send({ message: "Cookies Cleared" })
  } catch (e) {
    return res.status(400).send({ message: e })
  }
}
