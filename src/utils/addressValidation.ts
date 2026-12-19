import type { Address } from '@/types'

export type AddressFormValues = Omit<Address, 'id'>

export type AddressErrors = Partial<Record<keyof AddressFormValues, string>>

export function validateAddress(values: AddressFormValues): AddressErrors {
  const errors: AddressErrors = {}

  if (values.name.trim().length < 2) errors.name = 'Enter the full name of the receiver.'
  if (!/^[6-9]\d{9}$/.test(values.phone)) errors.phone = 'Enter a valid 10-digit mobile number.'
  if (values.line1.trim() === '') errors.line1 = 'Enter the house number and building.'
  if (values.city.trim() === '') errors.city = 'Enter the city.'
  if (values.state.trim() === '') errors.state = 'Enter the state.'
  if (!/^[1-9]\d{5}$/.test(values.pincode)) errors.pincode = 'Enter a valid 6-digit pincode.'

  return errors
}
