import React from "react"
import type { FieldError, UseFormRegisterReturn } from "react-hook-form"

interface Props {
  label: string
  icon?: React.ReactNode
  registration: UseFormRegisterReturn
  error?: FieldError
  children: React.ReactNode
}

export const FormSelect: React.FC<Props> = ({ label, icon, registration, error, children }) => {
  return (
    <div>
      <label className="block text-sm font-semibold text-neutral-700 mb-2">{label}</label>

      <div className="relative">
        {icon && <div className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 pointer-events-none">{icon}</div>}

        <select
          {...registration}
          className={`w-full pl-11 pr-4 py-3 rounded-lg text-neutral-900 bg-white border-2 transition-all focus:outline-none focus:ring-2 focus:ring-offset-1 cursor-pointer ${
            error ? "border-error focus:border-error focus:ring-error/20" : "border-neutral-300 focus:border-primary-500 focus:ring-primary-500/20 hover:border-neutral-400"
          }`}
        >
          {children}
        </select>
      </div>

      {error && <p className="text-error text-sm font-medium mt-1">{error.message}</p>}
    </div>
  )
}
