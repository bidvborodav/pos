export type TableStatus = 'available' | 'in_use' | 'ordered' | 'waiting' | 'completed' | 'on_hold'

export interface Table {
  id: string
  number: number
  capacity: number
  status: TableStatus
  currentOrder?: Order
  notes?: string
  guestCount?: number
  updatedAt: Date
}

export interface MenuItem {
  id: string
  name: string
  description?: string
  price: number
  category: string
  image?: string
  modifiers?: MenuModifier[]
  isActive: boolean
  isNew?: boolean
}

export interface MenuModifier {
  id: string
  name: string
  options: ModifierOption[]
}

export interface ModifierOption {
  id: string
  name: string
  priceAdjustment: number
}

export interface OrderItem {
  id: string
  menuItem: MenuItem
  quantity: number
  price: number
  modifiers: ModifierOption[]
  notes?: string
}

export type OrderStatus = 'pending' | 'confirmed' | 'cooking' | 'ready' | 'completed' | 'cancelled'

export interface Order {
  id: string
  orderNumber: number
  tableId: string
  status: OrderStatus
  items: OrderItem[]
  subtotal: number
  tax: number
  discount: number
  total: number
  notes?: string
  sentToKitchen: boolean
  sentAt?: Date
  completedAt?: Date
  createdAt: Date
}

export type PaymentMethod = 'cash' | 'card' | 'digital'
export type PaymentStatus = 'pending' | 'processing' | 'completed' | 'failed'

export interface Payment {
  id: string
  orderId: string
  method: PaymentMethod
  amount: number
  tip: number
  status: PaymentStatus
  transactionId?: string
  receiptNumber?: string
  processedAt?: Date
  createdAt: Date
}

export interface MenuCategory {
  id: string
  name: string
  displayOrder: number
}

export interface PopularItem {
  id: string
  menuItemId: string  // Reference to MenuItem
  displayName: string
  price: number
  icon?: string       // Optional emoji/icon
  displayOrder: number
}

// OrderWidget types
export type UserRole = 'kitchen' | 'visitor' | 'manager' | 'waiter'
export type OrderWidgetSize = 'XL' | 'L' | 'M' | 'S'

export interface OrderWidgetConfig {
  role: UserRole
  defaultSize: OrderWidgetSize
  allowedSizes: OrderWidgetSize[]
  showPrices: boolean
  showModifiers: boolean
  showNotes: boolean
  showCostBreakdown: boolean
  showTimestamps: boolean
  allowEdit: boolean
}
