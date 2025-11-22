# Complete POS System Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Complete the restaurant POS system with Order Management, Payment Processing, and backend integration

**Architecture:** React frontend with local state management, mock data for POC, future Prisma + PostgreSQL backend with AdminJS admin panel

**Tech Stack:** React 18, TypeScript, Vite, Tailwind CSS v3, React Router v7, Lucide React icons

---

## Current State

✅ **Completed:**
- Table Management Dashboard with status tracking
- Menu selection with categories and shopping cart
- Theme system (light/dark/system modes)
- Responsive design (mobile to desktop)
- Touch-optimized UI (48px+ targets)
- CSS variables theming system
- Base UI components (Button, Card)

⏳ **Pending:**
- Order Management interface
- Payment Processing interface
- Backend integration (Prisma + PostgreSQL + AdminJS)
- Full WCAG 2.2 AA accessibility compliance

---

## Task 1: Fix MenuCategory Import Error

**Files:**
- Modify: `src/data/mockData.ts:1`

**Step 1: Verify current import**

Check: `src/data/mockData.ts` line 1
Current: `import { Table, MenuItem, MenuCategory } from '@/types/index'`

**Step 2: Test if browser cache is the issue**

Action: Hard refresh browser (Cmd+Shift+R on Mac, Ctrl+Shift+R on Windows)
Expected: Error should disappear if import fix already worked

**Step 3: If error persists, use relative import**

```typescript
import { Table, MenuItem, MenuCategory } from '../types'
```

**Step 4: Verify fix**

Action: Refresh browser, check console for errors
Expected: No "MenuCategory" import errors

**Step 5: Commit**

```bash
git add src/data/mockData.ts
git commit -m "fix: resolve MenuCategory import error"
```

---

## Task 2: Create Order Context for State Management

**Files:**
- Create: `src/contexts/OrderContext.tsx`
- Create: `src/hooks/useOrder.ts`

**Step 1: Write OrderContext with TypeScript types**

```typescript
// src/contexts/OrderContext.tsx
import React, { createContext, useContext, useState, ReactNode } from 'react'
import { Order, OrderItem, Table } from '@/types/index'

interface OrderContextType {
  currentOrder: Order | null
  currentTable: Table | null
  startOrder: (table: Table) => void
  addItem: (item: OrderItem) => void
  removeItem: (itemId: string) => void
  updateQuantity: (itemId: string, quantity: number) => void
  clearOrder: () => void
  calculateTotals: () => { subtotal: number; tax: number; total: number }
}

const OrderContext = createContext<OrderContextType | undefined>(undefined)

export function OrderProvider({ children }: { children: ReactNode }) {
  const [currentOrder, setCurrentOrder] = useState<Order | null>(null)
  const [currentTable, setCurrentTable] = useState<Table | null>(null)

  const startOrder = (table: Table) => {
    const newOrder: Order = {
      id: Date.now().toString(),
      orderNumber: Math.floor(Math.random() * 10000),
      tableId: table.id,
      status: 'pending',
      items: [],
      subtotal: 0,
      tax: 0,
      discount: 0,
      total: 0,
      sentToKitchen: false,
      createdAt: new Date(),
    }
    setCurrentOrder(newOrder)
    setCurrentTable(table)
  }

  const addItem = (item: OrderItem) => {
    if (!currentOrder) return

    const existingItem = currentOrder.items.find(i => i.menuItem.id === item.menuItem.id)

    if (existingItem) {
      setCurrentOrder({
        ...currentOrder,
        items: currentOrder.items.map(i =>
          i.id === existingItem.id
            ? { ...i, quantity: i.quantity + item.quantity, price: (i.quantity + item.quantity) * i.menuItem.price }
            : i
        ),
      })
    } else {
      setCurrentOrder({
        ...currentOrder,
        items: [...currentOrder.items, item],
      })
    }
  }

  const removeItem = (itemId: string) => {
    if (!currentOrder) return

    const item = currentOrder.items.find(i => i.id === itemId)
    if (!item) return

    if (item.quantity > 1) {
      setCurrentOrder({
        ...currentOrder,
        items: currentOrder.items.map(i =>
          i.id === itemId
            ? { ...i, quantity: i.quantity - 1, price: (i.quantity - 1) * i.menuItem.price }
            : i
        ),
      })
    } else {
      setCurrentOrder({
        ...currentOrder,
        items: currentOrder.items.filter(i => i.id !== itemId),
      })
    }
  }

  const updateQuantity = (itemId: string, quantity: number) => {
    if (!currentOrder || quantity < 0) return

    if (quantity === 0) {
      removeItem(itemId)
      return
    }

    setCurrentOrder({
      ...currentOrder,
      items: currentOrder.items.map(i =>
        i.id === itemId
          ? { ...i, quantity, price: quantity * i.menuItem.price }
          : i
      ),
    })
  }

  const clearOrder = () => {
    setCurrentOrder(null)
    setCurrentTable(null)
  }

  const calculateTotals = () => {
    if (!currentOrder) return { subtotal: 0, tax: 0, total: 0 }

    const subtotal = currentOrder.items.reduce((sum, item) => sum + item.price, 0)
    const tax = subtotal * 0.08 // 8% tax rate
    const total = subtotal + tax - currentOrder.discount

    return { subtotal, tax, total }
  }

  return (
    <OrderContext.Provider
      value={{
        currentOrder,
        currentTable,
        startOrder,
        addItem,
        removeItem,
        updateQuantity,
        clearOrder,
        calculateTotals,
      }}
    >
      {children}
    </OrderContext.Provider>
  )
}

export function useOrderContext() {
  const context = useContext(OrderContext)
  if (!context) {
    throw new Error('useOrderContext must be used within OrderProvider')
  }
  return context
}
```

