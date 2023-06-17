export const useValidation = () => {
  const validatePassword = (value) => {
    if (value.length < 8) {
      return "Password must be at least 8 characters long"
    }

    if (
      !/[A-Z]/.test(value) ||
      !/[a-z]/.test(value) ||
      !/[0-9]/.test(value) ||
      !/[!@#$%^&*]/.test(value)
    ) {
      return "Password is invalid  "
    }

    return true
  }
  const validateMobileNumber = (value) => {
    const mobileNumberRegex = /^[1-9]\d{9}$/
    if (!value.match(mobileNumberRegex)) {
      return "Please enter a valid mobile number"
    }

    return true
  }
  const validateEmail = (value) => {
    const emailRegex = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i // Regular expression for email validation

    if (!value.match(emailRegex)) {
      return "Please enter a valid email address"
    }

    return true // Return true if the validation passes
  }
  return { validatePassword, validateMobileNumber, validateEmail }
}
