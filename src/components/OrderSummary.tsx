import type { OrderWidgetSize } from '../types'
import { cn } from '../lib/utils'

interface OrderSummaryProps {
  subtotal: number
  tax: number
  discount: number
  total: number
  size: OrderWidgetSize
  showBreakdown: boolean
}

export function OrderSummary({
  subtotal,
  tax,
  discount,
  total,
  size,
  showBreakdown,
}: OrderSummaryProps) {
  const isXL = size === 'XL'
  const isS = size === 'S'

  return (
    <div className={cn(
      "border-t border-[rgb(var(--border))] pt-md",
      isXL && "pt-lg"
    )}>
      {/* Detailed breakdown (XL/L with showBreakdown enabled) */}
      {showBreakdown && !isS && (
        <div className="space-y-1 mb-md">
          {isXL && (
            <div className="text-sm font-medium text-[rgb(var(--foreground))] mb-2">
              SUMMARY
            </div>
          )}
          <div className="flex items-center justify-between text-sm text-[rgb(var(--muted))]">
            <span>Subtotal:</span>
            <span className="font-medium">${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex items-center justify-between text-sm text-[rgb(var(--muted))]">
            <span>Tax ({((tax / subtotal) * 100).toFixed(0)}%):</span>
            <span className="font-medium">${tax.toFixed(2)}</span>
          </div>
          {discount > 0 && (
            <div className="flex items-center justify-between text-sm text-[rgb(var(--success))]">
              <span>Discount:</span>
              <span className="font-medium">-${discount.toFixed(2)}</span>
            </div>
          )}
          <div className="border-t border-[rgb(var(--border))] my-1"></div>
        </div>
      )}

      {/* Total */}
      <div className={cn(
        "flex items-center justify-between",
        isXL && "text-xl",
        size === 'L' && "text-lg",
        size === 'M' && "text-base",
        isS && "text-sm"
      )}>
        <span className="font-bold text-[rgb(var(--foreground))]">
          {isS ? 'Total:' : 'TOTAL:'}
        </span>
        <span className="font-bold text-[rgb(var(--foreground))]">
          ${total.toFixed(2)}
        </span>
      </div>

      {/* Item count for S size */}
      {isS && (
        <div className="text-xs text-[rgb(var(--muted))] mt-1 text-right">
          {Math.round(subtotal / total * 100) !== 100 && `Incl. tax`}
        </div>
      )}
    </div>
  )
}