**Step 2: Create convenience hook**

```typescript
// src/hooks/useOrder.ts
export { useOrderContext as useOrder } from '@/contexts/OrderContext'
```

**Step 3: Add OrderProvider to App**

Modify: `src/App.tsx`

```typescript
import { OrderProvider } from '@/contexts/OrderContext'

function App() {
  return (
    <ThemeProvider>
      <OrderProvider>
        <BrowserRouter>
          <Routes>
            {/* existing routes */}
          </Routes>
        </BrowserRouter>
      </OrderProvider>
    </ThemeProvider>
  )
}
```

**Step 4: Test context availability**

Action: Add `console.log` in Menu component to verify context
Expected: No errors, context accessible

**Step 5: Commit**

```bash
git add src/contexts/OrderContext.tsx src/hooks/useOrder.ts src/App.tsx
git commit -m "feat: add order context for state management"
```

---

## Task 3: Build Order Review Page

**Files:**
- Modify: `src/pages/Orders.tsx`
- Create: `src/components/OrderSummary.tsx`

**Step 1: Create OrderSummary component**

```typescript
// src/components/OrderSummary.tsx
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Order } from '@/types/index'

interface OrderSummaryProps {
  order: Order
  onEditItem?: (itemId: string) => void
  onRemoveItem?: (itemId: string) => void
  showActions?: boolean
}

export function OrderSummary({
  order,
  onEditItem,
  onRemoveItem,
  showActions = true
}: OrderSummaryProps) {
  const subtotal = order.items.reduce((sum, item) => sum + item.price, 0)
  const tax = subtotal * 0.08
  const total = subtotal + tax - order.discount

  return (
    <Card className="p-lg">
      <h2 className="text-xl font-bold mb-md">Order Summary</h2>

      <div className="space-y-md mb-lg">
        {order.items.map((item) => (
          <div key={item.id} className="flex items-center justify-between pb-md border-b border-[rgb(var(--border))]">
            <div className="flex-1">
              <div className="font-medium">{item.quantity}x {item.menuItem.name}</div>
              {item.modifiers.length > 0 && (
                <div className="text-sm text-[rgb(var(--muted))]">
                  {item.modifiers.map(m => m.name).join(', ')}
                </div>
              )}
              {item.notes && (
                <div className="text-sm text-[rgb(var(--muted))] italic">Note: {item.notes}</div>
              )}
            </div>
            <div className="flex items-center gap-md">
              <span className="font-bold">${item.price.toFixed(2)}</span>
              {showActions && (
                <div className="flex gap-sm">
                  {onEditItem && (
                    <Button variant="ghost" size="sm" onClick={() => onEditItem(item.id)}>
                      Edit
                    </Button>
                  )}
                  {onRemoveItem && (
                    <Button variant="destructive" size="sm" onClick={() => onRemoveItem(item.id)}>
                      Remove
                    </Button>
                  )}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="space-y-sm">
        <div className="flex justify-between text-base">
          <span>Subtotal:</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-base">
          <span>Tax (8%):</span>
          <span>${tax.toFixed(2)}</span>
        </div>
        {order.discount > 0 && (
          <div className="flex justify-between text-base text-[rgb(var(--success))]">
            <span>Discount:</span>
            <span>-${order.discount.toFixed(2)}</span>
          </div>
        )}
        <div className="flex justify-between text-2xl font-bold pt-md border-t border-[rgb(var(--border))]">
          <span>Total:</span>
          <span>${total.toFixed(2)}</span>
        </div>
      </div>
    </Card>
  )
}
```

