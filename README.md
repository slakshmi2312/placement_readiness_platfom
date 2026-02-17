# KodNest Premium Build System

A premium SaaS design system built with calm, intentional, coherent, and confident design principles.

## Design Philosophy

- **Calm**: No flashy animations or distracting elements
- **Intentional**: Every element serves a purpose
- **Coherent**: Consistent spacing, typography, and colors throughout
- **Confident**: Clear hierarchy and professional presentation

## Design Tokens

### Colors
- Background: `#F7F6F3` (off-white)
- Primary Text: `#111111`
- Accent: `#8B0000` (deep red)
- Success: `#4A7C59` (muted green)
- Warning: `#B8860B` (muted amber)

### Typography
- Headings: Serif font (Crimson Text)
- Body: Sans-serif font (Inter)
- Body text size: 17px
- Line height: 1.7
- Max text width: 720px

### Spacing Scale
- 8px, 16px, 24px, 40px, 64px

### Transitions
- Default: 150ms ease-in-out
- Slow: 200ms ease-in-out

## Layout Structure

Every page follows this structure:
1. **Top Bar**: Project name, progress indicator, status badge
2. **Context Header**: Large serif headline with one-line subtext
3. **Main Content**: 
   - Primary Workspace (70% width)
   - Secondary Panel (30% width)
4. **Proof Footer**: Checklist with proof inputs

## Components

- `TopBar`: Navigation and status
- `ContextHeader`: Page context and purpose
- `Workspace`: Main content area
- `SecondaryPanel`: Step explanation and actions
- `ProofFooter`: Proof checklist
- `Button`: Primary and secondary variants
- `Card`: Content container
- `Input`: Form input with label and error states
- `Badge`: Status indicators

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```
