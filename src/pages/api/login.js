import axios from "axios"
import { setCookie } from "cookies-next"

export default async function handler(req, res) {
  try {
    const { data } = await axios.post(
      `${process.env.NEXT_PUBLIC_BACKEND_URL}/auth/login`,
      { email: req.body.email, password: req.body.password },
    )
    const userData = data.data
    if (userData.role !== "Admin") {
      return res.status(400).send("You are not allowed to access this route")
    }
    setCookie("fbv-admin-session", userData, {
      req,
      res,
      maxAge: 60 * 6 * 24,
    })
    return res.status(200).send(userData)
  } catch (e) {
    console.log(e)
    return res.status(400).send(e.response.data.message)
  }
}
