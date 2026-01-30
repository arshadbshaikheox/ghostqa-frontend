# Ghost QC Global Styles

This directory contains all global CSS styles for the Ghost QC application, organized according to the Design System specification.

## Files Overview

### 1. `variables.css`
Contains all CSS custom properties (design tokens) from the Design System:
- **Colors**: Brand, semantic, status, and neutral colors
- **Typography**: Font families, sizes, weights, and line heights
- **Spacing**: 8px-based spacing scale (space-0 through space-20)
- **Shadows**: sm, md, lg, xl shadow values
- **Border Radius**: sm, base, md, lg, xl, full
- **Transitions**: Fast, base, slow durations with easing functions
- **Layout**: Content widths, header height, sidebar dimensions
- **Z-index**: Layering scale for modals, dropdowns, tooltips, etc.

### 2. `global.css`
Global styles and CSS reset:
- Modern CSS reset/normalization
- Box-sizing: border-box for all elements
- Base typography styles
- Smooth scrolling behavior
- Accessible focus outlines
- Custom text selection colors
- Webkit scrollbar styling
- Print media styles
- Reduced motion support for accessibility

### 3. `antd-overrides.css`
Ant Design component customizations:
- Applies design system colors to Ant Design components
- Custom button styles (primary, danger, sizes)
- Enhanced table styles (headers, rows, hover states)
- Form field styling (inputs, selects, validation states)
- Card, modal, and drawer customizations
- Badge, tag, and alert styling
- Layout component overrides (header, sidebar, content)
- All other Ant Design components themed to match Ghost QC

### 4. `utilities.css`
Utility classes for rapid development:
- **Text utilities**: Alignment, colors, sizes, weights, transforms
- **Spacing utilities**: Margin and padding classes (m-*, p-*, mt-*, etc.)
- **Display utilities**: Flex, grid, block, inline, hidden
- **Flexbox utilities**: Direction, wrap, justify, align, gap
- **Grid utilities**: Column layouts (grid-cols-*)
- **Width/Height**: Responsive sizing classes
- **Position**: Relative, absolute, fixed, sticky
- **Background**: Color utilities
- **Border**: Border and radius utilities
- **Shadow**: Box shadow utilities
- **Common patterns**: Container, card, stack layouts

### 5. `index.css`
Main entry point that imports all other stylesheets in the correct order.

## Usage

### Basic Setup

Import the main stylesheet in your application entry point:

```typescript
// src/main.tsx or src/App.tsx
import '@/shared/styles/index.css';
```

This will automatically import all styles in the correct order:
1. Variables (design tokens)
2. Global styles & reset
3. Ant Design overrides
4. Utility classes

### Using CSS Variables

Access design tokens in your component styles:

```css
.my-component {
  color: var(--text-primary);
  background-color: var(--bg-container);
  padding: var(--space-4);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-md);
  transition: all var(--transition-fast) var(--ease-out);
}

.my-button {
  background-color: var(--color-primary);
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-medium);
}
```

### Using Utility Classes

Apply utility classes directly in your JSX:

```tsx
// Text styling
<h1 className="text-2xl font-semibold text-primary">Page Title</h1>
<p className="text-base text-secondary">Description text</p>

// Spacing
<div className="mt-4 mb-6 px-4 py-2">Content</div>

// Layout
<div className="flex items-center justify-between gap-4">
  <span>Left</span>
  <span>Right</span>
</div>

// Background and borders
<div className="bg-container rounded-lg shadow-md p-6">
  Card content
</div>

// Common patterns
<div className="container">
  <div className="card">
    <div className="stack">
      <h2>Card Title</h2>
      <p>Card content</p>
      <div className="inline-stack">
        <button>Action 1</button>
        <button>Action 2</button>
      </div>
    </div>
  </div>
</div>
```

### Status Colors

Use status color variables for test execution states:

```css
.test-status {
  color: var(--status-passed);    /* Green */
  color: var(--status-failed);    /* Red */
  color: var(--status-running);   /* Blue */
  color: var(--status-healed);    /* Purple */
  color: var(--status-skipped);   /* Gray */
  color: var(--status-pending);   /* Orange */
  color: var(--status-blocked);   /* Orange-red */
}
```

### Responsive Design

Ant Design's responsive utilities are available:

```tsx
import { Row, Col } from 'antd';

<Row gutter={[16, 16]}>
  <Col xs={24} sm={12} md={8} lg={6}>Column 1</Col>
  <Col xs={24} sm={12} md={8} lg={6}>Column 2</Col>
  <Col xs={24} sm={12} md={8} lg={6}>Column 3</Col>
  <Col xs={24} sm={12} md={8} lg={6}>Column 4</Col>
</Row>
```

Breakpoints:
- `xs`: <576px (mobile)
- `sm`: ≥576px (tablet portrait)
- `md`: ≥768px (tablet landscape)
- `lg`: ≥992px (desktop)
- `xl`: ≥1200px (large desktop)
- `xxl`: ≥1600px (extra large desktop)

## Best Practices

### 1. Prefer Design Tokens Over Hard-Coded Values

❌ **Don't:**
```css
.component {
  color: #1890ff;
  padding: 16px;
  border-radius: 8px;
}
```

✅ **Do:**
```css
.component {
  color: var(--color-primary);
  padding: var(--space-4);
  border-radius: var(--radius-lg);
}
```

### 2. Use Utility Classes for Common Patterns

❌ **Don't:**
```css
.my-spacing {
  margin-top: 16px;
  margin-bottom: 24px;
}
```

✅ **Do:**
```tsx
<div className="mt-4 mb-6">Content</div>
```

### 3. Use Semantic Color Variables

❌ **Don't:**
```css
.success-message {
  color: #52c41a;
  background: #f6ffed;
}
```

✅ **Do:**
```css
.success-message {
  color: var(--color-success-active);
  background-color: var(--color-success-bg);
}
```

### 4. Combine Utilities for Complex Layouts

```tsx
<div className="flex flex-col gap-4 p-6 bg-container rounded-lg shadow-md">
  <h2 className="text-xl font-semibold text-primary">Title</h2>
  <div className="flex items-center justify-between">
    <span className="text-secondary">Description</span>
    <button className="text-primary font-medium">Action</button>
  </div>
</div>
```

### 5. Maintain Consistency

- Always use the spacing scale (space-1 through space-20)
- Use semantic colors for status indicators
- Apply consistent border radius values
- Use standard shadow values for elevation

## Accessibility

These styles include built-in accessibility features:

- **Focus Indicators**: Visible focus outlines on all interactive elements
- **Color Contrast**: All color combinations meet WCAG 2.1 AA standards
- **Reduced Motion**: Respects `prefers-reduced-motion` media query
- **Screen Reader Support**: Includes `.sr-only` utility class
- **Skip Links**: `.skip-to-main` class for keyboard navigation

## Design System Reference

For complete design system documentation, see:
- `DESIGN_SYSTEM.md` in the project root

## Maintenance

When updating these styles:

1. Always reference DESIGN_SYSTEM.md for approved values
2. Test changes across all major browsers (Chrome, Firefox, Safari, Edge)
3. Verify WCAG 2.1 AA compliance for color contrast
4. Test with keyboard navigation and screen readers
5. Check responsive behavior at all breakpoints
6. Document any new variables or utilities added

## Version

Current Version: 1.0
Last Updated: 2026-01-09
