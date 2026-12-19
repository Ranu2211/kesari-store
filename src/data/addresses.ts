import type { Address } from '@/types'

/** Addresses the mock customer has already saved to their account. */
export const SAVED_ADDRESSES: Address[] = [
  {
    id: 'addr-home',
    name: 'Aanya Sharma',
    phone: '9876543210',
    line1: 'Flat 402, Gulmohar Residency',
    line2: '14th Cross, Indiranagar',
    city: 'Bengaluru',
    state: 'Karnataka',
    pincode: '560038',
    label: 'Home',
  },
  {
    id: 'addr-work',
    name: 'Aanya Sharma',
    phone: '9876543210',
    line1: '3rd Floor, Prestige Tech Park',
    line2: 'Marathahalli Outer Ring Road',
    city: 'Bengaluru',
    state: 'Karnataka',
    pincode: '560103',
    label: 'Work',
  },
]
