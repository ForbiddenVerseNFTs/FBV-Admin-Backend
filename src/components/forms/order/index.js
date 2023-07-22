import { Button } from "flowbite-react"
import React, { useEffect } from "react"
import { useForm } from "react-hook-form"
import CustomInput from "../../input/Input"
import CustomSelect from "../../select"
import { Descriptions } from "antd"

const OrderForm = ({ initialValues, onSubmit }) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ mode: "all" })
  useEffect(() => {
    if (initialValues) {
      reset(initialValues)
    }
  }, [initialValues])

  return (
    <form onSubmit={handleSubmit(onSubmit)} autoComplete="off">
      <Descriptions bordered>
        <Descriptions.Item label="Payment Type" span={4}>
          <CustomInput
            id="paymentType"
            name="paymentType"
            placeholder="Payment Type"
            type="string"
            register={register}
            errors={errors["paymentType"]}
            disabled
          />
        </Descriptions.Item>
        <Descriptions.Item label="Ordered By" span={4}>
          <CustomInput
            id="fullName"
            name="orderUser.fullName"
            placeholder="Full Name"
            type="string"
            register={register}
            errors={errors["orderUser"]?.fullName}
            disabled
          />
        </Descriptions.Item>
        <Descriptions.Item label="Email Address" span={4}>
          <CustomInput
            id="emailAddress"
            name="orderUser.emailAddress"
            placeholder="Email Address"
            type="string"
            register={register}
            errors={errors["orderUser"]?.emailAddress}
            disabled
          />
        </Descriptions.Item>
        <Descriptions.Item label="Mobile Number" span={4}>
          <CustomInput
            id="mobileNumber"
            name="orderUser.mobileNumber"
            placeholder="Mobile Number"
            type="string"
            register={register}
            errors={errors["orderUser"]?.mobileNumber}
            disabled
          />
        </Descriptions.Item>
        <Descriptions.Item label="Billing Address" span={4}>
          <div className="flex flex-row flex-wrap gap-x-3">
            <div className="flex items-center gap-2 flex-col">
              <h6>Street</h6>
              <CustomInput
                id="billingStreet"
                name="orderUser.billing.line1"
                placeholder="Street"
                type="string"
                register={register}
                errors={errors["orderUser"]?.billing?.line1}
                disabled
              />
            </div>
            <div className="flex items-center gap-2 flex-col">
              <h6>City</h6>
              <CustomInput
                id="billingCity"
                name="orderUser.billing.city"
                placeholder="City"
                type="string"
                register={register}
                errors={errors["orderUser"]?.billing?.city}
                disabled
              />
            </div>
            <div className="flex items-center gap-2 flex-col">
              <h6>State</h6>

              <CustomInput
                id="billingState"
                name="orderUser.billing.state"
                placeholder="State"
                type="string"
                register={register}
                errors={errors["orderUser"]?.billing?.state}
                disabled
              />
            </div>
            <div className="flex items-center gap-2 flex-col">
              <h6>Country</h6>
              <CustomInput
                id="billingCountry"
                name="orderUser.billing.country"
                placeholder="Country"
                type="string"
                register={register}
                errors={errors["orderUser"]?.billing?.country}
                disabled
              />
            </div>
            <div className="flex items-center gap-2 flex-col">
              <h6> Postal Code</h6>
              <CustomInput
                id="billingPostalCode"
                name="orderUser.billing.postal_code"
                placeholder="Postal Code"
                type="string"
                register={register}
                errors={errors["orderUser"]?.billing?.postal_code}
                disabled
              />
            </div>
          </div>
        </Descriptions.Item>
        <Descriptions.Item label="Shipping Address" span={4}>
          <div className="flex flex-row flex-wrap gap-x-3">
            <div className="flex items-center gap-2 flex-col">
              <h6>Street</h6>
              <CustomInput
                id="shippingStreet"
                name="orderUser.shipping.line1"
                placeholder="Street"
                type="string"
                register={register}
                errors={errors["orderUser"]?.shipping?.line1}
                disabled
              />
            </div>
            <div className="flex items-center gap-2 flex-col">
              <h6>City</h6>
              <CustomInput
                id="shippingCity"
                name="orderUser.shipping.city"
                placeholder="City"
                type="string"
                register={register}
                errors={errors["orderUser"]?.shipping?.city}
                disabled
              />
            </div>
            <div className="flex items-center gap-2 flex-col">
              <h6>State</h6>

              <CustomInput
                id="shippingState"
                name="orderUser.shipping.state"
                placeholder="State"
                type="string"
                register={register}
                errors={errors["orderUser"]?.shipping?.state}
                disabled
              />
            </div>
            <div className="flex items-center gap-2 flex-col">
              <h6>Country</h6>
              <CustomInput
                id="shippingCountry"
                name="orderUser.shipping.country"
                placeholder="Country"
                type="string"
                register={register}
                errors={errors["orderUser"]?.shipping?.country}
                disabled
              />
            </div>
            <div className="flex items-center gap-2 flex-col">
              <h6> Postal Code</h6>
              <CustomInput
                id="shippingPostalCode"
                name="orderUser.shipping.postal_code"
                placeholder="Postal Code"
                type="string"
                register={register}
                errors={errors["orderUser"]?.shipping?.postal_code}
                disabled
              />
            </div>
          </div>
        </Descriptions.Item>
        <Descriptions.Item label="Orders" span={4}>
          <table className="border-[1px]">
            <thead>
              <tr className="border-b-[1px]">
                <th className="py-2">Name</th>
                <th>Quantity</th>
                <th>Size</th>
              </tr>
            </thead>
            <tbody>
              {initialValues?.orderItems?.map((order, key) => (
                <tr key={key} className="text-center">
                  <td className="py-2 px-2">
                    <CustomInput
                      id="orderName"
                      name={`orderItems[${key}]._id.name`}
                      placeholder="Order Name"
                      type="string"
                      register={register}
                      errors={
                        errors["orderItems"] &&
                        errors["orderItems"][key]?._id?._name
                      }
                      disabled
                    />
                  </td>
                  <td className="px-2">
                    <CustomInput
                      id="orderQuantity"
                      name={`orderItems[${key}].quantity`}
                      placeholder="Order Quantity"
                      type="string"
                      register={register}
                      errors={
                        errors["orderItems"] &&
                        errors["orderItems"][key]?.quantity
                      }
                      disabled
                    />
                  </td>
                  <td className="px-2">
                    <CustomInput
                      id="orderSize"
                      name={`orderItems[${key}].size`}
                      placeholder="Order Size"
                      type="string"
                      register={register}
                      errors={
                        errors["orderItems"] && errors["orderItems"][key]?.size
                      }
                      disabled
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Descriptions.Item>

        <Descriptions.Item label="Transaction" span={4}>
          <table className="border-[1px]">
            <thead>
              <tr className="border-b-[1px]">
                <th className="py-2">Payment Intent</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {initialValues?.transaction?.map((txn, key) => (
                <tr key={key} className="text-center">
                  <td className="py-2 px-2">
                    <CustomInput
                      id="orderName"
                      name={`transaction[${key}].identifier`}
                      placeholder="Transaction Identifier"
                      type="string"
                      register={register}
                      errors={
                        errors["orderItems"] &&
                        errors["orderItems"][key]?.identifier
                      }
                      disabled
                    />
                  </td>
                  <td className="px-2">
                    <CustomInput
                      id="orderName"
                      name={`transaction[${key}].status`}
                      placeholder="Transaction Status"
                      type="string"
                      register={register}
                      errors={
                        errors["orderItems"] &&
                        errors["orderItems"][key]?.status
                      }
                      disabled
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Descriptions.Item>
        <Descriptions.Item label="Tracking Id" span={2}>
          <CustomInput
            id="referenceNumber"
            name="referenceNumber"
            placeholder="Tracking Number"
            type="string"
            register={register}
            errors={errors["referenceNumber"]}
          />
        </Descriptions.Item>
        <Descriptions.Item label="Order Status" span={2}>
          <CustomSelect
            id="orderStatus"
            name="orderStatus"
            register={register}
            options={[
              {
                label: "Started",
                value: "Started",
              },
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
        </Descriptions.Item>
      </Descriptions>

      <div className="mt-5">
        <Button type="submit" className="w-full lg:w-auto">
          Update Order
        </Button>
      </div>
    </form>
  )
}

export default OrderForm
