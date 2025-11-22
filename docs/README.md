# Restaurant POS System - Documentation

## Overview

A modern Point of Sale system for restaurants built with 2025 UI/UX best practices. Features touch-optimized interfaces, full theme support, and WCAG 2.2 AA accessibility compliance.

## Features

### ✅ Completed
- **Table Management Dashboard**: Visual status tracking, real-time updates
- **Menu & Category System**: Scrollable categories, add to cart, quantity management
- **Theme System**: Light/Dark/System modes with CSS variables
- **Responsive Design**: Mobile-first, adapts to tablet and desktop
- **Touch-Optimized**: 48px+ touch targets, proper spacing
- **Accessibility**: Keyboard navigation, focus indicators, semantic HTML

### 🚧 In Progress
- Order management and review
- Payment processing
- Backend integration (Prisma + PostgreSQL)

### 📋 Planned
- Kitchen Display System
- Admin panel (AdminJS)
- Real-time updates (WebSockets)
- Order history and analytics
- User authentication

## Quick Start

### Prerequisites
- Node.js 18+
- Yarn package manager

### Installation

```bash
# Navigate to project directory
cd pos-app

# Install dependencies
yarn install

# Start development server
yarn dev

# Open http://localhost:5173 in your browser
```

### Build for Production

```bash
# Build optimized production bundle
yarn build

# Preview production build
yarn preview
```

## Usage Guide

### Table Management

1. **View Tables**: Navigate to the main dashboard to see all tables
2. **Status Indicators**:
   - 🟢 Green: Available
   - 🔵 Blue: In Use
   - 🟠 Orange: Ready for payment
   - ⚫ Gray: Completed
3. **Start Order**: Click any available table to begin selecting menu items

### Menu Selection

1. **Browse Categories**: Swipe or click category tabs at the top
2. **Add Items**: Click "Add" button on menu items
3. **Adjust Quantity**: Use +/- buttons in cart summary
4. **View Cart**: Fixed bottom bar shows running total
5. **Continue**: Click "Continue to Order" when ready

### Theme Switching

1. Navigate to Settings (gear icon in top-right)
2. Choose theme mode:
   - **Light**: Bright backgrounds
   - **Dark**: Dark backgrounds, better for low-light
   - **System**: Automatically matches OS preference

## Architecture

### Technology Stack

- **React 18**: UI library
- **TypeScript**: Type safety
- **Vite**: Build tool and dev server
- **Tailwind CSS**: Utility-first styling
- **React Router v7**: Client-side routing
- **Lucide React**: Icon library

### Project Structure

```
src/
├── components/ui/    # Reusable components
├── pages/            # Route pages
├── lib/              # Utilities and themes
├── types/            # TypeScript definitions
├── data/             # Mock data
├── hooks/            # Custom React hooks
└── index.css         # Global styles
```

### Design System

#### 8pt Grid System
All spacing uses multiples of 8pt:
- xs: 4px
- sm: 8px
- md: 16px
- lg: 24px
- xl: 32px
- 2xl: 48px
- 3xl: 64px

#### Touch Targets
- **Minimum**: 48x48px (WCAG AA)
- **Comfortable**: 56x56px (primary actions)
- **Spacing**: 16-24px between elements

