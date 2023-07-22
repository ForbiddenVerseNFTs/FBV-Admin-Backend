import { Button } from "flowbite-react"
import React, { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import CustomInput from "../../input/Input"
import CustomSelect from "../../select"
import { Editor } from "@tinymce/tinymce-react"

const ProductForm = ({ initialValues, onSubmit, fromView = false }) => {
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    resetField,
    formState: { errors },
  } = useForm({ mode: "all" })
  const [description, setDescription] = useState("")
  const [counter, setCounter] = useState([1])
  const addField = () => {
    const counterLast = counter[counter.length - 1]
    setCounter((prev) => [...prev, counterLast + 1])
  }
  const removeField = (product, key) => {
    const index = counter.findIndex((item) => item === product)
    if (index > -1) {
      const counterClone = [...counter]
      counterClone.splice(index, 1)
      resetField(`productImages[${key}]`, {
        keepDirty: true,
      })
      setCounter(counterClone)
      // setCounter((prev) => [...prev, counterLast + 1])
    }
  }
  useEffect(() => {
    if (initialValues) {
      reset({ ...initialValues, sizes: initialValues.sizes.join(",") })
      const countArr = []
      for (let i = 0; i < initialValues.productImages.length; i++) {
        countArr.push(i + 1)
      }
      setCounter(countArr)
      setDescription(initialValues.description)
    }
  }, [initialValues])
  return (
    <form onSubmit={handleSubmit(onSubmit)} autoComplete="off">
      <div className="mt-5">
        <CustomInput
          id="name"
          name="name"
          label="Product Name"
          placeholder="Enter Product Name"
          type="string"
          register={register}
          errors={errors["name"]}
          disabled={fromView}
          rules={{ required: "Product Name is Required" }}
        />
        <div className="my-3">
          <label for="productDescription">Product Description</label>
          <Editor
            apiKey="i1grmxt9xusb895scs4338ctev5gg2qkc3hkbgrpq2tpy43r"
            value={description}
            disabled={fromView}
            onEditorChange={(e) => {
              setValue("description", e)
              setDescription(e)
            }}
          />
          <CustomInput
            id="description"
            name="description"
            placeholder="Enter Product Description"
            type="string"
            register={register}
            errors={errors["description"]}
            hidden
            disabled
            rules={{ required: "Product Description is Required" }}
          />
        </div>
        <CustomInput
          id="category"
          name="category"
          label="Product Category"
          placeholder="Enter Product Category"
          type="string"
          disabled={fromView}
          register={register}
          errors={errors["category"]}
          rules={{ required: "Product Category is Required" }}
        />
        <div className="flex gap-x-3 mb-4">
          <div className="flex-1">
            <CustomInput
              id="image"
              name="image"
              label="Main Product Image"
              placeholder="Enter Product Image URL"
              type="string"
              disabled={fromView}
              register={register}
              errors={errors["image"]}
              rules={{ required: `Product Image is Required` }}
            />
          </div>
          <div className="flex-1">
            <div className="flex justify-between">
              <label for="productDescription" className="my-1">
                Additional Images
              </label>
              {!fromView && (
                <Button className="!h-5" size="sm" onClick={() => addField()}>
                  Add More
                </Button>
              )}
            </div>
            {counter.map((product, key) => (
              <div
                className={`flex gap-3  w-full ${key !== 0 && "mt-2"}`}
                key={key}
              >
                <div className="flex-1">
                  <CustomInput
                    key={key}
                    id="image"
                    name={`productImages[${key}]`}
                    placeholder="Enter Product Image URL"
                    type="string"
                    register={register}
                    errors={
                      errors["productImages"] && errors["productImages"][key]
                    }
                    disabled={fromView}
                    rules={{ required: `Product Image${key} is Required` }}
                  />
                </div>
                {key !== 0 && !fromView && (
                  <Button
                    className="!bg-transparent border-[1px] !border-slate-800 mt-2  !text-slate-800"
                    size="sm"
                    disabled={fromView}
                    onClick={() => removeField(product, key)}
                  >
                    -
                  </Button>
                )}
              </div>
            ))}
          </div>
        </div>
        <div className="flex w-full gap-x-4">
          <div className="flex-1">
            <CustomInput
              id="regular"
              name="regular"
              label="Regular Price"
              placeholder="Enter Regular Price"
              type="number"
              register={register}
              disabled={fromView}
              errors={errors["regular"]}
              rules={{ required: "Regular Price is Required" }}
            />
          </div>
          <div className="flex-1">
            <div>
              <CustomInput
                id="discount"
                name="discount"
                label="Discount Price"
                disabled={fromView}
                placeholder="Enter Discount Price"
                type="number"
                register={register}
                onChange={(e) => {
                  e.target.value > 0
                    ? setValue("isSale", true)
                    : setValue("isSale", false)
                }}
                errors={errors["discount"]}
                rules={{ required: "Discount Price is Required" }}
              />
              <CustomInput
                id="isSale"
                name="isSale"
                placeholder="Is on Sale"
                type="string"
                value={watch("discount") > 0 ? true : false}
                register={register}
                errors={errors["isSale"]}
                rules={{ required: "Sale Status is Required" }}
                disabled
                hidden
              />
            </div>
          </div>
        </div>
        <div className="flex w-full gap-x-4">
          <div className="flex-1">
            <CustomInput
              id="sizes"
              name="sizes"
              disabled={fromView}
              label="Add Sizes (If applicable)"
              placeholder="Add Sizes Comma Seperated"
              type="string"
              register={register}
              errors={errors["sizes"]}
            />
          </div>
          <div className="flex-1">
            <CustomInput
              id="shipping"
              name="shipping"
              disabled={fromView}
              label="Shipping Price"
              placeholder="Enter Shipping Price"
              type="string"
              register={register}
              errors={errors["shipping"]}
              rules={{ required: "Shipping Price is Required" }}
            />
          </div>
          <div className="flex-1">
            <CustomSelect
              id="currency"
              name="currency"
              disabled={fromView}
              label="Select Currency"
              register={register}
              options={[
                {
                  label: "USD",
                  value: "USD",
                },
                {
                  label: "INR",
                  value: "INR",
                },
              ]}
              errors={errors["currency"]}
              rules={{ required: "Currency is Required" }}
            />
          </div>
        </div>
        {!fromView && (
          <Button type="submit" className="w-full lg:w-auto">
            {initialValues ? "Update" : "Create"} Product
          </Button>
        )}
      </div>
    </form>
  )
}

export default ProductForm
