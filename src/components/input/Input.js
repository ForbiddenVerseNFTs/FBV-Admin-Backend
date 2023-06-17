import React from "react"

const CustomInput = ({
  name,
  label,
  register,
  errors,
  disabled,
  rules,
  hint,
  validate,
  ...props
}) => {
  const errorMessage = errors?.message
  console.log("error message", errors)
  return (
    <div className="mb-4 flex flex-col gap-y-2">
      {label && <label htmlFor="email">{label}</label>}
      <input
        disabled={disabled}
        name={name}
        className={`
        outline-none shadow-none focus:ring-0 border-2 p-3
         ${
           errorMessage
             ? "!border-red-600 focus:!border-red-600 hover:border-red-600"
             : ""
         }
       `}
        {...register(name, rules)}
        {...props}
      />
      {errorMessage && (
        <p className="text-red-600 text-xs m-0 p-0">{errorMessage}</p>
      )}
    </div>
  )
}

export default CustomInput
