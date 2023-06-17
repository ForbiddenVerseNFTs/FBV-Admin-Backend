import React from "react"
import { Button, Checkbox, Label, TextInput } from "flowbite-react"
import CustomInput from "../../input/Input"
import { useForm } from "react-hook-form"
import { useValidation } from "@/src/hooks/useValidation"
import { loginUser } from "@/src/api/auth/auth"
import { useRouter } from "next/router"

const LoginForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ mode: "all" })
  const router = useRouter()
  const onSubmit = (data) => {
    loginUser(data).then(() => {
      router.push("/dashboard")
    })
  }
  const { validateEmail, validatePassword } = useValidation()
  return (
    <form onSubmit={handleSubmit(onSubmit)} autoComplete="off">
      <CustomInput
        id="email"
        label="Your Email"
        name="email"
        placeholder="name@company.com"
        type="email"
        register={register}
        errors={errors["email"]}
        rules={{ validate: validateEmail }}
      />

      <CustomInput
        id="password"
        label="Your Password"
        name="password"
        placeholder="Password"
        type="password"
        register={register}
        errors={errors["password"]}
        rules={{ required: "Password is required" }}
      />

      <div className="mb-6">
        <Button type="submit" className="w-full lg:w-auto">
          Login
        </Button>
      </div>
    </form>
  )
}

export default LoginForm
