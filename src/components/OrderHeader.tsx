import { Users } from 'lucide-react'
import type { OrderWidgetSize } from '../types'
import { cn } from '../lib/utils'

interface OrderHeaderProps {
  tableNumber: number
  guestCount?: number
  currentSize: OrderWidgetSize
  allowedSizes: OrderWidgetSize[]
  onSizeChange: (size: OrderWidgetSize) => void
  showSizeSelector?: boolean
}

export function OrderHeader({
  tableNumber,
  guestCount,
  currentSize,
  allowedSizes,
  onSizeChange,
  showSizeSelector = true,
}: OrderHeaderProps) {
  const sizes: OrderWidgetSize[] = ['XL', 'L', 'M', 'S']

  return (
    <div className="flex items-center justify-between pb-md border-b border-[rgb(var(--border))]">
      <div className="flex items-center gap-md">
        <h2 className="text-xl font-bold text-[rgb(var(--foreground))]">
          Table {tableNumber}
        </h2>
        {guestCount && (
          <div className="flex items-center gap-1 text-sm text-[rgb(var(--muted))]">
            <Users size={16} />
            <span>{guestCount} {guestCount === 1 ? 'guest' : 'guests'}</span>
          </div>
        )}
      </div>

      {showSizeSelector && allowedSizes.length > 1 && (
        <div
          className="flex gap-1 bg-[rgba(var(--muted),0.1)] p-1 rounded-apple-md"
          role="radiogroup"
          aria-label="Display size"
        >
          {sizes.map((size) => {
            const isAllowed = allowedSizes.includes(size)
            const isActive = currentSize === size

            if (!isAllowed) return null

            return (
              <button
                key={size}
                onClick={() => onSizeChange(size)}
                className={cn(
                  "px-md py-sm text-sm font-medium rounded-apple-sm transition-all",
                  "min-w-[40px] min-h-[32px]",
                  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2",
                  isActive
                    ? "bg-[rgb(var(--success))] text-white shadow-apple-sm"
                    : "text-[rgb(var(--foreground))] hover:bg-[rgba(var(--muted),0.2)]"
                )}
                role="radio"
                aria-checked={isActive}
                aria-label={`Change display size to ${size}`}
              >
                {size}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
