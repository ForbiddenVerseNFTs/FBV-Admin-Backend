import { Button } from "flowbite-react"
import { useRouter } from "next/router"
import React from "react"
import { FaArrowLeft } from "react-icons/fa"

const PageHeader = ({ message }) => {
  const router = useRouter()
  return (
    <div className="flex items-center gap-x-3 mb-3">
      <Button
        className="!bg-transparent !border-slate-800 !text-slate-800 w-10"
        onClick={() => router.back()}
      >
        <FaArrowLeft />
      </Button>
      <h4 className="text-lg font-normal">{message}</h4>
    </div>
  )
}

export default PageHeader
