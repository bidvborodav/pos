# Restaurant POS - Project Configuration

## Project Status
**Version**: 1.0.0 (POC)
**Last Updated**: 2025-11-22
**Status**: Core features implemented, ready for testing

## Completed Features
- ✅ Modern UI with 2025 best practices
- ✅ Table management dashboard with status tracking
- ✅ "Ordered" status for open checks
- ✅ Popular items quick-add widget for upselling
- ✅ **Role-based OrderWidget system** (XL, L, M, S sizes)
- ✅ Order management interface with configurable views
- ✅ Simple module-based order state management
- ✅ Menu selection system with categories
- ✅ Shopping cart with quantity management
- ✅ Theme system (light/dark/system modes)
- ✅ Responsive design (mobile to desktop)
- ✅ Touch-optimized (48px+ targets)
- ✅ 8pt grid system with Apple HIG compliance
- ✅ WCAG 2.2 AA accessibility foundation

## Package Management
- use yarn

## Tech Stack
- **Framework**: React 18 + TypeScript + Vite
- **Routing**: React Router v7
- **Styling**: Tailwind CSS 4.x
- **Icons**: Lucide React
- **State**: React hooks (local state)

## Design Philosophy
- prefer simple over complex. less is better
- use universal Apple HIG guidelines for interfaces, tone of voice and accessibility
- remember the design system (8pt grid, color semantics, touch targets)
- follow the established component patterns in `src/components/ui/`

## Development Guidelines
- do not fix eslint errors unless tasked to do so
- remember to commit after successful test
- remember to create a branch when develop new functionality
- always update this CLAUDE.md after successful iteration
- refer to PLAN.md for implementation details

## Design System

