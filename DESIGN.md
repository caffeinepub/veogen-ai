# Design Brief

## Visual Direction
Premium dark tech — AI-forward, trustworthy, modern. Deep backgrounds with vibrant electric cyan/violet accents. Minimalist interface, maximum clarity.

## Tone
Professional, forward-thinking, capable. Design confidence without unnecessary ornamentation.

## Differentiation
Deep contrast between fixed sidebar (near-black) and elevated main canvas. Status badges communicate state through color + shape instantly. Typography-driven hierarchy (Space Grotesk display, Nunito body). Minimal shadows for depth without decoration.

## Color Palette

| Token | OKLCH | Purpose |
|-------|-------|---------|
| Primary | `0.68 0.17 237` | CTAs, interactive elements, focus rings |
| Accent | `0.72 0.22 262` | Highlights, active states, secondary CTAs |
| Success | `0.65 0.17 142` | Completed status, confirmation |
| Warning | `0.72 0.18 85` | Processing, pending, caution |
| Destructive | `0.65 0.19 22` | Errors, failed status, destructive actions |
| Background | `0.12 0 0` (dark) | Page background, near-black |
| Card | `0.16 0 0` (dark) | Elevated surfaces, content cards |
| Border | `0.26 0 0` (dark) | Subtle dividers, input borders |

## Typography
- **Display**: Space Grotesk (700 bold for headings, 400 regular for hierarchy)
- **Body**: Nunito (400 regular, 700 bold for emphasis)
- **Mono**: JetBrains Mono (400 for technical content, UI labels)

## Structural Zones

| Zone | Background | Border | Purpose |
|------|------------|--------|---------|
| Sidebar | `--sidebar` (0.14 0 0) | `--sidebar-border` | Fixed left nav, deep dark |
| Header | Transparent/minimal | None | Thin focus line only |
| Main Canvas | `--background` (0.12 0 0) | None | Primary content area |
| Cards | `--card` (0.16 0 0) | `--border` | Elevated content surfaces |
| Input Fields | `--input` (0.2 0 0) | `--border` | Form elements, focus ring primary |
| Status Badges | Color-coded | None | Inline status indicators |

## Elevation & Depth
- **Level 0**: Background (0.12 0 0)
- **Level 1**: Cards, inputs (0.16-0.2 0 0)
- **Level 2**: Popovers, dropdowns (0.2-0.22 0 0)
- **Shadow subtle**: `0 2px 4px 0 rgba(0,0,0,0.08)` for cards
- **Shadow elevated**: `0 10px 24px 0 rgba(0,0,0,0.12)` for modals

## Spacing & Rhythm
- Base unit: `0.25rem` (4px)
- Primary spacing: 16px, 24px, 32px
- Component gaps: 8px (tight), 12px (normal), 16px (loose)
- Sidebar width: Fixed `240px` (responsive: collapse on mobile)

## Component Patterns
- **Buttons**: Primary (cyan, full width in forms), secondary (violet accent), ghost (border only)
- **Status Badges**: Inline `badge-success`, `badge-warning`, `badge-error`, `badge-processing` utilities
- **Form Inputs**: Full width, focus ring primary, border subtle
- **Navigation**: Sidebar links with active state (left border + primary color), icon + label

## Motion
- **Transitions**: `all 0.3s cubic-bezier(0.4, 0, 0.2, 1)` (default smooth)
- **Focus states**: Ring `primary` color, 2px offset
- **Hover states**: Brighten background or text by `+0.04` lightness

## Constraints
- Dark mode only; no light mode
- Sidebar always visible on desktop (`md:` up); hamburger on mobile
- Max content width: 1400px, centered
- No decorative gradients or animations; focus on usability

## Signature Detail
Status badge system with color-coded chips for queue/processing/success/error states. Each badge uses a specific color + icon to communicate state at a glance.
