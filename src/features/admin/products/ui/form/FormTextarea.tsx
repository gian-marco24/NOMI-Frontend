import React from "react"
import type { FieldError, UseFormRegisterReturn } from "react-hook-form"

interface Props extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string
  icon?: React.ReactNode
  registration: UseFormRegisterReturn
  error?: FieldError
}

export const FormTextarea: React.FC<Props> = ({ label, icon, registration, error, ...props }) => {
  return (
    <div>
      <label className="block text-sm font-semibold text-neutral-700 mb-2">{label}</label>

      <div className="relative">
        {icon && <div className="absolute left-3 top-3 text-neutral-400 pointer-events-none">{icon}</div>}

        <textarea
          {...registration}
          {...props}
          className={`w-full pl-11 pr-4 py-3 rounded-lg text-neutral-900 placeholder:text-neutral-400 bg-white border-2 transition-all focus:outline-none focus:ring-2 focus:ring-offset-1 resize-none ${
            error ? "border-error focus:border-error focus:ring-error/20" : "border-neutral-300 focus:border-primary-500 focus:ring-primary-500/20 hover:border-neutral-400"
          }`}
        />
      </div>

      {error && <p className="text-error text-sm font-medium mt-1">{error.message}</p>}
    </div>
  )
}
