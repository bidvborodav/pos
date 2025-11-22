# Role-Based OrderWidget System - Design Document

**Date:** 2025-11-22
**Status:** Approved
**Type:** Feature Addition

## Overview

Design and implement a reusable, role-based OrderWidget component system that displays order information with configurable detail levels and role-specific information filtering. The same component can be used across different contexts (kitchen display, server view, customer receipt, manager dashboard) with appropriate configuration.

## Business Goals

- **Reusability**: Single component serves multiple use cases across the application
- **Role-Based Access**: Automatically show/hide information based on user role
- **Flexibility**: Developer-configurable defaults with optional user customization
- **Scalability**: Easy to add new roles or size variants
- **Consistency**: Unified order display reduces code duplication

## Key Concepts

### Role-Based Configuration

The widget adapts its display based on user role, showing relevant information while hiding irrelevant details:

- **Kitchen**: Full cooking details, no prices
- **Visitor/Guest**: Minimal view, customer-facing
- **Manager**: Financial details, analytics
- **Waiter/Server**: Service details, order management

### Size Variants (XL, L, M, S)

Four size levels provide different information density:
- **XL**: Maximum detail (descriptions, timestamps, full breakdown)
- **L**: Detailed (most information without verbosity)
- **M**: Standard (essential information)
- **S**: Minimal (compact, essentials only)

### Developer Configuration + Optional User Control

```tsx
<OrderWidget
  tableId="5"
  role="waiter"
  allowUserResize={true}  // Optional: Let user change size
/>
```

## User Experience

### Scenario 1: Server Reviews Order

```
Server clicks "View Order" from Table 5
→ OrderWidget renders with role="waiter", size="M"
→ Shows: Items, quantities, modifiers, notes, subtotal/total
→ Hides: Cost breakdown, kitchen timestamps
→ Actions: Edit quantities, add items, confirm order, proceed to payment
→ Size selector visible (can switch to L or S)
```

### Scenario 2: Kitchen Display

```
Kitchen screen shows pending orders
→ OrderWidget renders with role="kitchen", size="XL"
→ Shows: Full item details, ALL modifiers, special instructions, timestamps
→ Hides: Prices, guest names, payment info
→ Actions: None (read-only for kitchen)
→ Size selector disabled (locked to XL)
```

### Scenario 3: Customer Receipt

```
Customer requests to see their order
→ OrderWidget renders with role="visitor", size="S"
→ Shows: Item names, quantities, total
→ Hides: Modifiers, notes, cost breakdown
→ Actions: None (read-only)
→ Size selector disabled (locked to S)
```

## Technical Design

### Type Definitions

```typescript
// src/types/index.ts

export type UserRole = 'kitchen' | 'visitor' | 'manager' | 'waiter'
export type OrderWidgetSize = 'XL' | 'L' | 'M' | 'S'

export interface OrderWidgetConfig {
  role: UserRole
  defaultSize: OrderWidgetSize
  allowedSizes: OrderWidgetSize[]  // Which sizes user can toggle to
  showPrices: boolean
  showModifiers: boolean
  showNotes: boolean
  showCostBreakdown: boolean
  showTimestamps: boolean
  allowEdit: boolean
}
```

### Role Configuration Presets

