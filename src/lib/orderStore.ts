import type { Order, OrderItem } from '../types'

// Simple Map-based storage for table orders
const orders = new Map<string, Order>()

// Subscribers for state changes
const listeners: Set<() => void> = new Set()

// Notify all subscribers of changes
const notify = () => {
  listeners.forEach(fn => fn())
}

/**
 * Subscribe to order changes
 * @param callback Function to call when orders change
 * @returns Unsubscribe function
 */
export const subscribe = (callback: () => void): (() => void) => {
  listeners.add(callback)
  return () => listeners.delete(callback)
}

/**
 * Get order for a specific table
 * @param tableId The table ID
 * @returns Order if exists, undefined otherwise
 */
export const getTableOrder = (tableId: string): Order | undefined => {
  return orders.get(tableId)
}

/**
 * Get all table IDs that have orders
 * @returns Array of table IDs
 */
export const getTablesWithOrders = (): string[] => {
  return Array.from(orders.keys())
}

/**
 * Add item to a table's order (creates order if doesn't exist)
 * @param tableId The table ID
 * @param item The order item to add
 */
export const addItemToTable = (tableId: string, item: OrderItem): void => {
  const existingOrder = orders.get(tableId)

  if (existingOrder) {
    // Check if item already exists, increase quantity
    const existingItem = existingOrder.items.find(
      i => i.menuItem.id === item.menuItem.id
    )

    if (existingItem) {
      existingItem.quantity += item.quantity
      existingItem.price = existingItem.quantity * existingItem.menuItem.price
    } else {
      existingOrder.items.push(item)
    }

    // Recalculate totals
    existingOrder.subtotal = existingOrder.items.reduce(
      (sum, i) => sum + i.price,
      0
    )
    existingOrder.total = existingOrder.subtotal + existingOrder.tax - existingOrder.discount
  } else {
    // Create new order
    const newOrder: Order = {
      id: `order-${Date.now()}`,
      orderNumber: Date.now(),
      tableId,
      items: [item],
      status: 'pending',
      subtotal: item.price,
      tax: 0,
      discount: 0,
      total: item.price,
      sentToKitchen: false,
      createdAt: new Date(),
    }
    orders.set(tableId, newOrder)
  }

  notify()
}

/**
 * Update order status
 * @param tableId The table ID
 * @param status New order status
 */
export const setOrderStatus = (tableId: string, status: Order['status']): void => {
  const order = orders.get(tableId)
  if (order) {
    order.status = status
    notify()
  }
}

/**
 * Clear/remove order for a table
 * @param tableId The table ID
 */
export const clearTableOrder = (tableId: string): void => {
  orders.delete(tableId)
  notify()
}

/**
 * Get total for a table's order
 * @param tableId The table ID
 * @returns Total amount or 0 if no order
 */
export const getTableTotal = (tableId: string): number => {
  const order = orders.get(tableId)
  return order ? order.total : 0
}

/**
 * Get item count for a table's order
 * @param tableId The table ID
 * @returns Number of items
 */
export const getTableItemCount = (tableId: string): number => {
  const order = orders.get(tableId)
  if (!order) return 0
  return order.items.reduce((sum, item) => sum + item.quantity, 0)
}
