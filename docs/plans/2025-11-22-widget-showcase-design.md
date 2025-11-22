# Widget Showcase Page - Design Document

**Date:** 2025-11-22
**Feature:** OrderWidget Component Library Reference
**Status:** Design Complete, Ready for Implementation

## Overview

A component library reference page that demonstrates how the OrderWidget system works across different roles and sizes. Primary use case is helping developers understand and implement OrderWidget in new contexts by showing real examples.

**Purpose Breakdown:**
- Component library/reusable reference: 60%
- Multi-purpose (demo, documentation): 30%
- Development/testing tool: 10%

## Page Specifications

**Route:** `/widgets`
**Navigation:** Utility link in app header (discoverable but not primary nav)
**Title:** "OrderWidget Showcase"

## Key Features

1. **Role Selector**
   - Tabs or dropdown to switch between kitchen, visitor, manager, waiter
   - Default role: waiter

2. **Size Grid Display**
   - Shows only allowed sizes for selected role:
     - Kitchen: XL, L (2 cards)
     - Visitor: S (1 card)
     - Manager: XL, L, M (3 cards)
     - Waiter: L, M, S (3 cards)

3. **Consistent Sample Data**
   - All widgets display the same order data
   - Read-only (no interactive editing)

4. **Size Labels**
   - Each card clearly labeled with size and description
   - XL: "Extra Large - Full details with descriptions and timestamps"
   - L: "Large - Detailed view without verbose descriptions"
   - M: "Medium - Standard service view with essentials"
   - S: "Small - Minimal compact view"

## User Flow

1. Land on page, see default role (waiter)
2. View grid of that role's allowed sizes
3. Switch roles via tabs to see different configurations
4. Compare how the same order data renders across sizes

## Component Architecture

### Page Component
**File:** `src/pages/WidgetShowcase.tsx`

**Structure:**
```tsx
<WidgetShowcase>
  <Header>
    <Title>OrderWidget Showcase</Title>
    <Description>Component reference for all role configurations</Description>
  </Header>

  <RoleTabs>
    <Tab>Kitchen</Tab>
    <Tab>Visitor</Tab>
    <Tab>Manager</Tab>
    <Tab>Waiter</Tab>
  </RoleTabs>

  <WidgetGrid>
    {allowedSizes.map(size => (
      <WidgetCard key={size}>
        <SizeLabel>{size} - {getSizeDescription(size)}</SizeLabel>
        <OrderWidget
          tableId="showcase-001"
          role={selectedRole}
          size={size}
          allowUserResize={false}
        />
      </WidgetCard>
    ))}
  </WidgetGrid>
</WidgetShowcase>
```

### Layout

**Grid:**
- Responsive CSS Grid
- Desktop: 2 columns for 2-4 cards, 1 column for single card (visitor)
- Mobile: Always 1 column stack
- Gap: 24px between cards
- Cards have max-width to prevent XL from being too wide

## Sample Data

**File:** `src/data/showcaseData.ts`

```typescript
export const SHOWCASE_ORDER: Order = {
  id: 'showcase-001',
  tableId: 'showcase',
  status: 'confirmed',
  items: [
    {
      id: 'item-1',
      menuItem: {
        id: 'burger-classic',
        name: 'Classic Burger',
        category: 'Mains',
        price: 16.99,
        description: 'Angus beef, lettuce, tomato, special sauce'
      },
      quantity: 2,
      price: 33.98,
      modifiers: ['No onions', 'Extra cheese'],
      specialInstructions: 'Well done',
      addedAt: new Date('2025-11-22T12:30:00')
    },
    {
      id: 'item-2',
      menuItem: {
        id: 'fries-sweet',
        name: 'Sweet Potato Fries',
        category: 'Sides',
        price: 6.99,
        description: 'Crispy sweet potato fries with aioli'
      },
      quantity: 1,
      price: 6.99,
      addedAt: new Date('2025-11-22T12:31:00')
    },
    {
      id: 'item-3',
      menuItem: {
        id: 'cola',
        name: 'Coca-Cola',
        category: 'Beverages',
        price: 3.50
      },
      quantity: 2,
      price: 7.00,
      modifiers: ['No ice'],
      addedAt: new Date('2025-11-22T12:32:00')
    }
  ],
  subtotal: 47.97,
  tax: 4.32,
  discount: 0,
  total: 52.29,
  createdAt: new Date('2025-11-22T12:30:00'),
  updatedAt: new Date('2025-11-22T12:32:00')
}
```

