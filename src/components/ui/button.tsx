import * as React from "react"
import { cn } from "../../lib/utils"

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'destructive' | 'ghost' | 'outline'
  size?: 'sm' | 'md' | 'lg'
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', children, ...props }, ref) => {
    return (
      <button
        className={cn(
          // Base styles
          "inline-flex items-center justify-center gap-2 rounded-apple-md font-medium",
          "transition-all duration-base",
          "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2",
          "disabled:opacity-50 disabled:cursor-not-allowed",
          "touch-action-manipulation select-none",

          // Size variants
          size === 'sm' && "min-h-[40px] px-md py-sm text-sm",
          size === 'md' && "min-h-touch-target px-lg py-md text-base",
          size === 'lg' && "min-h-touch-target-comfortable px-xl py-lg text-lg",

          // Color variants
          variant === 'primary' && "bg-[rgb(var(--success))] text-white hover:opacity-90 active:opacity-80 focus-visible:outline-[rgb(var(--success))]",
          variant === 'secondary' && "bg-[rgb(var(--warning))] text-white hover:opacity-90 active:opacity-80 focus-visible:outline-[rgb(var(--warning))]",
          variant === 'destructive' && "bg-[rgb(var(--error))] text-white hover:opacity-90 active:opacity-80 focus-visible:outline-[rgb(var(--error))]",
          variant === 'ghost' && "bg-transparent text-[rgb(var(--foreground))] hover:bg-[rgba(var(--muted),0.1)] active:bg-[rgba(var(--muted),0.2)]",
          variant === 'outline' && "border-2 border-[rgb(var(--border))] bg-transparent text-[rgb(var(--foreground))] hover:bg-[rgba(var(--muted),0.05)]",

          className
        )}
        ref={ref}
        {...props}
      >
        {children}
      </button>
    )
  }
)

Button.displayName = "Button"

export { Button }
