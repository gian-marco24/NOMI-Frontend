import React from "react"
import type { UseFormRegister, FieldErrors, UseFormSetValue } from "react-hook-form"
import { badges } from "../utils/Products"
import type { NewProductType } from "../schemas/NewProductSchema"

interface Props {
  register: UseFormRegister<NewProductType>
  errors: FieldErrors<NewProductType>
  setValue: UseFormSetValue<NewProductType>
}

export const AdditionalDetailsSection: React.FC<Props> = ({ register, errors }) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <h3 className="text-lg font-bold text-neutral-900 mb-6">Detalles Adicionales</h3>

      <div className="space-y-5">
        <div>
          <label className="block text-sm font-semibold text-neutral-700 mb-2">Tiempo de Preparación</label>
          <div>
            <input
              {...register("prepTime")}
              id="prepTime"
              placeholder="Ej: 15-20 min"
              className={`w-full pl-4 pr-4 py-3 rounded-lg text-neutral-900 placeholder:text-neutral-400 bg-white border-2 transition-all focus:outline-none focus:ring-2 focus:ring-offset-1 resize-none ${
                errors.prepTime ? "border-error focus:border-error focus:ring-error/20" : "border-neutral-300 focus:border-primary-500 focus:ring-primary-500/20 hover:border-neutral-400"
              }`}
            />
            <p className="text-xs text-neutral-400 mt-1">Formato: XX-XX min</p>
            {errors.prepTime && <p className="text-error text-sm font-medium mt-1">{errors.prepTime.message}</p>}
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-neutral-700 mb-3">Badge (opcional)</label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {badges.map((badge) => (
              <label key={badge.value} className="relative cursor-pointer">
                <input type="radio" value={badge.value} {...register("badge")} className="peer sr-only" />
                <div
                  className={`${badge.color} text-white px-4 py-2 rounded-lg text-center font-semibold text-sm opacity-40 peer-checked:opacity-100 peer-checked:scale-105 peer-checked:shadow-lg transition-all hover:opacity-70`}
                >
                  {badge.label}
                </div>
              </label>
            ))}
          </div>
          {errors.badge && <p className="text-error text-sm font-medium mt-2">{errors.badge.message}</p>}
        </div>

        <div>
          <label className="flex items-center space-x-3 cursor-pointer">
            <input type="checkbox" id="active" {...register("active")} className="w-5 h-5 rounded border-2 border-neutral-300 text-primary-600 focus:ring-2 focus:ring-primary-500 focus:ring-offset-0 cursor-pointer transition-colors" />
            <span className="text-sm font-medium text-neutral-700">Producto activo (visible en el menú)</span>
          </label>
        </div>
      </div>
    </div>
  )
}
