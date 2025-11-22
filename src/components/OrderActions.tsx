import { Plus, CheckCircle, CreditCard } from 'lucide-react'
import { Button } from './ui/button'
import type { UserRole, OrderStatus } from '../types'

interface OrderActionsProps {
  role: UserRole
  orderStatus: OrderStatus
  tableId: string
  onConfirmOrder: () => void
  onAddItems: () => void
  onProceedToPayment: () => void
  allowEdit: boolean
}

export function OrderActions({
  role,
  orderStatus,
  onConfirmOrder,
  onAddItems,
  onProceedToPayment,
  allowEdit,
}: OrderActionsProps) {
  // Kitchen and visitor roles don't have actions
  if (role === 'kitchen' || role === 'visitor') {
    return null
  }

  const isPending = orderStatus === 'pending'
  const isConfirmed = orderStatus === 'confirmed' || orderStatus === 'cooking' || orderStatus === 'ready'

  return (
    <div className="flex flex-col sm:flex-row gap-md pt-md border-t border-[rgb(var(--border))] mt-md">
      {/* Add Items - Show for waiter/manager if they can edit */}
      {allowEdit && (
        <Button
          variant="ghost"
          size="md"
          onClick={onAddItems}
          className="flex-1"
          aria-label="Add more items to order"
        >
          <Plus size={20} />
          Add More Items
        </Button>
      )}

      {/* Confirm Order - Show only if order is pending */}
      {isPending && allowEdit && (
        <Button
          variant="primary"
          size="md"
          onClick={onConfirmOrder}
          className="flex-1"
          aria-label="Confirm order"
        >
          <CheckCircle size={20} />
          Confirm Order
        </Button>
      )}

      {/* Proceed to Payment - Show if order is confirmed */}
      {isConfirmed && (
        <Button
          variant="primary"
          size="md"
          onClick={onProceedToPayment}
          className="flex-1"
          aria-label="Proceed to payment"
        >
          <CreditCard size={20} />
          Proceed to Payment
        </Button>
      )}
    </div>
  )
}
