import React from "react"
import { Tag, FileText } from "lucide-react"
import type { UseFormRegister, FieldErrors } from "react-hook-form"
import { InputField } from "../../../shared/ui/InputField"
import { FormSelect } from "../ui/form/FormSelect"
import { FormTextarea } from "../ui/form/FormTextarea"
import { categories } from "../utils/Products"
import type { NewProductType } from "../schemas/NewProductSchema"

interface Props {
  register: UseFormRegister<NewProductType>
  errors: FieldErrors<NewProductType>
}

export const BasicInfoSection: React.FC<Props> = ({ register, errors }) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <h3 className="text-lg font-bold text-neutral-900 mb-6">Información Básica</h3>

      <div className="space-y-5">
        <InputField
          label="Nombre del Producto"
          type="text"
          id="name"
          registration={register("name")}
          error={errors.name}
          placeholder="Ej: Desayuno Continental"
          icon={<Tag className="w-5 h-5" />}
        />

        <FormSelect
          label="Categoría"
          registration={register("category")}
          error={errors.category}
          icon={<Tag className="w-5 h-5" />}
        >
          <option value="">Selecciona una categoría</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </FormSelect>

        <FormTextarea
          label="Descripción"
          registration={register("description")}
          error={errors.description}
          icon={<FileText className="w-5 h-5" />}
          rows={4}
          placeholder="Describe el producto, ingredientes, preparación..."
        />
      </div>
    </div>
  )
}
