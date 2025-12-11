import React from "react"
import { DollarSign, Package } from "lucide-react"
import type { UseFormRegister, FieldErrors } from "react-hook-form"
import { InputField } from "../../../shared/ui/InputField"
import type { NewProductType } from "../schemas/NewProductSchema"

interface Props {
  register: UseFormRegister<NewProductType>
  errors: FieldErrors<NewProductType>
}

export const PriceStockSection: React.FC<Props> = ({ register, errors }) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <h3 className="text-lg font-bold text-neutral-900 mb-6">Precio e Inventario</h3>

      <div className="grid sm:grid-cols-2 gap-5">
        <InputField
          label="Precio"
          type="number"
          id="price"
          placeholder="0.00"
          icon={<DollarSign className="w-5 h-5" />}
          registration={register("price", { valueAsNumber: true })}
          error={errors.price}
        />

        <InputField
          label="Stock Disponible"
          type="number"
          id="stock"
          placeholder="0"
          icon={<Package className="w-5 h-5" />}
          registration={register("stock", { valueAsNumber: true })}
          error={errors.stock}
        />
      </div>
    </div>
  )
}
