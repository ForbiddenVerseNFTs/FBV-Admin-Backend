import React from "react"

const CustomSelect = ({
  name,
  label,
  register,
  errors,
  options,
  disabled,
  rules,
  validate,
  ...props
}) => {
  const errorMessage = errors?.message

  return (
    <div className="mb-4 flex flex-col gap-y-2">
      {label && <label htmlFor="email">{label}</label>}
      <select
        disabled={disabled}
        name={name}
        className={`
        outline-none shadow-none  border-gray-300 focus:outline-none focus:ring-0 border-[1px] p-3 h-[50px]
         ${
           errorMessage
             ? "!border-red-600 focus:!border-red-600 hover:border-red-600"
             : ""
         }
       `}
        {...register(name, rules)}
        {...props}
      >
        {options.map((opt, key) => (
          <option key={key} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {errorMessage && (
        <p className="text-red-600 text-xs m-0 p-0">{errorMessage}</p>
      )}
    </div>
  )
}

export default CustomSelect
