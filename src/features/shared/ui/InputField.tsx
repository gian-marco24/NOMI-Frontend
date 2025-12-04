import type { InputHTMLAttributes, ReactNode } from "react";
import type { FieldError, UseFormRegisterReturn } from "react-hook-form";

interface InputFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: FieldError;
  registration?: UseFormRegisterReturn;
  icon?: ReactNode;
  helperText?: string;
}

export const InputField = ({ 
  label, 
  error, 
  registration,
  icon,
  helperText,
  className = '',
  ...props 
}: InputFieldProps) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-semibold text-neutral-700 mb-2">
          {label}
        </label>
      )}
      
      <div className="relative">
        {icon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 pointer-events-none">
            {icon}
          </div>
        )}
        <input
          className={`
            w-full rounded-lg py-3
            ${icon ? 'pl-11 pr-4' : 'px-4'}
            text-neutral-900 placeholder:text-neutral-400
            bg-white border-2 
            transition-all duration-200
            focus:outline-none focus:ring-2 focus:ring-offset-1
            disabled:bg-neutral-100 disabled:cursor-not-allowed disabled:text-neutral-500
            ${
              error
                ? 'border-error focus:border-error focus:ring-error/20'
                : 'border-neutral-300 focus:border-primary-500 focus:ring-primary-500/20 hover:border-neutral-400'
            }
            ${className}
          `}
          {...props}
          {...registration}
        />
      </div>

      {error ? (
        <div className="flex items-start mt-2 space-x-1">
          <svg 
            className="w-4 h-4 text-error mt-0.5 shrink-0" 
            fill="currentColor" 
            viewBox="0 0 20 20"
          >
            <path 
              fillRule="evenodd" 
              d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" 
              clipRule="evenodd" 
            />
          </svg>
          <p className="text-error text-sm font-medium">{error.message}</p>
        </div>
      ) : helperText ? (
        <div className="flex items-start mt-2 space-x-1">
          <svg 
            className="w-4 h-4 text-neutral-500 mt-0.5 shrink-0" 
            fill="currentColor" 
            viewBox="0 0 20 20"
          >
            <path 
              fillRule="evenodd" 
              d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" 
              clipRule="evenodd" 
            />
          </svg>
          <p className="text-neutral-500 text-sm">
            {helperText}
          </p>
        </div>
      ) : null}
    </div>
  );
};