import React from 'react'

export const Button = ({
  children,
  variant = 'default',
  size = 'default',
  className = '',
  disabled = false,
  ...props
}) => {
  const baseClasses = 'inline-flex items-center justify-center rounded-md font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none disabled:cursor-not-allowed ring-offset-background min-h-[44px]'

  const variants = {
    default: 'bg-primary text-primary-foreground hover:bg-primary/90 hover:shadow-md hover:-translate-y-0.5 active:translate-y-0',
    outline: 'border border-input bg-background hover:bg-accent hover:text-accent-foreground hover:border-accent-foreground/20 hover:shadow-sm',
    ghost: 'hover:bg-accent hover:text-accent-foreground hover:shadow-sm',
    secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/80 hover:shadow-sm',
    link: 'text-primary underline-offset-4 hover:underline p-0 h-auto min-h-0 justify-start'
  }

  const sizes = {
    default: 'h-10 px-4 py-2 text-sm',
    sm: 'h-9 px-3 text-sm rounded-md',
    lg: 'h-11 px-8 text-base rounded-md',
    icon: 'h-10 w-10 p-0'
  }

  return (
    <button
      className={`${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`}
      disabled={disabled}
      aria-disabled={disabled}
      {...props}
    >
      {children}
    </button>
  )
}