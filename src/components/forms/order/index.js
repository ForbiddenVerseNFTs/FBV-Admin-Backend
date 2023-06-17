import { Button } from "flowbite-react"
import React, { useEffect } from "react"
import { useForm } from "react-hook-form"
import CustomInput from "../../input/Input"
import CustomSelect from "../../select"

const OrderForm = ({ initialValues, onSubmit }) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ mode: "all" })
  useEffect(() => {
    if (initialValues) {
      reset({
        referenceNumber: initialValues.referenceNumber,
        orderStatus: initialValues.orderStatus,
      })
    }
  }, [initialValues])
  return (
    <form onSubmit={handleSubmit(onSubmit)} autoComplete="off">
      <CustomInput
        id="referenceNumber"
        label="Tracking Number"
        name="referenceNumber"
        placeholder="Tracking Number"
        type="string"
        register={register}
        errors={errors["referenceNumber"]}
      />
      <CustomSelect
        id="orderStatus"
        label="Order Status"
        name="orderStatus"
        register={register}
        options={[
          {
            label: "Ordered",
            value: "Ordered",
          },
          {
            label: "Purchased",
            value: "Purchased",
          },
          {
            label: "Dispatched",
            value: "Dispatched",
          },
          {
            label: "Delivered",
            value: "Delivered",
          },
        ]}
        errors={errors["orderStatus"]}
        rules={{ required: "Order Status is Required" }}
      />

      <div className="mt-5">
        <Button type="submit" className="w-full lg:w-auto">
          Save
        </Button>
      </div>
    </form>
  )
}

export default OrderForm
