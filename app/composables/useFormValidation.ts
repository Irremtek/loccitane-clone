export const useFormValidation = () => {
  const isEmail = (val: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim())
  const isRequired = (val: string) => val.trim().length > 0
  const minLength = (val: string, len: number) => val.trim().length >= len
  return { isEmail, isRequired, minLength }
}