# Ordered Status & Popular Items Widget - Design Document

**Date:** 2025-11-22
**Status:** Approved
**Type:** Feature Addition

## Overview

Add two key features to enhance the POS workflow:
1. **"Ordered" table status** - Represents "open check" state when order is confirmed but not yet paid
2. **Popular Items Widget** - Quick-add interface for frequently ordered items to increase average check size

## Business Goals

- **Reduce order time** - Quick access to popular items without navigating through full menu
- **Increase average check** - Prominent display of popular add-ons encourages upselling
- **Clear order state** - Visual distinction between "browsing menu" and "order confirmed"
- **Improve workflow** - Fast service for common items (drinks, sides, desserts)

## User Experience

### Table Status Flow

```
available
  ↓ (Seat Guests)
in_use (browsing menu)
  ↓ (Confirm Order on Orders review page)
ordered (open check - awaiting payment)
  ↓ (Complete Payment)
completed
```

### Popular Items Workflow

1. Staff on Tables dashboard sees "Quick Add - Popular Items" widget at top
2. Widget displays 4 popular items: Fries, Soft Drink, Garlic Bread, Dessert
3. Staff clicks "+ Add" on any item
4. Modal appears: "Add [item] to which table?"
5. Shows grid of active tables (in_use or ordered status)
6. Staff selects target table
7. Item added to table's order
8. Success toast: "[Item] added to Table [X]"
9. Table card updates to reflect new total

### Visual Design

