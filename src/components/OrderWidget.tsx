import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Card } from './ui/card'
import { OrderHeader } from './OrderHeader'
import { OrderItemsList } from './OrderItemsList'
import { OrderSummary } from './OrderSummary'
import { OrderActions } from './OrderActions'
import { getRoleConfig } from '../lib/orderWidgetConfig'
import * as orderStore from '../lib/orderStore'
import { mockTables } from '../data/mockData'
import type { UserRole, OrderWidgetSize, Order } from '../types'

interface OrderWidgetProps {
  tableId: string
  role: UserRole
  allowUserResize?: boolean
  onOrderUpdate?: (order: Order) => void
}

export function OrderWidget({
  tableId,
  role,
  allowUserResize = false,
  onOrderUpdate,
}: OrderWidgetProps) {
  const navigate = useNavigate()
  const config = getRoleConfig(role)

  // Load saved size preference or use default
  const getSavedSize = (): OrderWidgetSize => {
    if (allowUserResize) {
      const saved = localStorage.getItem(`orderWidgetSize_${role}`)
      if (saved && config.allowedSizes.includes(saved as OrderWidgetSize)) {
        return saved as OrderWidgetSize
      }
    }
    return config.defaultSize
  }

  const [currentSize, setCurrentSize] = useState<OrderWidgetSize>(getSavedSize())
  const [order, setOrder] = useState<Order | undefined>()
  const [, setRefresh] = useState(0)

  // Load table data
  const table = mockTables.find(t => t.id === tableId)

  // Load order data
  useEffect(() => {
    const loadedOrder = orderStore.getTableOrder(tableId)
    setOrder(loadedOrder)
  }, [tableId])

  // Subscribe to order updates
  useEffect(() => {
    const unsubscribe = orderStore.subscribe(() => {
      const updatedOrder = orderStore.getTableOrder(tableId)
      setOrder(updatedOrder)
      if (updatedOrder && onOrderUpdate) {
        onOrderUpdate(updatedOrder)
      }
      setRefresh(prev => prev + 1)
    })
    return unsubscribe
  }, [tableId, onOrderUpdate])

  // Persist size preference
  useEffect(() => {
    if (allowUserResize) {
      localStorage.setItem(`orderWidgetSize_${role}`, currentSize)
    }
  }, [currentSize, role, allowUserResize])

  const handleSizeChange = (size: OrderWidgetSize) => {
    setCurrentSize(size)
  }

  const handleQuantityChange = (itemId: string, newQuantity: number) => {
    if (!order) return

    const item = order.items.find(i => i.id === itemId)
    if (!item) return

    if (newQuantity <= 0) {
      handleRemoveItem(itemId)
      return
    }

    // Update quantity and price
    item.quantity = newQuantity
    item.price = newQuantity * item.menuItem.price

    // Recalculate order totals
    order.subtotal = order.items.reduce((sum, i) => sum + i.price, 0)
    order.total = order.subtotal + order.tax - order.discount

    // Notify orderStore (it will trigger re-render via subscription)
    setRefresh(prev => prev + 1)
  }

  const handleRemoveItem = (itemId: string) => {
    if (!order) return

    // Filter out the item
    order.items = order.items.filter(i => i.id !== itemId)

    // Recalculate totals
    order.subtotal = order.items.reduce((sum, i) => sum + i.price, 0)
    order.total = order.subtotal + order.tax - order.discount

    // Notify orderStore
    setRefresh(prev => prev + 1)
  }

  const handleConfirmOrder = () => {
    if (!order) return

    // Update order status to confirmed
    orderStore.setOrderStatus(tableId, 'confirmed')

    // Show success message (could be toast)
    console.log(`Order confirmed for Table ${table?.number}`)
  }

  const handleAddItems = () => {
    navigate(`/menu/${tableId}`)
  }

  const handleProceedToPayment = () => {
    navigate(`/payment/${tableId}`)
  }

  // No order found
  if (!order || order.items.length === 0) {
    return (
      <Card className="p-lg">
        <div className="text-center py-xl">
          <h2 className="text-xl font-bold text-[rgb(var(--foreground))] mb-2">
            {table ? `Table ${table.number}` : 'Order'}
          </h2>
          <p className="text-[rgb(var(--muted))] mb-lg">
            No items in this order yet
          </p>
          {config.allowEdit && (
            <button
              onClick={handleAddItems}
              className="text-[rgb(var(--success))] font-medium hover:underline"
            >
              Start adding items →
            </button>
          )}
        </div>
      </Card>
    )
  }

  return (
    <Card className="p-lg">
      <OrderHeader
        tableNumber={table?.number || 0}
        guestCount={table?.guestCount}
        currentSize={currentSize}
        allowedSizes={config.allowedSizes}
        onSizeChange={handleSizeChange}
        showSizeSelector={allowUserResize && config.allowedSizes.length > 1}
      />

      <div className="mt-md">
        <OrderItemsList
          items={order.items}
          size={currentSize}
          config={config}
          onQuantityChange={config.allowEdit ? handleQuantityChange : undefined}
          onRemoveItem={config.allowEdit ? handleRemoveItem : undefined}
        />
      </div>

      <div className="mt-md">
        <OrderSummary
          subtotal={order.subtotal}
          tax={order.tax}
          discount={order.discount}
          total={order.total}
          size={currentSize}
          showBreakdown={config.showCostBreakdown}
        />
      </div>

      <OrderActions
        role={role}
        orderStatus={order.status}
        tableId={tableId}
        onConfirmOrder={handleConfirmOrder}
        onAddItems={handleAddItems}
        onProceedToPayment={handleProceedToPayment}
        allowEdit={config.allowEdit}
      />
    </Card>
  )
}