**Step 2: Build Orders page**

```typescript
// src/pages/Orders.tsx
import { useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, Send } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { OrderSummary } from '@/components/OrderSummary'
import { useOrder } from '@/hooks/useOrder'

export function Orders() {
  const navigate = useNavigate()
  const { orderId } = useParams()
  const { currentOrder, currentTable, removeItem, clearOrder } = useOrder()

  if (!currentOrder || !currentTable) {
    return (
      <div className="min-h-screen bg-[rgb(var(--background))] text-[rgb(var(--foreground))] flex items-center justify-center p-lg">
        <Card className="p-xl text-center">
          <h1 className="text-2xl font-bold mb-md">No Active Order</h1>
          <p className="text-[rgb(var(--muted))] mb-lg">Start an order from the tables page</p>
          <Button onClick={() => navigate('/tables')}>Go to Tables</Button>
        </Card>
      </div>
    )
  }

  const handleSendToKitchen = () => {
    // In a real app, this would send to backend
    console.log('Sending order to kitchen:', currentOrder)
    navigate(`/payment/${currentOrder.id}`)
  }

  const handleAddMoreItems = () => {
    navigate(`/menu/${currentTable.id}`)
  }

  return (
    <div className="min-h-screen bg-[rgb(var(--background))] text-[rgb(var(--foreground))]">
      <header className="sticky top-0 z-10 bg-[rgb(var(--background))] border-b border-[rgb(var(--border))] shadow-apple-sm">
        <div className="max-w-4xl mx-auto px-lg py-md flex items-center justify-between">
          <div className="flex items-center gap-md">
            <Button
              variant="ghost"
              size="md"
              onClick={handleAddMoreItems}
              aria-label="Back to menu"
            >
              <ArrowLeft size={20} />
            </Button>
            <div>
              <h1 className="text-xl font-bold">Review Order</h1>
              <p className="text-sm text-[rgb(var(--muted))]">Table {currentTable.number}</p>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-lg py-lg space-y-lg">
        <OrderSummary
          order={currentOrder}
          onRemoveItem={removeItem}
          showActions={true}
        />

        <Card className="p-lg">
          <h3 className="text-lg font-bold mb-md">Special Instructions</h3>
          <textarea
            className="w-full min-h-[100px] p-md rounded-apple-md border border-[rgb(var(--border))] bg-white text-[rgb(var(--foreground))]"
            placeholder="Add any special requests or dietary requirements..."
            aria-label="Special instructions"
          />
        </Card>

        <div className="flex gap-md">
          <Button
            variant="outline"
            size="lg"
            onClick={handleAddMoreItems}
            className="flex-1"
          >
            Add More Items
          </Button>
          <Button
            variant="primary"
            size="lg"
            onClick={handleSendToKitchen}
            className="flex-1"
          >
            <Send size={20} className="mr-2" />
            Send to Kitchen & Pay
          </Button>
        </div>

        <Button
          variant="destructive"
          size="md"
          onClick={() => {
            if (confirm('Cancel this order?')) {
              clearOrder()
              navigate('/tables')
            }
          }}
          className="w-full"
        >
          Cancel Order
        </Button>
      </div>
    </div>
  )
}
```

**Step 3: Test order flow**

Action: Navigate through Tables → Menu → Add items → Orders
Expected: Order summary displays correctly, buttons work

**Step 4: Commit**

```bash
git add src/pages/Orders.tsx src/components/OrderSummary.tsx
git commit -m "feat: add order review page with summary"
```

---

## Task 4: Build Payment Interface

**Files:**
- Modify: `src/pages/Payment.tsx`

**Step 1: Create payment page with method selection**