**What it demonstrates:**
- Multiple items (3 different categories)
- Quantity variation (1x, 2x)
- Modifiers ("No onions", "Extra cheese", "No ice")
- Special instructions ("Well done")
- Different price points
- Totals calculation with tax

## Implementation Details

### Data Management

- Create `src/data/showcaseData.ts` with SHOWCASE_ORDER mock
- OrderStore will manage this order like any other table order
- Initialize showcase order on page mount if it doesn't exist

### Role Configuration Mapping

```typescript
const ROLE_ALLOWED_SIZES: Record<UserRole, OrderWidgetSize[]> = {
  kitchen: ['XL', 'L'],
  visitor: ['S'],
  manager: ['XL', 'L', 'M'],
  waiter: ['L', 'M', 'S']
}
```

### OrderWidget Modifications

**Current behavior:**
- OrderWidget has `allowUserResize` prop
- Internally determines size from localStorage, role default, or user selection

**Required change:**
- Add optional `size?: OrderWidgetSize` prop to OrderWidget
- If `size` prop is provided, use it instead of saved/default size
- This allows showcase to force specific sizes for each card

**Modified props:**
```typescript
interface OrderWidgetProps {
  tableId: string
  role: UserRole
  allowUserResize?: boolean
  size?: OrderWidgetSize  // NEW: Force specific size
  onOrderUpdate?: (order: Order) => void
}
```

### Routing

- Add route in `src/App.tsx`: `<Route path="/widgets" element={<WidgetShowcase />} />`
- Add link in app header navigation

### Accessibility

- Tab navigation for role selector
- Keyboard accessible
- Each widget card has descriptive heading
- ARIA labels for role tabs
- Respect prefers-reduced-motion
- 4.5:1 contrast ratio maintained

## What's NOT Included (YAGNI)

Following the "keep it simple" principle, these features are explicitly excluded:

- No code snippets/examples (can add later if needed)
- No filtering/search
- No direct links to specific role/size combinations
- No comparison mode (side-by-side different roles)
- No interactive editing (widgets are read-only)
- No export/share functionality

## Files to Create/Modify

**Create:**
1. `src/pages/WidgetShowcase.tsx` - Main showcase page
2. `src/data/showcaseData.ts` - Sample order data

**Modify:**
1. `src/components/OrderWidget.tsx` - Add `size` prop to force specific size
2. `src/App.tsx` - Add `/widgets` route
3. `src/components/AppHeader.tsx` (or equivalent) - Add navigation link
4. `CLAUDE.md` - Document new showcase page

## Success Criteria

✓ All 4 roles selectable via tabs
✓ Each role shows only its allowed sizes
✓ All widgets display the same sample data
✓ Responsive layout works on mobile and desktop
✓ Read-only widgets (no editing)
✓ Keyboard accessible
✓ Clear size labels and descriptions

## Design Principles Applied

- **KISS Framework:** Simple selector + grid, no over-engineering
- **YAGNI:** Ruthlessly excluded unnecessary features
- **Apple HIG:** Touch targets, spacing, accessibility
- **8pt Grid:** All spacing uses design system tokens
- **Component Reuse:** Uses existing OrderWidget, no duplication

---

**Next Steps:**
1. Create feature branch
2. Implement OrderWidget `size` prop modification
3. Create showcaseData.ts with sample order
4. Build WidgetShowcase page component
5. Add routing and navigation
6. Test all role/size combinations
7. Update CLAUDE.md
8. Merge to main