#### Color Semantics
- **Success** (#34C759): Available, ready, confirmed
- **Warning** (#FF9500): Pending, attention needed
- **Error** (#FF3B30): Urgent, failed, error
- **Info** (#007AFF): Information, neutral
- **Muted** (#8E8E93): Inactive, disabled

#### Typography
Fluid scaling with clamp():
- XS: 12-14px
- SM: 14-16px
- Base: 16-18px (body text)
- LG: 18-20px
- XL: 20-24px
- 2XL: 24-30px

### Theming

CSS variables in `src/index.css` control the entire theme:

```css
:root {
  --success: 52 199 89;
  --warning: 255 149 0;
  --error: 255 59 48;
  --info: 0 122 255;
  /* ... more variables */
}
```

Apply in components:
```tsx
<div className="bg-[rgb(var(--success))] text-white">
  Success!
</div>
```

## Accessibility

### WCAG 2.2 Level AA Compliance

#### Color Contrast
- ✅ 4.5:1 for normal text
- ✅ 3:1 for large text (18pt+)
- ✅ 3:1 for UI components

#### Keyboard Navigation
- ✅ All features accessible via keyboard
- ✅ Tab order follows visual layout
- ✅ Focus indicators visible (2px outline)
- ✅ No keyboard traps

#### Screen Readers
- ✅ Semantic HTML elements
- ✅ Descriptive button labels
- 🚧 ARIA labels (in progress)
- 🚧 Live region announcements (planned)

#### Touch Accessibility
- ✅ 48px minimum touch targets
- ✅ 56px for primary actions
- ✅ Adequate spacing between targets

#### Motion & Animation
- ✅ Respects prefers-reduced-motion
- ✅ All animations < 300ms
- ✅ No auto-playing content

### Testing Accessibility

#### Keyboard Testing
1. Use Tab to navigate forward
2. Use Shift+Tab to navigate backward
3. Use Enter/Space to activate buttons
4. Use Escape to close modals
5. Verify focus is always visible

#### Screen Reader Testing
- **Mac**: VoiceOver (Cmd+F5)
- **Windows**: NVDA (free) or JAWS
- **Mobile**: TalkBack (Android), VoiceOver (iOS)

#### Visual Testing
1. Zoom to 200% - content should reflow
2. Test in high contrast mode
3. Test with color blindness simulators
4. Verify no information conveyed by color alone

## Customization

### Adding New Pages

1. Create page component in `src/pages/`:
```tsx
// src/pages/MyPage.tsx
export function MyPage() {
  return <div>My Page Content</div>
}
```

2. Add route in `src/App.tsx`:
```tsx
<Route path="/my-page" element={<MyPage />} />
```

### Creating UI Components

1. Create in `src/components/ui/`:
```tsx
// src/components/ui/mycomponent.tsx
import { cn } from "@/lib/utils"

export function MyComponent({ className, ...props }) {
  return (
    <div className={cn("base-styles", className)} {...props} />
  )
}
```

2. Use Tailwind utilities with design tokens
3. Support className prop for customization
4. Follow accessibility guidelines

### Modifying Theme

Edit CSS variables in `src/index.css`:

```css
:root {
  --primary: 12 140 60;  /* Change primary color */
  --spacing-md: 20px;    /* Adjust spacing */
  /* ... more customizations */
}
```

## Performance

### Optimization Tips

1. **Code Splitting**: Use dynamic imports for large pages
```tsx
const Dashboard = lazy(() => import('./pages/Dashboard'))
```

2. **Image Optimization**: Use WebP format, lazy loading
```tsx
<img loading="lazy" src="image.webp" alt="..." />
```

3. **Memoization**: Use React.memo for expensive components
```tsx
const TableCard = React.memo(({ table }) => { ... })
```

### Build Optimization

```bash
# Analyze bundle size
yarn build
yarn preview

# Check bundle composition
npx vite-bundle-visualizer
```

## Troubleshooting

### Common Issues

**Dev server won't start**
```bash
# Clear node_modules and reinstall
rm -rf node_modules yarn.lock
yarn install
```

**TypeScript errors with @/ imports**
- Ensure `tsconfig.app.json` has paths configured
- Restart TypeScript server in VS Code

**Tailwind styles not working**
- Verify `tailwind.config.js` content paths
- Check `index.css` imports Tailwind directives
- Restart dev server

**Theme not persisting**
- Check browser localStorage is enabled
- Clear site data and try again

## Contributing

### Code Style

- Use TypeScript for all new code
- Follow existing naming conventions
- Keep components small and focused
- Write meaningful commit messages
- Test accessibility before submitting

### Git Workflow

```bash
# Create feature branch
git checkout -b feature/my-feature

# Make changes and commit
git add .
git commit -m "feat: add my feature"

# Push and create PR
git push origin feature/my-feature
```

## Resources

### Design References
- [Apple Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/)
- [WCAG 2.2 Guidelines](https://www.w3.org/WAI/WCAG22/quickref/)
- [Material Design Touch Targets](https://material.io/design/usability/accessibility.html)

### Development
- [React Documentation](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Vite Guide](https://vitejs.dev/guide/)

### Accessibility
- [WebAIM](https://webaim.org/)
- [A11y Project](https://www.a11yproject.com/)
- [ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/)

## License

This is a proof-of-concept project. Adapt as needed for your use case.

## Support

For questions or issues, refer to:
- PLAN.md for implementation details
- This README for usage guide
- Source code comments for technical details

---

Built with ❤️ using modern web technologies