```typescript
// src/lib/orderWidgetConfig.ts

export const ROLE_CONFIGS: Record<UserRole, OrderWidgetConfig> = {
  kitchen: {
    role: 'kitchen',
    defaultSize: 'XL',
    allowedSizes: ['XL', 'L'],  // Can reduce to L if needed
    showPrices: false,
    showModifiers: true,        // Critical for cooking
    showNotes: true,            // Dietary restrictions, etc.
    showCostBreakdown: false,
    showTimestamps: true,       // Track order timing
    allowEdit: false,           // Kitchen can't modify orders
  },

  visitor: {
    role: 'visitor',
    defaultSize: 'S',
    allowedSizes: ['S'],        // Locked to minimal
    showPrices: true,
    showModifiers: false,       // Too detailed for guests
    showNotes: false,
    showCostBreakdown: false,
    showTimestamps: false,
    allowEdit: false,
  },

  manager: {
    role: 'manager',
    defaultSize: 'L',
    allowedSizes: ['XL', 'L', 'M'],
    showPrices: true,
    showModifiers: true,
    showNotes: true,
    showCostBreakdown: true,    // Margins, costs
    showTimestamps: true,       // Performance tracking
    allowEdit: true,            // Can modify if needed
  },

  waiter: {
    role: 'waiter',
    defaultSize: 'M',
    allowedSizes: ['L', 'M', 'S'],
    showPrices: true,
    showModifiers: true,
    showNotes: true,
    showCostBreakdown: false,
    showTimestamps: false,
    allowEdit: true,            // Primary order management
  },
}

export function getRoleConfig(role: UserRole): OrderWidgetConfig {
  return ROLE_CONFIGS[role]
}
```

### Component Architecture

```
OrderWidget (Main Container)
├── OrderHeader
│   ├── Table number & guest count
│   └── Size selector (if allowUserResize)
├── OrderItemsList
│   ├── Renders items based on size & role config
│   ├── Shows/hides: descriptions, modifiers, notes, prices
│   └── Edit controls (if allowEdit)
├── OrderSummary
│   ├── Subtotal, tax, total
│   └── Full breakdown (if showCostBreakdown)
└── OrderActions
    ├── Add Items button
    ├── Confirm Order button (if pending)
    └── Proceed to Payment button (if confirmed)
```

### Component Interfaces

```typescript
// src/components/OrderWidget.tsx
interface OrderWidgetProps {
  tableId: string
  role: UserRole
  allowUserResize?: boolean
  onOrderUpdate?: (order: Order) => void
}

// src/components/OrderHeader.tsx
interface OrderHeaderProps {
  tableNumber: number
  guestCount?: number
  currentSize: OrderWidgetSize
  allowedSizes: OrderWidgetSize[]
  onSizeChange: (size: OrderWidgetSize) => void
}

// src/components/OrderItemsList.tsx
interface OrderItemsListProps {
  items: OrderItem[]
  size: OrderWidgetSize
  config: OrderWidgetConfig
  onQuantityChange?: (itemId: string, quantity: number) => void
  onRemoveItem?: (itemId: string) => void
}

// src/components/OrderSummary.tsx
interface OrderSummaryProps {
  subtotal: number
  tax: number
  discount: number
  total: number
  size: OrderWidgetSize
  showBreakdown: boolean
}

// src/components/OrderActions.tsx
interface OrderActionsProps {
  role: UserRole
  orderStatus: OrderStatus
  tableId: string
  onConfirmOrder: () => void
  onAddItems: () => void
  onProceedToPayment: () => void
}
```

## Size Variant Visual Specifications

### XL - Extra Large (Full Details)

**Height**: ~500px per order
**Use**: Kitchen display, detailed manager review

