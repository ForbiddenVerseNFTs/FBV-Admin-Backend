import axios from "axios"
import { getCookie } from "cookies-next"

export default async function handler(req, res) {
  try {
    const cookie = getCookie("fbv-admin-session", {
      req,
      res,
      maxAge: 60 * 6 * 24,
    })
    if (cookie) {
      const userData = JSON.parse(String(cookie))
      return res.status(200).send(userData)
    }
    return res.status(440).send({ message: "Session Expired" })
  } catch (e) {
    return res.status(440).send({ message: "Session Expired" })
  }
}
