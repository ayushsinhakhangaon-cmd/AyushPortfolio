# Gen-Z Dark Rave Portfolio Design Guidelines

## Design Approach
**Reference-Based**: Drawing inspiration from modern dark-themed portfolios with rave/cyberpunk aesthetics, emphasizing interactive elements and bold visual impact.

## Theme & Visual Identity

**Dark Rave Aesthetic**:
- Deep black/near-black backgrounds (#06040a base, #0b0a10 panels)
- Neon accent palette: Magenta (#ff00c8), Electric Cyan (#00e5ff), Lime (#a8ff00)
- Subtle grain/scanline textures for retro-futuristic feel
- Neon glow effects on interactive elements
- Muted neutral (#9aa0a6) for secondary text

## Typography System

**Font Pairing**:
- Primary: Modern sans-serif (Inter or similar) for body text
- Accent: Monospace (JetBrains Mono) for headers, code snippets, and tech callouts
- Size hierarchy: Large display text for hero (48-72px), Medium for section headers (32-40px), Standard for body (16-18px)
- Font weights: Bold (700) for emphasis, Regular (400) for content, Light (300) for accents

## Layout System

**Spacing**: Use Tailwind units of 2, 4, 6, 8, 12, 16, 20, 24 for consistent rhythm
**Container**: Max-width 1280px, responsive padding (px-4 mobile, px-8 tablet, px-16 desktop)
**Vertical rhythm**: py-12 to py-24 for section spacing

## Page-Specific Layouts

### Home (/)
- Full-viewport interactive three.js 3D hero (100vh) with subtle particle system
- Mouse/touch parallax on 3D elements
- Centered hero content overlay with name, tagline, CTA
- Hero content uses large monospace display text with neon glow
- Minimal UI - let 3D scene dominate

### About (/about)
- Two-column layout (desktop): Bio left, Education/Timeline right
- Single column (mobile, stacked)
- Section headers with neon underline accent
- Card-style panels with subtle border glow

### Skills (/skills)
- Grid of skill categories (2-3 columns desktop, 1 mobile)
- Animated radial progress charts for proficiency levels
- Neon-colored progress fills with glow effects
- Interactive hover states revealing skill details

### Experience (/experience)
- Vertical timeline with alternating left/right cards (desktop)
- Stacked timeline (mobile)
- Connecting line with neon accent color
- Timeline dots with pulsing glow animation

### Projects (/projects)
- Masonry/grid layout of project cards (3 cols desktop, 2 tablet, 1 mobile)
- Filter buttons with neon active states
- Card hover: 3D tilt effect, elevated glow
- Modal/detail view: Full-screen overlay with project showcase

### Contact (/contact)
- Centered form layout (max-width 600px)
- Neon-bordered input fields with glow on focus
- Validation states: green glow (success), red glow (error)
- Submit button with animated neon sweep on hover

## Component Library

### Navigation
- Fixed top navbar, semi-transparent with backdrop blur
- Monospace logo/name, neon accent on active page
- Mobile: Hamburger menu with slide-in panel

### Cards (Projects, Experience)
- Border radius: 14px
- Background: Semi-transparent panel (#0b0a10 with 80% opacity)
- Border: 1px neon gradient on hover
- Box shadow with neon glow (custom CSS variable)

### Buttons
- Primary: Neon gradient background with white text
- Secondary: Transparent with neon border
- Hover: Intensified glow, slight scale (1.05)
- Active states with color shift

### Forms
- Input fields: Dark panel background, neon border on focus
- Labels: Monospace, uppercase, neon accent color
- Validation messages: Small text below field, color-coded

### Page Transitions (barba.js)
- Overlay sweep: Neon gradient slides across viewport (300ms)
- Content fade: Outgoing page fades to 0 opacity (200ms)
- Content fade-in: Incoming page fades from 0 to 1 (300ms)
- Total transition: ~500-600ms smooth

## Interactive Elements

### 3D Hero (three.js)
- Low-poly particle system or geometric shapes
- Instanced rendering for performance
- Subtle continuous rotation/float animation
- Mouse parallax: 10-20% movement offset
- Mobile: Reduced particle count, touch parallax

### Skill Charts
- SVG radial progress with animated stroke-dashoffset
- Animation triggers on scroll into view
- Stagger animation timing for multiple charts

### Project Cards
- 3D tilt on hover (subtle perspective transform)
- Image overlay darkens, neon border appears
- CTA button slides up into view

## Textures & Effects

- Grain overlay: Subtle noise texture at 3-5% opacity over entire viewport
- Scanlines: Repeating horizontal lines at 1-2% opacity (optional)
- Glow implementation: CSS box-shadow with multiple layers, blur radius 12-30px
- Backdrop filters: blur(12px) for glassmorphism effects on overlays

## Accessibility

- High contrast between neon accents and dark backgrounds
- Focus states: Bright neon outline (2px solid)
- Keyboard navigation: All interactive elements focusable
- ARIA labels on icon buttons, custom controls
- Skip to main content link
- Reduced motion: Disable animations when prefers-reduced-motion is active

## Performance Considerations

- Lazy load three.js bundle (dynamic import)
- Code-split three.js scene into separate chunk
- Use next/image for all images with blur placeholder
- Optimize 3D scene: Low polygon count (<10k triangles), instanced rendering
- Debounce mouse parallax calculations
- GPU acceleration: transform3d for animations

## Images

No hero images required - the three.js 3D scene serves as the interactive hero background. Project cards should include project screenshots/mockups (16:9 aspect ratio preferred).