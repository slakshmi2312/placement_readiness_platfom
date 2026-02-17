# KodNest Premium Build System - Design System Guide

## Design Philosophy

**Calm, Intentional, Coherent, Confident**

This design system is built for serious B2C products. It prioritizes clarity and professionalism over flashy effects.

### Core Principles

1. **Calm**: No gradients, glassmorphism, neon colors, or animation noise
2. **Intentional**: Every element serves a clear purpose
3. **Coherent**: Consistent spacing, typography, and colors throughout
4. **Confident**: Clear hierarchy and professional presentation

## Color System

Maximum 4 colors across the entire system:

- **Background**: `#F7F6F3` (off-white)
- **Primary Text**: `#111111` (near black)
- **Accent**: `#8B0000` (deep red)
- **Status Colors**:
  - Success: `#4A7C59` (muted green)
  - Warning: `#B8860B` (muted amber)
  - Error: `#8B0000` (same as accent)

### Usage

```css
background-color: var(--color-background);
color: var(--color-text-primary);
border-color: var(--color-border-default);
```

## Typography

### Headings
- **Font**: Serif (Crimson Text, Georgia fallback)
- **Size**: Large, confident
- **Spacing**: Generous spacing between headings and content
- **Weight**: Regular (400) or Semibold (600) for emphasis

### Body Text
- **Font**: Clean sans-serif (Inter, system font fallback)
- **Size**: 17px (16-18px range)
- **Line Height**: 1.7 (1.6-1.8 range)
- **Max Width**: 720px for text blocks
- **No decorative fonts, no random sizes**

### Usage

```css
font-family: var(--font-family-heading); /* for headings */
font-family: var(--font-family-body); /* for body */
font-size: var(--font-size-body);
line-height: var(--line-height-body);
```

## Spacing System

**Consistent scale only**: 8px, 16px, 24px, 40px, 64px

Never use random spacing like 13px, 27px, etc. Whitespace is part of the design.

### Usage

```css
padding: var(--spacing-sm); /* 16px */
margin-bottom: var(--spacing-md); /* 24px */
gap: var(--spacing-lg); /* 40px */
```

## Global Layout Structure

Every page must follow this structure:

```
[Top Bar]
  ↓
[Context Header]
  ↓
[Primary Workspace (70%) + Secondary Panel (30%)]
  ↓
[Proof Footer]
```

### Top Bar
- **Left**: Project name
- **Center**: Progress indicator (Step X / Y)
- **Right**: Status badge (Not Started / In Progress / Shipped)

### Context Header
- Large serif headline
- One-line subtext
- Clear purpose, no hype language

### Primary Workspace (70% width)
- Main product interaction area
- Clean cards, predictable components
- No crowding

### Secondary Panel (30% width)
- Step explanation (short)
- Copyable prompt box
- Action buttons: Copy, Build in Lovable, It Worked, Error, Add Screenshot
- Calm styling

### Proof Footer (persistent bottom section)
- Checklist style: □ UI Built □ Logic Working □ Test Passed □ Deployed
- Each checkbox requires user proof input

## Components

### Button

**Primary Button**: Solid deep red background
**Secondary Button**: Outlined with border

```tsx
<Button variant="primary">Primary Action</Button>
<Button variant="secondary">Secondary Action</Button>
```

### Card

Subtle border, no drop shadows, balanced padding.

```tsx
<Card>
  <h3>Card Title</h3>
  <p>Card content</p>
</Card>
```

### Input

Clean borders, no heavy shadows, clear focus state.

```tsx
<Input
  label="Field Label"
  placeholder="Enter value..."
  value={value}
  onChange={handleChange}
/>
```

### Badge

Status indicators with consistent styling.

```tsx
<Badge variant="success">Success</Badge>
<Badge variant="warning">Warning</Badge>
<Badge variant="error">Error</Badge>
```

## Interaction Rules

- **Transitions**: 150-200ms, ease-in-out
- **No bounce**: Smooth, predictable animations
- **No parallax**: Keep interactions simple
- **Hover effects**: Consistent across all interactive elements

## Error & Empty States

### Errors
- Explain what went wrong
- Provide how to fix it
- Never blame the user

### Empty States
- Provide next action
- Never feel dead
- Guide user forward

## Visual Consistency

- Same hover effect everywhere
- Same border radius everywhere
- Same transition timing everywhere
- Everything must feel like one mind designed it
- No visual drift

## Implementation Notes

1. Use CSS variables for all design tokens
2. Follow the spacing scale strictly
3. Maintain typography hierarchy
4. Keep color usage minimal (max 4 colors)
5. Ensure all components follow the same interaction patterns
