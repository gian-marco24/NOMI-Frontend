import { User, Mail, Phone } from 'lucide-react'
import { InputField } from '../../shared/ui/InputField'
import type { UseFormRegister, FieldErrors } from 'react-hook-form'
import type { CheckoutFormData } from '../schemas/checkoutSchema'

interface ContactInfoProps {
  register: UseFormRegister<CheckoutFormData>
  errors: FieldErrors<CheckoutFormData>
}

export const ContactInfo = ({ register, errors }: ContactInfoProps) => {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h2 className="text-xl font-bold text-neutral-900 mb-6">
        Información de Contacto
      </h2>
      <div className="space-y-4">
        <InputField
          label="Nombre Completo"
          type="text"
          id="name"
          placeholder="Juan Pérez"
          icon={<User className="w-5 h-5" />}
          {...register('name')}
          error={errors.name}
        />
        <InputField
          label="Email"
          type="email"
          id="email"
          placeholder="juan@email.com"
          icon={<Mail className="w-5 h-5" />}
          {...register('email')}
          error={errors.email}
        />
        <InputField
          label="Teléfono"
          type="tel"
          id="phone"
          placeholder="+54 11 1234-5678"
          icon={<Phone className="w-5 h-5" />}
          {...register('phone')}
          error={errors.phone}
        />
      </div>
    </div>
  )
}