### Color Semantics (Strictly Follow)
- **Green** (#34C759): Available, ready, success states
- **Orange** (#FF9500): Pending, attention needed, warnings
- **Red** (#FF3B30): Errors, urgent actions
- **Blue** (#007AFF): Information, ordered/open check, neutral actions
- **Gray**: Inactive, disabled, completed

### Table Status Colors
- `available` = Green (ready for guests)
- `in_use` = Blue (guests seated, browsing)
- `ordered` = Blue (order confirmed, open check)
- `waiting` = Orange (order ready for serving)
- `completed` = Gray (check closed)
- `on_hold` = Red (requires attention)

### Touch Targets
- **Minimum**: 48x48px (WCAG AA requirement)
- **Comfortable**: 56x56px (use for primary actions)
- **Spacing**: 16-24px between interactive elements

### 8pt Grid
All spacing must use: 4, 8, 12, 16, 24, 32, 48, 64, 80, 96px
- Use Tailwind classes: xs, sm, md, lg, xl, 2xl, 3xl
- Custom spacing must be multiples of 4pt

### Typography
- Body text: 16-18px minimum (readable from 3-4 feet)
- Use clamp() for fluid scaling
- Line height: 1.5-1.6 for body, 1.2 for headings

## TypeScript & Linting
- follow these eslint practices:
  * @typescript-eslint/no-unused-vars
  * @typescript-eslint/no-empty-function
  * @typescript-eslint/no-var-requires
- All new files must use TypeScript
- Define proper types in `src/types/index.ts`
- No `any` types unless absolutely necessary

## File Organization
```
src/
├── components/
│   ├── ui/           # Reusable UI components (Button, Card)
│   ├── OrderWidget.tsx         # Main order display component
│   ├── OrderHeader.tsx         # Order header with size selector
│   ├── OrderItemsList.tsx      # Order items display
│   ├── OrderSummary.tsx        # Order totals
│   ├── OrderActions.tsx        # Order action buttons
│   ├── PopularItemsWidget.tsx
│   └── TableSelectorModal.tsx
├── pages/            # Route pages
├── lib/
│   ├── themes/       # Theme provider
│   ├── orderStore.ts # Simple module state for orders
│   ├── orderWidgetConfig.ts # Role-based widget config
│   └── utils.ts      # Utilities (cn, etc.)
├── types/            # TypeScript definitions (includes UserRole, OrderWidgetSize)
├── data/             # Mock data
├── hooks/            # Custom hooks (future)
└── index.css         # Global styles + CSS variables
```

## Component Patterns

### Always use these imports
```tsx
import { cn } from "@/lib/utils"  // For className merging
```

### Button usage
```tsx
<Button variant="primary|secondary|destructive|ghost|outline" size="sm|md|lg">
  Content
</Button>
```

### Card usage
```tsx
<Card className="p-lg">
  <CardHeader>...</CardHeader>
  <CardContent>...</CardContent>
</Card>
```

### Theme usage
```tsx
import { useTheme } from "@/lib/themes/themeProvider"
const { theme, setTheme, isDark } = useTheme()
```

### Order Store usage
```tsx
import * as orderStore from '../lib/orderStore'

// Subscribe to changes
useEffect(() => {
  const unsubscribe = orderStore.subscribe(() => {
    // Trigger re-render
    setRefresh(prev => prev + 1)
  })
  return unsubscribe
}, [])

// Add item to table
orderStore.addItemToTable(tableId, orderItem)

// Get order total
const total = orderStore.getTableTotal(tableId)
```

### Popular Items Widget
```tsx
<PopularItemsWidget
  items={mockPopularItems}
  onAddItem={(item) => {
    setSelectedItem(item)
    setModalOpen(true)
  }}
/>
```

### Table Selector Modal
```tsx
<TableSelectorModal
  isOpen={isModalOpen}
  onClose={() => setIsModalOpen(false)}
  selectedItem={selectedPopularItem}
  tables={activeTables}
  onSelectTable={handleTableSelect}
/>
```

### OrderWidget (Role-Based Order Display)
```tsx
import { OrderWidget } from '../components/OrderWidget'

// Waiter view - default for order management page
<OrderWidget
  tableId="5"
  role="waiter"           // kitchen | visitor | manager | waiter
  allowUserResize={true}  // Allow size selection
/>

// Kitchen display - locked to XL, read-only
<OrderWidget
  tableId="5"
  role="kitchen"
  allowUserResize={false}  // Fixed size
/>

// Customer receipt - minimal view
<OrderWidget
  tableId="5"
  role="visitor"
  allowUserResize={false}
/>
```

**Size Variants:**
- **XL** (Extra Large): Full details with descriptions, timestamps, modifiers
- **L** (Large): Detailed view without verbose descriptions
- **M** (Medium): Standard service view with essentials
- **S** (Small): Minimal compact view

**Role Configurations:**
- `kitchen`: XL/L sizes, no prices, shows cooking details, read-only
- `visitor`: S size only, minimal guest-facing view, read-only
- `manager`: XL/L/M sizes, shows cost breakdown and analytics, editable
- `waiter`: L/M/S sizes, balanced service view, fully editable

See `docs/plans/2025-11-22-order-widget-design.md` for complete specifications.

## Accessibility Requirements
- All interactive elements must have aria-labels
- All images must have alt text
- Focus indicators must be visible (2px outline)
- Support keyboard navigation
- Respect prefers-reduced-motion
- Maintain 4.5:1 contrast ratio for text
- Test with screen readers before marking complete

## Documentation
- keep documentation in a separate directory (`docs/`)
- Update PLAN.md when implementation changes
- Document any new patterns or components

## Next Steps (TODO)
1. Complete Order Management page
2. Build Payment interface
3. Set up Prisma + PostgreSQL backend
4. Integrate AdminJS
5. Full accessibility audit
6. Add comprehensive testing

## Known Limitations
- Using mock data (no real backend yet)
- No authentication
- No real-time updates
- No offline support
- Order/Payment pages are placeholders

## Development Commands
```bash
# Start dev server
yarn dev

# Build for production
yarn build

# Preview production build
yarn preview

# Type check
yarn tsc --noEmit
```

## CODING PROTOCOL

### Coding Instructions
- Write the absolute minimum code required
- No sweeping changes
- No unrelated edits - focus on just the task you're on
- Make code precise, modular, testable
- Don't break existing functionality
- Follow existing patterns in the codebase
- If I need to do anything (e.g. Supabase/AWS config), tell me clearly

### When adding new features:
1. Define types in `src/types/index.ts` first
2. Create UI components in `src/components/ui/` if reusable
3. Build page in `src/pages/`
4. Add route in `src/App.tsx`
5. Test with keyboard and screen reader
6. Update this file and PLAN.md

## COMMUNICATION PROTOCOL
- I encourage you to ask a question, if my request is vague.
- Clarify design decisions before implementing
- Propose alternatives when requirements conflict with best practices

## References
- **PLAN.md**: Detailed implementation plan
- **docs/README.md**: User documentation
- **src/index.css**: CSS variables and theme system
- **tailwind.config.js**: Design tokens

---

Remember: Simple is better. Touch-first. Accessible by default.
