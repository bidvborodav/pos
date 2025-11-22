import { Plus, Minus, Trash2, Clock, StickyNote } from 'lucide-react'
import { Button } from './ui/button'
import { Card } from './ui/card'
import type { OrderItem, OrderWidgetSize, OrderWidgetConfig } from '../types'
import { cn } from '../lib/utils'

interface OrderItemsListProps {
  items: OrderItem[]
  size: OrderWidgetSize
  config: OrderWidgetConfig
  onQuantityChange?: (itemId: string, quantity: number) => void
  onRemoveItem?: (itemId: string) => void
}

export function OrderItemsList({
  items,
  size,
  config,
  onQuantityChange,
  onRemoveItem,
}: OrderItemsListProps) {
  if (items.length === 0) {
    return (
      <div className="py-xl text-center text-[rgb(var(--muted))]">
        No items in this order
      </div>
    )
  }

  return (
    <div className="space-y-md" role="list" aria-label="Order items">
      {items.map((item, index) => (
        <OrderItemCard
          key={item.id}
          item={item}
          index={index}
          size={size}
          config={config}
          onQuantityChange={onQuantityChange}
          onRemoveItem={onRemoveItem}
        />
      ))}
    </div>
  )
}

interface OrderItemCardProps {
  item: OrderItem
  index: number
  size: OrderWidgetSize
  config: OrderWidgetConfig
  onQuantityChange?: (itemId: string, quantity: number) => void
  onRemoveItem?: (itemId: string) => void
}

function OrderItemCard({
  item,
  index,
  size,
  config,
  onQuantityChange,
  onRemoveItem,
}: OrderItemCardProps) {
  const { menuItem, quantity, price, modifiers, notes } = item

  // Size-specific rendering
  const isXL = size === 'XL'
  const isL = size === 'L'
  const isM = size === 'M'
  const isS = size === 'S'

  const canEdit = config.allowEdit && (onQuantityChange || onRemoveItem)

  return (
    <Card
      className={cn(
        "p-md transition-all",
        isXL && "p-lg",
        isS && "p-sm"
      )}
      role="listitem"
      aria-label={`${menuItem.name}, quantity ${quantity}${config.showPrices ? `, $${price.toFixed(2)}` : ''}`}
    >
      <div className="flex items-start justify-between gap-md">
        {/* Item details */}
        <div className="flex-1 min-w-0">
          {/* Title */}
          <div className="flex items-center gap-2 mb-1">
            <span className={cn(
              "font-bold text-[rgb(var(--foreground))]",
              isXL && "text-lg",
              (isL || isM) && "text-base",
              isS && "text-sm"
            )}>
              {index + 1}. {menuItem.name}
            </span>
            {notes && !isS && (
              <StickyNote size={16} className="text-[rgb(var(--warning))]" aria-label="Has special instructions" />
            )}
          </div>

          {/* Description (XL only) */}
          {isXL && menuItem.description && (
            <p className="text-sm text-[rgb(var(--muted))] mb-2">
              {menuItem.description}
            </p>
          )}

          {/* Modifiers */}
          {config.showModifiers && modifiers && modifiers.length > 0 && !isS && (
            <div className={cn(
              "text-sm text-[rgb(var(--muted))] mb-1",
              isXL && "space-y-1"
            )}>
              {isXL && <div className="font-medium">Modifiers:</div>}
              {modifiers.map((mod) => (
                <div key={mod.id} className={cn(
                  isXL && "ml-2",
                  !isXL && "inline"
                )}>
                  {isXL ? '✓ ' : '+ '}{mod.name}
                  {config.showPrices && mod.priceAdjustment > 0 && (
                    <span> (+${mod.priceAdjustment.toFixed(2)})</span>
                  )}
                  {!isXL && modifiers.indexOf(mod) < modifiers.length - 1 && ', '}
                </div>
              ))}
            </div>
          )}

          {/* Notes */}
          {config.showNotes && notes && !isS && (
            <div className={cn(
              "text-sm",
              isXL && "mt-2 p-2 bg-[rgba(var(--warning),0.1)] rounded-apple-sm"
            )}>
              {isXL && <div className="font-medium text-[rgb(var(--foreground))] mb-1">📝 Special Instructions:</div>}
              <div className="text-[rgb(var(--muted))] italic">
                {notes}
              </div>
            </div>
          )}

          {/* Timestamps (XL only, if enabled) */}
          {isXL && config.showTimestamps && (
            <div className="flex items-center gap-1 text-xs text-[rgb(var(--muted))] mt-2">
              <Clock size={14} />
              <span>Ordered: {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
            </div>
          )}
        </div>

        {/* Price and controls */}
        <div className="flex flex-col items-end gap-2">
          {/* Price */}
          {config.showPrices && (
            <div className={cn(
              "font-bold text-[rgb(var(--foreground))]",
              isXL && "text-lg",
              (isL || isM) && "text-base",
              isS && "text-sm"
            )}>
              ${price.toFixed(2)}
            </div>
          )}

          {/* Edit controls */}
          {canEdit && !isS && (
            <div className="flex items-center gap-1">
              {onQuantityChange && (
                <>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onQuantityChange(item.id, quantity - 1)}
                    disabled={quantity <= 1}
                    aria-label="Decrease quantity"
                    className="min-w-[32px] h-[32px] p-1"
                  >
                    <Minus size={16} />
                  </Button>
                  <span className="min-w-[24px] text-center font-medium">
                    {quantity}
                  </span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onQuantityChange(item.id, quantity + 1)}
                    aria-label="Increase quantity"
                    className="min-w-[32px] h-[32px] p-1"
                  >
                    <Plus size={16} />
                  </Button>
                </>
              )}
              {onRemoveItem && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onRemoveItem(item.id)}
                  aria-label={`Remove ${menuItem.name}`}
                  className="min-w-[32px] h-[32px] p-1 text-[rgb(var(--error))] hover:bg-[rgba(var(--error),0.1)]"
                >
                  <Trash2 size={16} />
                </Button>
              )}
            </div>
          )}

          {/* Quantity display (S size or read-only) */}
          {(!canEdit || isS) && quantity > 1 && (
            <span className="text-sm text-[rgb(var(--muted))]">
              ×{quantity}
            </span>
          )}
        </div>
      </div>
    </Card>
  )
}
