import { Plus, Zap } from 'lucide-react'
import { Button } from './ui/button'
import { Card } from './ui/card'
import type { PopularItem } from '../types'

interface PopularItemsWidgetProps {
  items: PopularItem[]
  onAddItem: (item: PopularItem) => void
}

export function PopularItemsWidget({ items, onAddItem }: PopularItemsWidgetProps) {
  if (items.length === 0) return null

  return (
    <div className="mb-lg">
      <Card className="p-lg">
        <div className="flex items-center gap-2 mb-md">
          <Zap size={20} className="text-[rgb(var(--warning))]" />
          <h2 className="text-lg font-bold text-[rgb(var(--foreground))]">
            Quick Add - Popular Items
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-md">
          {items.map((item) => (
            <Card
              key={item.id}
              className="p-md flex flex-col items-center text-center transition-all hover:shadow-apple-md hover:scale-105"
            >
              {item.icon && (
                <div className="text-3xl mb-2" aria-hidden="true">
                  {item.icon}
                </div>
              )}
              <h3 className="text-base font-bold text-[rgb(var(--foreground))] mb-1">
                {item.displayName}
              </h3>
              <p className="text-lg font-bold text-[rgb(var(--success))] mb-md">
                ${item.price.toFixed(2)}
              </p>
              <Button
                variant="primary"
                size="sm"
                onClick={() => onAddItem(item)}
                className="w-full"
                aria-label={`Add ${item.displayName} to table`}
              >
                <Plus size={16} />
                Add
              </Button>
            </Card>
          ))}
        </div>
      </Card>
    </div>
  )
}