```
┌─────────────────────────────────────────┐
│ Table 5  •  2 guests           [L|M|S] │
├─────────────────────────────────────────┤
│ ORDER ITEMS (3)                         │
│                                          │
│ ┌─────────────────────────────────────┐│
│ │ 1. Burger Supreme           $14.99  ││
│ │    Angus beef, lettuce, tomato,     ││
│ │    onion, special sauce             ││
│ │                                      ││
│ │    Modifiers:                        ││
│ │    ✓ Large (+$3.00)                 ││
│ │    ✓ Bacon (+$1.50)                 ││
│ │    ✓ Extra Cheese (+$0.50)          ││
│ │                                      ││
│ │    📝 Special Instructions:          ││
│ │    No onions please                  ││
│ │                                      ││
│ │    ⏱ Ordered: 6:15 PM                ││
│ │    🔥 Cooking time: ~12 mins         ││
│ │    [- 1 +] [Remove]                  ││
│ └─────────────────────────────────────┘│
│                                          │
│ ┌─────────────────────────────────────┐│
│ │ 2. Caesar Salad              $8.99  ││
│ │    Fresh romaine, parmesan,         ││
│ │    croutons, Caesar dressing        ││
│ │                                      ││
│ │    ⏱ Ordered: 6:15 PM                ││
│ │    [- 1 +] [Remove]                  ││
│ └─────────────────────────────────────┘│
│                                          │
│ ┌─────────────────────────────────────┐│
│ │ 3. Iced Tea                  $2.99  ││
│ │    Freshly brewed, sweetened or     ││
│ │    unsweetened                       ││
│ │                                      ││
│ │    ⏱ Ordered: 6:16 PM                ││
│ │    [- 1 +] [Remove]                  ││
│ └─────────────────────────────────────┘│
├─────────────────────────────────────────┤
│ SUMMARY                                 │
│ Subtotal:                      $26.97  │
│ Tax (10%):                      $2.70  │
│ Discount:                       $0.00  │
│ ─────────────────────────────────────  │
│ TOTAL:                         $29.67  │
├─────────────────────────────────────────┤
│ [Add More Items] [Confirm Order ✓]     │
└─────────────────────────────────────────┘
```

### M - Medium (Standard)

**Height**: ~300px per order
**Use**: Default waiter view

```
┌────────────────────────────────┐
│ Table 5 • 2 guests   [XL|L|S] │
├────────────────────────────────┤
│ 1. Burger Supreme        14.99│
│    + Large, Bacon, Extra Cheese│
│    📝 No onions           [Edit]│
│                                 │
│ 2. Caesar Salad           8.99│
│                          [Edit]│
│                                 │
│ 3. Iced Tea               2.99│
│                          [Edit]│
├────────────────────────────────┤
│ Subtotal:               26.97  │
│ Tax:                     2.70  │
│ Total:                  29.67  │
├────────────────────────────────┤
│ [Add Items] [Confirm Order]    │
└────────────────────────────────┘
```

### S - Small (Minimal)

**Height**: ~200px per order
**Use**: Guest receipt, quick view

```
┌───────────────────────┐
│ Table 5               │
├───────────────────────┤
│ Burger Supreme  14.99│
│ Caesar Salad     8.99│
│ Iced Tea         2.99│
├───────────────────────┤
│ Total:         $29.67│
└───────────────────────┘
```

## Data Flow

```
User navigates to /orders/5
│
├─> Orders.tsx renders
│   <OrderWidget tableId="5" role="waiter" allowUserResize={true} />
│
├─> OrderWidget loads
│   ├─> getRoleConfig('waiter') → config with defaults
│   ├─> orderStore.getTableOrder('5') → order data
│   ├─> useState for currentSize (default: 'M')
│   └─> useEffect to subscribe to order changes
│
├─> OrderHeader renders
│   └─> Shows size selector: [XL | L | M | S]
│
├─> OrderItemsList renders
│   ├─> Maps through order.items
│   ├─> Renders based on size & config
│   │   • XL: Full details + descriptions
│   │   • M: Items + modifiers
│   │   • S: Items only
│   └─> Edit buttons (if config.allowEdit)
│
├─> OrderSummary renders
│   ├─> Shows subtotal, tax, total
│   └─> Shows breakdown (if config.showCostBreakdown)
│
└─> OrderActions renders
    ├─> "Add Items" → navigate('/menu/5')
    ├─> "Confirm Order" → updateTableStatus('5', 'ordered')
    └─> "Proceed to Payment" → navigate('/payment/5')
```

## State Management

```typescript
// src/components/OrderWidget.tsx

const OrderWidget: React.FC<OrderWidgetProps> = ({
  tableId,
  role,
  allowUserResize = false,
  onOrderUpdate,
}) => {
  const config = getRoleConfig(role)
  const [currentSize, setCurrentSize] = useState<OrderWidgetSize>(config.defaultSize)
  const [order, setOrder] = useState<Order | undefined>()
  const [, setRefresh] = useState(0)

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
      setRefresh(prev => prev + 1)
    })
    return unsubscribe
  }, [tableId])

  // Persist size preference
  useEffect(() => {
    if (allowUserResize) {
      localStorage.setItem(`orderWidgetSize_${role}`, currentSize)
    }
  }, [currentSize, role, allowUserResize])

  // ...render logic
}
```

