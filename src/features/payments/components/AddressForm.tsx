import { MapPin } from 'lucide-react'
import { InputField } from '../../shared/ui/InputField'
import type { UseFormRegister, FieldErrors } from 'react-hook-form'
import type { CheckoutFormData } from '../schemas/checkoutSchema'

interface AddressFormProps {
  register: UseFormRegister<CheckoutFormData>
  errors: FieldErrors<CheckoutFormData>
}

export const AddressForm = ({ register, errors }: AddressFormProps) => {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h2 className="text-xl font-bold text-neutral-900 mb-6 flex items-center space-x-2">
        <MapPin className="w-6 h-6 text-primary-600" />
        <span>Dirección de Entrega</span>
      </h2>
      <div className="space-y-4">
        <InputField
          label="Dirección"
          type="text"
          id="address"
          placeholder="Av. Corrientes 1234"
          {...register('address')}
          error={errors.address}
        />
        <div className="grid sm:grid-cols-2 gap-4">
          <InputField
            label="Piso/Depto (opcional)"
            type="text"
            id="apartment"
            placeholder="Piso 3, Depto A"
            {...register('apartment')}
            error={errors.apartment}
          />
          <InputField
            label="Código Postal"
            type="text"
            id="zipcode"
            placeholder="C1043"
            {...register('zipcode')}
            error={errors.zipcode}
          />
        </div>
        <div className="relative">
          <label className="block text-sm font-semibold text-neutral-700 mb-2">
            Referencias (opcional)
          </label>
          <textarea
            id="notes"
            rows={3}
            placeholder="Timbre, portero, puntos de referencia..."
            className="w-full px-4 py-3 rounded-lg border-2 border-neutral-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 focus:outline-none transition-all resize-none"
            {...register('notes')}
          />
        </div>
      </div>
    </div>
  )
}