```typescript
// src/pages/Payment.tsx
import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, CreditCard, Banknote, Smartphone, Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { OrderSummary } from '@/components/OrderSummary'
import { useOrder } from '@/hooks/useOrder'
import { PaymentMethod, PaymentStatus } from '@/types/index'
import { cn } from '@/lib/utils'

export function Payment() {
  const navigate = useNavigate()
  const { orderId } = useParams()
  const { currentOrder, currentTable, clearOrder, calculateTotals } = useOrder()

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('card')
  const [tipPercent, setTipPercent] = useState<number>(0)
  const [customTip, setCustomTip] = useState<string>('')
  const [paymentStatus, setPaymentStatus] = useState<PaymentStatus>('pending')
  const [isProcessing, setIsProcessing] = useState(false)

  if (!currentOrder || !currentTable) {
    navigate('/tables')
    return null
  }

  const { subtotal, tax, total } = calculateTotals()
  const tipAmount = tipPercent > 0
    ? total * (tipPercent / 100)
    : parseFloat(customTip) || 0
  const finalTotal = total + tipAmount

  const handlePayment = async () => {
    setIsProcessing(true)
    setPaymentStatus('processing')

    // Simulate payment processing
    setTimeout(() => {
      setPaymentStatus('completed')
      setIsProcessing(false)

      // Show success, then clear and return to tables
      setTimeout(() => {
        clearOrder()
        navigate('/tables')
      }, 2000)
    }, 2000)
  }

  if (paymentStatus === 'completed') {
    return (
      <div className="min-h-screen bg-[rgb(var(--background))] text-[rgb(var(--foreground))] flex items-center justify-center p-lg">
        <Card className="p-2xl text-center max-w-md">
          <div className="w-20 h-20 bg-[rgb(var(--success))] rounded-full flex items-center justify-center mx-auto mb-lg">
            <Check size={48} className="text-white" />
          </div>
          <h1 className="text-3xl font-bold mb-md">Payment Successful!</h1>
          <p className="text-[rgb(var(--muted))] mb-md">
            Table {currentTable.number} • Order #{currentOrder.orderNumber}
          </p>
          <p className="text-2xl font-bold mb-lg">${finalTotal.toFixed(2)}</p>
          <p className="text-sm text-[rgb(var(--muted))]">
            Returning to tables...
          </p>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[rgb(var(--background))] text-[rgb(var(--foreground))]">
      <header className="sticky top-0 z-10 bg-[rgb(var(--background))] border-b border-[rgb(var(--border))] shadow-apple-sm">
        <div className="max-w-4xl mx-auto px-lg py-md flex items-center gap-md">
          <Button
            variant="ghost"
            size="md"
            onClick={() => navigate(`/orders/${orderId}`)}
            aria-label="Back to order"
            disabled={isProcessing}
          >
            <ArrowLeft size={20} />
          </Button>
          <div>
            <h1 className="text-xl font-bold">Payment</h1>
            <p className="text-sm text-[rgb(var(--muted))]">Table {currentTable.number}</p>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-lg py-lg space-y-lg">
        <OrderSummary order={currentOrder} showActions={false} />

        <Card className="p-lg">
          <h3 className="text-lg font-bold mb-md">Payment Method</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-md">
            <button
              onClick={() => setPaymentMethod('card')}
              className={cn(
                "p-lg rounded-apple-md border-2 transition-all duration-base",
                "min-h-touch-target flex flex-col items-center gap-sm",
                paymentMethod === 'card'
                  ? "border-[rgb(var(--success))] bg-[rgba(var(--success),0.1)]"
                  : "border-[rgb(var(--border))] hover:border-[rgb(var(--muted))]"
              )}
            >
              <CreditCard size={32} />
              <span className="font-medium">Card</span>
            </button>
            <button
              onClick={() => setPaymentMethod('cash')}
              className={cn(
                "p-lg rounded-apple-md border-2 transition-all duration-base",
                "min-h-touch-target flex flex-col items-center gap-sm",
                paymentMethod === 'cash'
                  ? "border-[rgb(var(--success))] bg-[rgba(var(--success),0.1)]"
                  : "border-[rgb(var(--border))] hover:border-[rgb(var(--muted))]"
              )}
            >
              <Banknote size={32} />
              <span className="font-medium">Cash</span>
            </button>
            <button
              onClick={() => setPaymentMethod('digital')}
              className={cn(
                "p-lg rounded-apple-md border-2 transition-all duration-base",
                "min-h-touch-target flex flex-col items-center gap-sm",
                paymentMethod === 'digital'
                  ? "border-[rgb(var(--success))] bg-[rgba(var(--success),0.1)]"
                  : "border-[rgb(var(--border))] hover:border-[rgb(var(--muted))]"
              )}
            >
              <Smartphone size={32} />
              <span className="font-medium">Digital</span>
            </button>
          </div>
        </Card>

        <Card className="p-lg">
          <h3 className="text-lg font-bold mb-md">Add Tip</h3>
          <div className="grid grid-cols-4 gap-md mb-md">
            {[15, 18, 20].map((percent) => (
              <Button
                key={percent}
                variant={tipPercent === percent ? 'primary' : 'outline'}
                size="md"
                onClick={() => {
                  setTipPercent(percent)
                  setCustomTip('')
                }}
              >
                {percent}%
              </Button>
            ))}
            <Button
              variant={customTip !== '' ? 'primary' : 'outline'}
              size="md"
              onClick={() => setTipPercent(0)}
            >
              Custom
            </Button>
          </div>
          {(tipPercent === 0 || customTip !== '') && (
            <input
              type="number"
              step="0.01"
              placeholder="Enter tip amount"
              value={customTip}
              onChange={(e) => {
                setCustomTip(e.target.value)
                setTipPercent(0)
              }}
              className="w-full p-md rounded-apple-md border border-[rgb(var(--border))] bg-white"
            />
          )}
        </Card>

        <Card className="p-lg">
          <div className="space-y-sm mb-lg">
            <div className="flex justify-between text-base">
              <span>Subtotal:</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-base">
              <span>Tax:</span>
              <span>${tax.toFixed(2)}</span>
            </div>
            {tipAmount > 0 && (
              <div className="flex justify-between text-base">
                <span>Tip:</span>
                <span>${tipAmount.toFixed(2)}</span>
              </div>
            )}
            <div className="flex justify-between text-3xl font-bold pt-md border-t border-[rgb(var(--border))]">
              <span>Total:</span>
              <span>${finalTotal.toFixed(2)}</span>
            </div>
          </div>

          <Button
            variant="primary"
            size="lg"
            onClick={handlePayment}
            disabled={isProcessing}
            className="w-full"
          >
            {isProcessing ? 'Processing...' : `Pay $${finalTotal.toFixed(2)}`}
          </Button>
        </Card>
      </div>
    </div>
  )
}
```

