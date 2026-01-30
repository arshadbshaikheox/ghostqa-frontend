# Ghost QC Styles - Quick Reference

## Most Commonly Used CSS Variables

### Colors

```css
/* Primary Colors */
--color-primary: #1890ff;
--color-primary-hover: #40a9ff;
--color-primary-light: #e6f7ff;

/* Status Colors */
--status-passed: #52c41a;      /* Green */
--status-failed: #f5222d;      /* Red */
--status-running: #1890ff;     /* Blue */
--status-healed: #722ed1;      /* Purple */
--status-skipped: #8c8c8c;     /* Gray */
--status-pending: #faad14;     /* Orange */

/* Semantic Colors */
--color-success: #52c41a;
--color-warning: #faad14;
--color-error: #f5222d;
--color-info: #13c2c2;

/* Text Colors */
--text-primary: rgba(0, 0, 0, 0.85);
--text-secondary: rgba(0, 0, 0, 0.65);
--text-tertiary: rgba(0, 0, 0, 0.45);

/* Background Colors */
--bg-base: #ffffff;
--bg-layout: #f0f2f5;
--bg-container: #ffffff;
--bg-hover: rgba(0, 0, 0, 0.04);

/* Borders */
--border-base: #d9d9d9;
--border-light: #f0f0f0;
```

### Spacing (8px base unit)

```css
--space-1: 4px;
--space-2: 8px;
--space-3: 12px;
--space-4: 16px;    /* Most common */
--space-6: 24px;    /* Card padding */
--space-8: 32px;
--space-12: 48px;
```

### Typography

```css
/* Font Sizes */
--font-size-sm: 12px;
--font-size-base: 14px;    /* Default */
--font-size-lg: 16px;
--font-size-h4: 20px;
--font-size-h3: 24px;
--font-size-h2: 30px;
--font-size-h1: 38px;

/* Font Weights */
--font-weight-normal: 400;
--font-weight-medium: 500;
--font-weight-semibold: 600;
--font-weight-bold: 700;

/* Line Heights */
--line-height-base: 1.5715;
--line-height-heading: 1.35;
```

### Shadows

```css
--shadow-sm: 0 2px 8px rgba(0, 0, 0, 0.08);
--shadow-md: 0 4px 12px rgba(0, 0, 0, 0.12);
--shadow-lg: 0 6px 16px rgba(0, 0, 0, 0.16);
--shadow-xl: 0 9px 28px rgba(0, 0, 0, 0.20);
```

### Border Radius

```css
--radius-sm: 2px;
--radius-base: 4px;
--radius-lg: 8px;
--radius-full: 9999px;
```

### Transitions

```css
--transition-fast: 150ms;
--transition-base: 200ms;
--transition-slow: 300ms;

--ease-out: cubic-bezier(0, 0, 0.2, 1);
--ease-in-out: cubic-bezier(0.4, 0, 0.2, 1);
```

## Most Commonly Used Utility Classes

### Text

```html
<!-- Alignment -->
<div class="text-center">Centered</div>
<div class="text-right">Right aligned</div>

<!-- Colors -->
<span class="text-primary">Primary text</span>
<span class="text-secondary">Secondary text</span>
<span class="text-success">Success message</span>
<span class="text-error">Error message</span>

<!-- Sizes -->
<p class="text-sm">Small text</p>
<p class="text-base">Normal text</p>
<p class="text-lg">Large text</p>

<!-- Weight -->
<span class="font-medium">Medium weight</span>
<span class="font-semibold">Semibold</span>

<!-- Truncate -->
<div class="truncate">Long text that will be truncated...</div>
```

### Spacing

```html
<!-- Margin -->
<div class="mt-4">Margin top 16px</div>
<div class="mb-6">Margin bottom 24px</div>
<div class="mx-auto">Centered horizontally</div>
<div class="my-4">Margin Y 16px</div>

<!-- Padding -->
<div class="p-4">Padding 16px</div>
<div class="px-6">Padding X 24px</div>
<div class="py-2">Padding Y 8px</div>
```

### Layout - Flexbox

```html
<!-- Basic flex -->
<div class="flex">Flex container</div>
<div class="flex items-center justify-between">
  <span>Left</span>
  <span>Right</span>
</div>

<!-- Vertical stack -->
<div class="flex flex-col gap-4">
  <div>Item 1</div>
  <div>Item 2</div>
</div>

<!-- Common patterns -->
<div class="flex items-center gap-2">
  <Icon />
  <span>Text with icon</span>
</div>
```

### Width & Height

```html
<div class="w-full">Full width</div>
<div class="h-full">Full height</div>
<div class="max-w-narrow">Max width 800px</div>
<div class="max-w-medium">Max width 1200px</div>
```

### Background & Borders

```html
<div class="bg-container rounded-lg shadow-md">
  Card-like container
</div>

<div class="border rounded p-4">
  Bordered box
</div>
```