## Accessibility

### Keyboard Navigation
- Tab through items, edit buttons, actions
- Enter/Space to activate buttons
- Size selector accessible via keyboard

### ARIA Labels
```tsx
<div role="region" aria-labelledby="order-title">
  <h2 id="order-title">Order for Table {tableNumber}</h2>

  <div role="list" aria-label="Order items">
    <div role="listitem" aria-label="Burger Supreme, quantity 1, $14.99">
      ...
    </div>
  </div>

  <button aria-label="Change display size to Extra Large">XL</button>
</div>
```

### Screen Reader
- Announce size changes: "Display changed to Medium view"
- Announce quantity changes: "Burger Supreme quantity increased to 2"
- Announce order confirmation: "Order confirmed for Table 5"

## Error Handling

### No Order Data
```
┌─────────────────────────┐
│ Table 5                 │
├─────────────────────────┤
│ No order found          │
│                          │
│ [Start New Order]       │
└─────────────────────────┘
```

### Failed Order Update
- Show toast notification: "Failed to update order. Please try again."
- Revert optimistic UI updates
- Log error to console

### Invalid Table ID
- Redirect to tables list
- Show toast: "Table not found"

## Testing Checklist

- [ ] All four size variants render correctly (XL, L, M, S)
- [ ] All four role configurations work (kitchen, visitor, manager, waiter)
- [ ] Size selector shows only allowed sizes per role
- [ ] Size selector disabled when allowUserResize=false
- [ ] Order items display correct information per role
- [ ] Edit controls only show when config.allowEdit=true
- [ ] Prices hidden for kitchen role
- [ ] Cost breakdown shown only for manager role
- [ ] Quantity adjustment updates orderStore
- [ ] Remove item updates orderStore
- [ ] Confirm Order transitions table to "ordered" status
- [ ] Add Items navigates to menu page
- [ ] Proceed to Payment navigates to payment page
- [ ] Keyboard navigation works throughout
- [ ] Screen reader announces changes
- [ ] Size preference persists in localStorage
- [ ] Component re-renders on orderStore updates

## Future Enhancements

### Phase 2 (Post-POC)
- Print-optimized layouts for each size
- CSV/PDF export for manager view
- Real-time sync across multiple devices
- Custom role creation (admin panel)
- Theme/color customization per role

### Phase 3 (Advanced)
- Analytics integration (track size preference by role)
- A/B testing different default sizes
- Configurable fields per role (drag-and-drop)
- Multi-language support
- Voice commands for kitchen display

## File Changes Summary

### New Files (6)
- `docs/plans/2025-11-22-order-widget-design.md` (this file)
- `src/lib/orderWidgetConfig.ts` (~80 lines)
- `src/components/OrderWidget.tsx` (~200 lines)
- `src/components/OrderHeader.tsx` (~90 lines)
- `src/components/OrderItemsList.tsx` (~180 lines)
- `src/components/OrderSummary.tsx` (~90 lines)
- `src/components/OrderActions.tsx` (~110 lines)

### Modified Files (2)
- `src/types/index.ts` (~30 lines added)
- `src/pages/Orders.tsx` (~50 lines replaced)

### Total Changes
- **New code**: ~750 lines
- **Modified**: ~80 lines
- **Total**: ~830 lines

## Implementation Timeline

With modular component approach and existing infrastructure:
1. Types & config - 20 min
2. OrderHeader - 30 min
3. OrderItemsList - 45 min
4. OrderSummary - 25 min
5. OrderActions - 30 min
6. Main OrderWidget - 40 min
7. Integration & testing - 45 min
8. Documentation - 20 min

**Total**: ~4 hours

---

**Design Validated:** 2025-11-22
**Ready for Implementation:** Yes