**Ordered Table Card (BLUE #007AFF):**
```
┌────────────────────┐
│ Table 3            │
│ [BLUE BACKGROUND]  │
│ ORDERED (Open Check)│
│ 4 guests • $31.96  │
│ [View Order]       │
│ [Process Payment]  │
└────────────────────┘
```

**Popular Items Widget:**
```
┌─────────────────────────────────────────────────┐
│ 💡 QUICK ADD - POPULAR ITEMS                    │
│ ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌─────┐│
│ │ Fries    │ │ Soft     │ │ Garlic   │ │Dess.││
│ │ $4.99    │ │ Drink    │ │ Bread    │ │$7.99││
│ │ [+ Add]  │ │ $2.99    │ │ $5.99    │ │[+Add│
│ │          │ │ [+ Add]  │ │ [+ Add]  │ │ ]   ││
│ └──────────┘ └──────────┘ └──────────┘ └─────┘│
└─────────────────────────────────────────────────┘
```

## Technical Design

### Architecture Decision: Simple Module State

**Rationale:** For this POC, we chose the minimal boilerplate approach:
- Simple module-level state store (Map-based)
- Subscribe/notify pattern for React re-renders
- ~60 lines of code vs ~150 for React Context
- Easy to upgrade to Context/Redux later if needed

### Data Model Changes

#### New Table Status

```typescript
// src/types/index.ts
export type TableStatus =
  | 'available'
  | 'in_use'      // Guests seated, browsing menu
  | 'ordered'     // Order confirmed, open check (NEW)
  | 'waiting'
  | 'completed'
  | 'on_hold'
```

**Color Semantic:**
- `ordered` = BLUE (#007AFF - info color)
- Represents confirmed order awaiting payment (informational, not urgent)

#### Popular Items Interface

```typescript
// src/types/index.ts
export interface PopularItem {
  id: string
  menuItemId: string  // Reference to MenuItem
  displayName: string
  price: number
  icon?: string       // Optional emoji/icon
  displayOrder: number
}
```

#### Mock Data

```typescript
// src/data/mockData.ts
export const popularItems: PopularItem[] = [
  {
    id: 'p1',
    menuItemId: '6',
    displayName: 'Fries',
    price: 4.99,
    displayOrder: 1
  },
  {
    id: 'p2',
    menuItemId: '9',
    displayName: 'Soft Drink',
    price: 2.99,
    displayOrder: 2
  },
  {
    id: 'p3',
    menuItemId: '2',
    displayName: 'Garlic Bread',
    price: 5.99,
    displayOrder: 3
  },
  {
    id: 'p4',
    menuItemId: '10',
    displayName: 'Dessert',
    price: 7.99,
    displayOrder: 4
  },
]
```

### Order Store Module

**File:** `src/lib/orderStore.ts`

```typescript
import type { Order, OrderItem } from '../types'

// Simple Map-based storage
const orders = new Map<string, Order>()
const listeners: Set<() => void> = new Set()

// Notify all subscribers of changes
const notify = () => listeners.forEach(fn => fn())

// Subscribe to order changes (returns unsubscribe function)
export const subscribe = (callback: () => void) => {
  listeners.add(callback)
  return () => listeners.delete(callback)
}

// Get order for a specific table
export const getTableOrder = (tableId: string): Order | undefined => {
  return orders.get(tableId)
}

// Add item to table's order (create order if doesn't exist)
export const addItemToTable = (
  tableId: string,
  item: OrderItem
): void => {
  const existingOrder = orders.get(tableId)

  if (existingOrder) {
    // Add to existing order
    existingOrder.items.push(item)
    existingOrder.total += item.price
  } else {
    // Create new order
    const newOrder: Order = {
      id: `order-${Date.now()}`,
      tableId,
      items: [item],
      status: 'pending',
      total: item.price,
      createdAt: new Date(),
    }
    orders.set(tableId, newOrder)
  }

  notify()
}

// Update order status
export const setOrderStatus = (
  tableId: string,
  status: string
): void => {
  const order = orders.get(tableId)
  if (order) {
    order.status = status
    notify()
  }
}

// Get all table IDs with orders
export const getTablesWithOrders = (): string[] => {
  return Array.from(orders.keys())
}
```

**Size:** ~60 lines

### Component Architecture

#### 1. PopularItemsWidget

**File:** `src/components/PopularItemsWidget.tsx`

**Props:**
```typescript
interface PopularItemsWidgetProps {
  onAddItem: (item: PopularItem) => void
}
```

**Responsibilities:**
- Display horizontal scrollable list of popular items
- Each item card shows: displayName, price, "+ Add" button
- Touch-optimized (56px height minimum)
- Responsive grid (1 column mobile, 4 columns desktop)

**Size:** ~80 lines

#### 2. TableSelectorModal

**File:** `src/components/TableSelectorModal.tsx`

**Props:**
```typescript
interface TableSelectorModalProps {
  isOpen: boolean
  onClose: () => void
  selectedItem: PopularItem | null
  onSelectTable: (tableId: string) => void
}
```

**Responsibilities:**
- Modal overlay with table selection grid
- Filter tables to show only `in_use` or `ordered` status
- Display table number, status, guest count
- Close on selection or cancel
- Keyboard accessible (ESC to close, arrow keys to navigate)

**Size:** ~100 lines

### Modified Components

#### Tables.tsx Updates

**Changes:**
1. Import PopularItemsWidget at top of component
2. Add state for modal and selected item
3. Subscribe to orderStore on mount for re-renders
4. Render PopularItemsWidget above tables grid
5. Update table card rendering:
   - Show BLUE background for `ordered` status
   - Display "ORDERED (Open Check)" label
   - Show order total: "Check: $XX.XX"
   - Add [View Order] and [Process Payment] buttons
6. Handle popular item selection → open modal
7. Handle table selection → add item to table

**Size:** ~50 lines added

## User Interactions

### Happy Path: Adding Popular Item

1. **Initial State:** Table 3 has status `in_use`, 4 guests, browsing menu
2. **Action:** Staff clicks "+ Add" on "Soft Drink ($2.99)"
3. **Modal Opens:** Shows all active tables (in_use, ordered)
4. **Selection:** Staff clicks "Table 3"
5. **Update:**
   - orderStore.addItemToTable('3', softDrinkItem)
   - Table 3 stays in `in_use` status (not confirmed yet)
   - Modal closes
   - Toast: "Soft Drink added to Table 3"
6. **Result:** Table 3 card shows updated item count (no total until order confirmed)

### Confirming Order (Transition to "Ordered")

1. **Current:** Table 3 has items in cart, status `in_use`
2. **Action:** Staff navigates to Menu → Cart → "Continue to Order" → Orders review page → "Confirm Order"
3. **Update:**
   - Table status changes: `in_use` → `ordered`
   - Table card becomes BLUE
   - Displays: "ORDERED (Open Check)" + total amount
   - Shows [View Order] [Process Payment] buttons
4. **Result:** Clear visual indication order is confirmed, awaiting payment

### Adding to Ordered Table

1. **Current:** Table 3 status `ordered`, check total $26.97
2. **Action:** Staff adds "Fries ($4.99)" via Popular Items Widget
3. **Update:**
   - orderStore.addItemToTable('3', friesItem)
   - Status remains `ordered`
   - Total updates: $26.97 → $31.96
4. **Result:** Order updated, total reflects new item

## Error Handling

### Edge Cases

**1. Add to Available Table**
- **Scenario:** Staff tries to add item to table with status `available`
- **Handling:**
  - Modal filters out available tables (don't show)
  - If somehow triggered: Show toast "Please seat guests first"
  - No item added

**2. Add to Completed Table**
- **Scenario:** Staff tries to add to closed check
- **Handling:**
  - Modal filters out completed tables
  - Toast: "Table check already closed"

**3. No Active Tables**
- **Scenario:** All tables are `available` or `completed`
- **Handling:**
  - Modal shows empty state: "No active tables"
  - Disable popular item buttons or show informational message

**4. Network/State Errors** (future consideration)
- **Current:** All in-memory, no network calls
- **Future:** If backend added, handle failed requests with error toasts

## Accessibility

### Keyboard Navigation

- **Popular Items Widget:** Tab through items, Enter/Space to activate
- **Modal:**
  - ESC to close
  - Tab to navigate table cards
  - Enter/Space to select table
  - Focus trap within modal
- **Table Cards:** Tab to buttons, Enter to activate

### ARIA Labels

- Popular items: `aria-label="Add [item name] to table"`
- Modal: `role="dialog"`, `aria-labelledby="modal-title"`
- Table cards in modal: `aria-label="Table [number], [status], [guest count]"`
- Close button: `aria-label="Close table selection"`

### Screen Reader

- Announce when item added: Live region with success message
- Modal title clearly states purpose: "Select table for [item name]"
- Table status announced: "Table 3, ordered, open check $31.96"

### Focus Management

- When modal opens: Focus on first table card
- When modal closes: Return focus to trigger button
- Visible focus indicators (2px outline)

## Testing Checklist

- [ ] Add item to `in_use` table - updates correctly
- [ ] Add item to `ordered` table - updates total
- [ ] Cannot add to `available` table - filtered from modal
- [ ] Cannot add to `completed` table - filtered from modal
- [ ] Multiple items to same table - all added correctly
- [ ] Modal closes on selection
- [ ] Modal closes on cancel/ESC
- [ ] Toast notifications show correctly
- [ ] Table card shows correct status colors
- [ ] Ordered tables show correct buttons
- [ ] Keyboard navigation works throughout
- [ ] Screen reader announces changes
- [ ] Touch targets meet 48px minimum
- [ ] Responsive on mobile, tablet, desktop

## Future Enhancements

### Phase 2 (Post-POC)
- Configurable popular items (admin can change)
- Analytics: Track which items increase average check
- Item popularity based on actual order data
- Seasonal/time-based popular items (breakfast vs dinner)

### Phase 3 (Backend Integration)
- Persist orders to database
- Real-time sync across devices
- Order history and reporting
- Integration with kitchen display system

## File Changes Summary

### New Files (3)
- `docs/plans/2025-11-22-ordered-status-popular-items-design.md` (this file)
- `src/lib/orderStore.ts` (~60 lines)
- `src/components/TableSelectorModal.tsx` (~100 lines)
- `src/components/PopularItemsWidget.tsx` (~80 lines)

### Modified Files (3)
- `src/types/index.ts` (~20 lines added)
- `src/data/mockData.ts` (~30 lines added)
- `src/pages/Tables.tsx` (~50 lines modified/added)

### Total Changes
- **New code:** ~340 lines
- **Modified:** ~80 lines
- **Total:** ~420 lines

## Implementation Timeline

Estimated time with TDD approach:
1. Data layer (types, store, mock data) - 30 min
2. TableSelectorModal - 45 min
3. PopularItemsWidget - 30 min
4. Tables.tsx integration - 45 min
5. Testing & accessibility - 30 min
6. Documentation updates - 15 min

**Total:** ~3 hours

---

**Design Validated:** 2025-11-22
**Ready for Implementation:** Yes