### Common Layout Patterns

```html
<!-- Container -->
<div class="container">
  Centered container with max-width
</div>

<!-- Card -->
<div class="card">
  Card with padding and shadow
</div>

<!-- Vertical Stack -->
<div class="stack">
  <div>Item 1</div>
  <div>Item 2</div>
  <div>Item 3</div>
</div>

<!-- Horizontal Stack -->
<div class="inline-stack">
  <button>Button 1</button>
  <button>Button 2</button>
</div>
```

## Common Component Patterns

### Status Badge

```tsx
import { Badge } from 'antd';

<Badge status="success" text="Passed" />
<Badge status="error" text="Failed" />
<Badge status="processing" text="Running" />
```

### Card with Header

```tsx
import { Card } from 'antd';

<Card
  title="Card Title"
  extra={<Button>Action</Button>}
>
  <div class="stack">
    <p>Card content</p>
    <div class="inline-stack">
      <Button>Cancel</Button>
      <Button type="primary">Submit</Button>
    </div>
  </div>
</Card>
```

### Form Layout

```tsx
import { Form, Input, Button } from 'antd';

<Form layout="vertical" className="max-w-narrow">
  <Form.Item
    label="Name"
    name="name"
    rules={[{ required: true }]}
  >
    <Input />
  </Form.Item>

  <Form.Item className="mb-0">
    <div className="flex justify-end gap-2">
      <Button>Cancel</Button>
      <Button type="primary" htmlType="submit">
        Submit
      </Button>
    </div>
  </Form.Item>
</Form>
```

### Table with Actions

```tsx
import { Table, Button } from 'antd';

const columns = [
  { title: 'Name', dataIndex: 'name' },
  { title: 'Status', dataIndex: 'status',
    render: (status) => (
      <Badge
        status={status === 'passed' ? 'success' : 'error'}
        text={status}
      />
    )
  },
  {
    title: 'Actions',
    key: 'actions',
    align: 'right',
    render: () => (
      <div className="inline-stack">
        <Button size="small">View</Button>
        <Button size="small">Edit</Button>
      </div>
    )
  }
];

<Table columns={columns} dataSource={data} />
```

### Page Layout

```tsx
<div className="container">
  <div className="mb-6">
    <h1 className="text-2xl font-semibold mb-2">Page Title</h1>
    <p className="text-secondary">Page description</p>
  </div>

  <div className="grid grid-cols-3 gap-4 mb-6">
    <Card>Stat 1</Card>
    <Card>Stat 2</Card>
    <Card>Stat 3</Card>
  </div>

  <Card>
    <Table />
  </Card>
</div>
```

## Color Usage Guidelines

### Status Colors in Components

```tsx
// For test results
const statusColors = {
  passed: 'var(--status-passed)',    // Green
  failed: 'var(--status-failed)',    // Red
  running: 'var(--status-running)',  // Blue
  healed: 'var(--status-healed)',    // Purple
  skipped: 'var(--status-skipped)',  // Gray
  pending: 'var(--status-pending)',  // Orange
};

// Apply in styles
<div style={{ color: statusColors[testStatus] }}>
  {testStatus}
</div>
```

### Background Colors

```tsx
// Success state
<div className="bg-success text-success p-4 rounded">
  Test passed successfully
</div>

// Error state
<div className="bg-error text-error p-4 rounded">
  Test failed
</div>

// Info state
<div className="bg-info text-info p-4 rounded">
  Additional information
</div>
```

## Tips

1. **Consistent Spacing**: Always use spacing utilities (mt-4, p-6) instead of custom values
2. **Color Tokens**: Use CSS variables for colors, never hard-code hex values
3. **Semantic Classes**: Prefer utility classes over custom CSS when possible
4. **Component Composition**: Build complex layouts by combining simple utilities
5. **Responsive**: Use Ant Design's grid system for responsive layouts

## Examples by Use Case

### Dashboard Stats Card
```tsx
<div className="grid grid-cols-4 gap-4">
  <Card className="text-center">
    <div className="text-3xl font-bold text-success mb-2">1,234</div>
    <div className="text-secondary">Passed Tests</div>
  </Card>
</div>
```

### Data Table Row Actions
```tsx
<div className="inline-stack">
  <Button type="text" size="small" icon={<EditOutlined />}>
    Edit
  </Button>
  <Button type="text" size="small" danger icon={<DeleteOutlined />}>
    Delete
  </Button>
</div>
```

### Modal Footer
```tsx
<div className="flex justify-end gap-2">
  <Button onClick={onCancel}>Cancel</Button>
  <Button type="primary" onClick={onSubmit}>
    Confirm
  </Button>
</div>
```

### Status Indicator with Icon
```tsx
<div className="inline-stack">
  <CheckCircleOutlined style={{ color: 'var(--status-passed)' }} />
  <span className="font-medium">Test Passed</span>
</div>
```
