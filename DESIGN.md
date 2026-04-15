# Design Brief: Green Flow

**Purpose**: Smart irrigation dashboard for urban gardeners. Fresh, botanical, modern productivity interface.

## Tone & Differentiation
Clean modern interface inspired by growing things. Data visualization with botanical accents. No generic blues — every action tied to green/amber palette. Color conveys status and emotion: green = healthy, amber = caution, red = critical.

## Color Palette (OKLCH)

| Token | Value | Usage |
|-------|-------|-------|
| Primary | L: 0.38 C: 0.12 H: 150 | Forest green — trust, control, primary actions |
| Secondary | L: 0.82 C: 0.10 H: 160 | Fresh mint — calm, secondary, healthy state |
| Accent | L: 0.74 C: 0.18 H: 45 | Warm amber — warnings, highlights, CTAs |
| Success | L: 0.65 C: 0.18 H: 140 | Garden green — healthy moisture, active zones |
| Warning | L: 0.82 C: 0.17 H: 95 | Golden yellow — approaching threshold |
| Destructive | L: 0.55 C: 0.22 H: 25 | Warm red — critical moisture, alerts |
| Muted | L: 0.92 C: 0 H: 0 | Light neutral — secondary text, disabled states |

## Typography
- **Display**: Bricolage Grotesque — geometric, confident (headings, zone names)
- **Body**: DM Sans — clean, readable (descriptions, data)
- **Mono**: JetBrains Mono — temperatures, water volumes

## Shape & Elevation
- Border radius: 10px (approachable, not sharp)
- Minimal shadows; depth via layering and subtle borders
- Cards: 1px border on `--border` color, lifted on hover via `transition-smooth`

## Structural Zones
- **Header**: Elevated card with mint secondary background, forest green text, status badge
- **Sidebar**: Soft neutral with forest green active states, crisp borders
- **Main content**: Clean background, cards on card color with subtle borders
- **Alerts**: Color-coded banners (green/amber/red) with left accent stripe
- **Charts**: Multi-color bars and lines using `--chart-1` through `--chart-5`

## Component Patterns
- Zone status cards: icon + moisture % + last watered + color bar
- Weather widget: icon, temp, forecast, rain probability
- Usage chart: stacked bar by day, color-coded by zone
- Alert banners: left 4px stripe, icon, message, dismissible
- Buttons: forest green primary, mint secondary, amber accents; no background on tertiary

## Motion
- Entrance: fade-in on mount
- Interactive: `transition-smooth` on hover/active states
- Alerts: gentle slide-in from top

## Constraints
- Max 3 chart colors visible at once to avoid visual clutter
- Sidebar max-width 280px on desktop, collapse on mobile
- Always show soil moisture as dominant metric (% or color bar)
- Avoid pure black text; use `--foreground` token with slight warmth
