import type { ButtonHTMLAttributes } from "react";

interface ButtonAnimProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  loading?: boolean;
  text: string;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
}

export const ButtonAnim = ({ 
  loading = false, 
  text, 
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  type = 'button',
  disabled,
  className = '',
  ...props 
}: ButtonAnimProps) => {
  
  const baseStyles = `
    font-semibold rounded-lg
    transition-all duration-200
    flex items-center justify-center space-x-2
    focus:outline-none focus:ring-2 focus:ring-offset-2
    disabled:cursor-not-allowed
    ${fullWidth ? 'w-full' : 'w-auto'}
  `;

  const sizeStyles = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg'
  };

  const variantStyles = {
    primary: `
      bg-primary-600 text-white
      hover:bg-primary-700 active:bg-primary-800
      focus:ring-primary-500/50
      disabled:bg-primary-300 disabled:text-primary-100
      shadow-md hover:shadow-lg
      transform hover:scale-[1.02] active:scale-[0.98]
    `,
    secondary: `
      bg-secondary-500 text-white
      hover:bg-secondary-600 active:bg-secondary-700
      focus:ring-secondary-500/50
      disabled:bg-secondary-300 disabled:text-secondary-100
      shadow-md hover:shadow-lg
      transform hover:scale-[1.02] active:scale-[0.98]
    `,
    outline: `
      bg-transparent text-primary-600 border-2 border-primary-600
      hover:bg-primary-50 active:bg-primary-100
      focus:ring-primary-500/50
      disabled:border-neutral-300 disabled:text-neutral-400 disabled:bg-transparent
      transform hover:scale-[1.02] active:scale-[0.98]
    `,
    ghost: `
      bg-transparent text-neutral-700
      hover:bg-neutral-100 active:bg-neutral-200
      focus:ring-neutral-500/50
      disabled:text-neutral-400 disabled:bg-transparent
    `
  };

  const isDisabled = disabled || loading;

  return (
    <button
      type={type}
      disabled={isDisabled}
      className={`
        cursor-pointer
        ${baseStyles}
        ${sizeStyles[size]}
        ${variantStyles[variant]}
        ${className}
      `}
      {...props}
    >
      {loading ? (
        <>
          <svg
            className="animate-spin h-5 w-5"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8v8H4z"
            />
          </svg>
          <span>Cargando...</span>
        </>
      ) : (
        <span>{text}</span>
      )}
    </button>
  );
};