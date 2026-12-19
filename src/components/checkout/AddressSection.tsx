import { MapPin, Plus } from 'lucide-react'
import { useState } from 'react'
import { useAppDispatch, useAppSelector } from '@/app/hooks'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import {
  addAddress,
  selectAddress,
  selectAddresses,
  selectSelectedAddress,
} from '@/features/checkout/checkoutSlice'
import { cn } from '@/lib/utils'
import type { Address } from '@/types'
import AddressCard from './AddressCard'
import AddressForm from './AddressForm'

type DialogMode = 'choose' | 'add'

export default function AddressSection() {
  const dispatch = useAppDispatch()
  const addresses = useAppSelector(selectAddresses)
  const selectedAddress = useAppSelector(selectSelectedAddress)

  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [dialogMode, setDialogMode] = useState<DialogMode>('choose')

  function openDialog(mode: DialogMode) {
    setDialogMode(mode)
    setIsDialogOpen(true)
  }

  function handleSelectAddress(addressId: string) {
    dispatch(selectAddress(addressId))
    setIsDialogOpen(false)
  }

  function handleSaveAddress(address: Address) {
    dispatch(addAddress(address))
    setIsDialogOpen(false)
  }

  function handleCancelAddAddress() {
    // Go back to the address list, or close the dialog if there is nothing to choose from.
    if (addresses.length > 0) {
      setDialogMode('choose')
    } else {
      setIsDialogOpen(false)
    }
  }

  return (
    <section aria-labelledby="address-heading" className="rounded-2xl border border-border bg-card p-5 sm:p-6">
      <div className="flex items-center justify-between gap-4">
        <h2 id="address-heading" className="flex items-center gap-2 text-lg font-semibold">
          <MapPin className="size-5 text-primary" aria-hidden="true" /> Delivery address
        </h2>
        {selectedAddress && (
          <Button variant="outline" size="sm" onClick={() => openDialog('choose')}>
            Change
          </Button>
        )}
      </div>

      <div className="mt-4">
        {selectedAddress ? (
          <AddressCard address={selectedAddress} />
        ) : (
          <div className="rounded-xl border border-dashed border-destructive/40 bg-destructive/5 p-4">
            <p className="text-sm font-medium text-destructive">Please add a delivery address to continue.</p>
            <Button size="sm" className="mt-3" onClick={() => openDialog('add')}>
              <Plus /> Add address
            </Button>
          </div>
        )}
      </div>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-h-[90svh] overflow-y-auto sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>{dialogMode === 'choose' ? 'Choose a delivery address' : 'Add a new address'}</DialogTitle>
            <DialogDescription>
              {dialogMode === 'choose'
                ? 'Your order will be delivered to the address you select.'
                : 'This address is saved on this device only.'}
            </DialogDescription>
          </DialogHeader>

          {dialogMode === 'choose' ? (
            <>
              <RadioGroup
                value={selectedAddress?.id ?? ''}
                onValueChange={handleSelectAddress}
                aria-label="Saved addresses"
                className="gap-3"
              >
                {addresses.map((address) => (
                  <label
                    key={address.id}
                    htmlFor={`address-option-${address.id}`}
                    className={cn(
                      'flex cursor-pointer gap-3 rounded-xl border p-4 transition-colors',
                      address.id === selectedAddress?.id
                        ? 'border-primary bg-saffron-soft/50'
                        : 'border-border hover:border-foreground/40',
                    )}
                  >
                    <RadioGroupItem value={address.id} id={`address-option-${address.id}`} className="mt-0.5" />
                    <AddressCard address={address} />
                  </label>
                ))}
              </RadioGroup>
              <Button variant="outline" className="w-full" onClick={() => setDialogMode('add')}>
                <Plus /> Add a new address
              </Button>
            </>
          ) : (
            <AddressForm
              onSave={handleSaveAddress}
              onCancel={handleCancelAddAddress}
            />
          )}
        </DialogContent>
      </Dialog>
    </section>
  )
}