**Step 2: Update Menu page to use OrderContext**

Modify: `src/pages/Menu.tsx` - Replace local cart state with `useOrder` hook

**Step 3: Test complete flow**

Action: Tables → Menu → Add items → Review → Payment → Success
Expected: Full flow works, payment simulates 2 second processing, returns to tables

**Step 4: Commit**

```bash
git add src/pages/Payment.tsx src/pages/Menu.tsx
git commit -m "feat: add payment interface with tip calculator"
```

---

## Task 5: Add Accessibility Improvements

**Files:**
- Modify: `src/components/ui/button.tsx`
- Modify: `src/pages/Tables.tsx`
- Modify: `src/pages/Menu.tsx`

**Step 1: Add ARIA labels to buttons without text**

Review all icon-only buttons and add aria-label attributes

**Step 2: Add keyboard shortcuts**

Create hook for keyboard navigation (Escape to go back, etc.)

**Step 3: Test with screen reader**

Action: Enable VoiceOver (Mac) or NVDA (Windows) and test navigation
Expected: All interactive elements announced correctly

**Step 4: Commit**

```bash
git add src/components/ui/button.tsx src/pages/*.tsx
git commit -m "feat: improve accessibility with ARIA labels and keyboard nav"
```

---

## Task 6: Documentation Updates

**Files:**
- Modify: `PLAN.md`
- Modify: `docs/README.md`
- Modify: `CLAUDE.md`

**Step 1: Update PLAN.md with completed features**

Mark Order Management and Payment as completed

**Step 2: Update docs/README.md**

Add usage instructions for Order and Payment flows

**Step 3: Update CLAUDE.md**

Update "Next Steps" section, mark POC as complete

**Step 4: Commit**

```bash
git add PLAN.md docs/README.md CLAUDE.md
git commit -m "docs: update documentation for completed features"
```

---

## Future Enhancements (Not in this plan)

These require backend and are beyond POC scope:

1. **Prisma + PostgreSQL Integration**
   - Database schema implementation
   - Migration scripts
   - API routes for CRUD operations
   - Real-time updates via WebSockets

2. **AdminJS Setup**
   - Admin panel configuration
   - Menu management interface
   - User management
   - Reports and analytics

3. **Production Readiness**
   - Error boundary components
   - Loading states
   - Offline support
   - Performance optimization
   - E2E testing with Playwright

---

## Testing Checklist

After completing all tasks:

- [ ] All pages load without errors
- [ ] Table selection works
- [ ] Menu browsing and cart management works
- [ ] Order review displays correctly
- [ ] Payment flow completes successfully
- [ ] Theme switching works
- [ ] Responsive on mobile, tablet, desktop
- [ ] Keyboard navigation works
- [ ] Screen reader compatible
- [ ] No console errors
- [ ] All TypeScript types correct

---

## Verification Commands

```bash
# Type check
yarn tsc --noEmit

# Build
yarn build

# Preview production build
yarn preview
```

Expected: No errors, clean build, app runs in production mode
