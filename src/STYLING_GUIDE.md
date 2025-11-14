# Kreasi Hangat - Playful & Kid-Friendly Styling Guide 🎨

## Color Palette - Dominan & Playful

### Warna Dominan (Primary Colors)
- **Pink Muda** (`#FFDEF8`) - Background utama, soft & friendly
- **Pink** (`#FFB3E1`) - Interactive elements, buttons, highlights
- **Krem** (`#FCF5E6`) - Secondary background, cards, accents

### Warna Aksen (Accent Colors)
- **Maroon** (`#822021`) - Text, icons, contrast elements
- **Coklat** (`#B49F9A`) - Secondary text, borders
- **Broken White** (`#FAF8F1`) - Clean backgrounds, text on dark
- **Khaky** (`#FFBE8E`) - Badges, special highlights

### CSS Variables
```css
--pink-muda: #FFDEF8;    /* Main background */
--pink: #FFB3E1;          /* Primary interactive */
--krem: #FCF5E6;          /* Secondary background */
--maroon: #822021;        /* Text & contrast */
--coklat: #B49F9A;        /* Muted text */
--broken-white: #FAF8F1;  /* Clean backgrounds */
--khaky: #FFBE8E;         /* Special accents */
```

## Typography 📝

### Font Families

#### 1. Judul (H1) - Symphony / Courier New
```css
font-family: 'Symphony', 'Courier New', monospace;
font-weight: 700 (bold);
```
**Tailwind class**: `font-symphony font-bold`
**Usage**: Main page titles, brand name

#### 2. Sub Judul (H2, H3, H4) - Latuscha / Georgia
```css
font-family: 'Latuscha', Georgia, serif;
font-weight: 600 (semibold);
```
**Tailwind class**: `font-latuscha font-semibold`
**Usage**: Section headers, card titles, subtitles

#### 3. Isi / Body Text - Open Sans
```css
font-family: 'Open Sans', -apple-system, sans-serif;
font-weight: 400 (normal) / 500 (medium);
```
**Tailwind class**: `font-open-sans`
**Usage**: Body text, descriptions, buttons, inputs

## Playful Design Elements 🎪

### 1. Backgrounds

#### Main Background (Body)
```css
/* Automatically applied - with radial gradient circles */
background: #FFDEF8 with overlaying radial gradients
```

#### Card Backgrounds
```jsx
<Card className="bg-white border-3 border-pink rounded-playful" />
<Card className="bg-gradient-to-br from-white to-pink-muda/10" />
```

#### Glass Effect
```jsx
<header className="glass-pink" />
/* Creates frosted glass effect with pink tint */
```

### 2. Borders & Corners

#### Playful Rounded Corners
- `rounded-playful` = 1.5rem (24px)
- `rounded-playful-lg` = 2rem (32px)
- `rounded-playful-xl` = 2.5rem (40px)

```jsx
<button className="rounded-playful" />
<Card className="rounded-playful-lg" />
```

#### Borders
- Standard: `border-2 border-pink` or `border-3 border-pink`
- Soft: `border-pink/30` or `border-pink/50`

### 3. Shadows - Soft & Playful

```jsx
<div className="shadow-playful" />      /* Small soft shadow */
<div className="shadow-playful-lg" />   /* Medium shadow */
<div className="shadow-playful-xl" />   /* Large shadow */
```

All shadows use pink tint for cohesive look.

### 4. Gradients

```css
.gradient-pink-playful    /* Pink → Pink Muda → Krem */
.gradient-pink-warm       /* Pink → Pink Muda */
.gradient-krem-pink       /* Krem → Pink Muda */
.gradient-pink-vibrant    /* Pink Dark → Pink */
```

**Usage:**
```jsx
<div className="gradient-pink-warm p-4 rounded-playful" />
```

### 5. Animations

#### Hover Lift
```jsx
<Card className="hover-lift" />
/* Lifts up on hover with shadow */
```

#### Float Animation
```jsx
<div className="animate-float" />        /* 6s float cycle */
<div className="animate-float-slow" />   /* 8s slow float */
```

#### Soft Pulse
```jsx
<Badge className="animate-pulse-soft" />
/* Gentle pulsing for attention */
```

#### Animated Gradient Background
```jsx
<section className="gradient-animated" />
/* Slowly shifting gradient colors */
```

### 6. Interactive Elements

#### Playful Card
```jsx
<Card className="card-playful" />
/* Auto includes: border, hover lift, rotation */
```

#### Playful Button
```jsx
<Button className="btn-playful" />
/* Pink gradient, rounded, shadow, hover effects */
```

#### Sticker Effect
```jsx
<Badge className="sticker" />
/* Offset shadow for sticker-like appearance */
```

## Component Patterns 🎯

### Header
```jsx
<header className="bg-krem border-b-4 border-pink shadow-playful-lg">
  <div className="gradient-pink-warm p-2 rounded-playful shadow-playful">
    <Flame className="text-maroon" />
  </div>
  <span className="font-symphony font-bold text-maroon">
    Kreasi Hangat
  </span>
</header>
```

### Navigation Buttons
```jsx
<button className={`
  font-open-sans px-4 py-2 rounded-playful transition-all
  ${isActive 
    ? 'bg-pink text-maroon font-semibold shadow-playful' 
    : 'text-maroon hover:bg-pink/30 hover:scale-105'
  }
`}>
  Menu Item
</button>
```

### Primary Button
```jsx
<Button className="btn-playful">
  Daftar Sekarang!
</Button>

/* Or custom: */
<Button className="
  gradient-pink-warm 
  text-maroon 
  rounded-playful 
  shadow-playful 
  hover:scale-105 
  transition-all
  font-open-sans 
  font-semibold
">
  Click Me!
</Button>
```

### Event Card
```jsx
<Card className="card-playful">
  <div className="relative overflow-hidden h-48">
    <img className="group-hover:scale-110 group-hover:rotate-2 transition-all duration-500" />
    <Badge className="sticker text-maroon">
      Workshop
    </Badge>
  </div>
  
  <CardContent className="bg-gradient-to-br from-white to-pink-muda/10">
    <h3 className="font-latuscha text-maroon">
      Event Title
    </h3>
    <div className="font-open-sans text-coklat">
      <Calendar className="text-pink" />
      Details...
    </div>
  </CardContent>
  
  <CardFooter>
    <Button className="btn-playful">
      Lihat Detail
    </Button>
  </CardFooter>
</Card>
```

### Hero Section
```jsx
<section className="py-20 gradient-pink-playful relative overflow-hidden">
  {/* Floating decorative shapes */}
  <div className="absolute top-10 left-10 w-32 h-32 shape-circle animate-float opacity-20" />
  <div className="absolute bottom-10 right-10 w-40 h-40 shape-blob animate-float-slow opacity-20" />
  
  <div className="container mx-auto px-4 text-center relative z-10">
    <h1 className="font-symphony font-bold text-maroon text-4xl lg:text-6xl mb-4">
      Kreasi Hangat 🎨
    </h1>
    <h2 className="font-latuscha text-maroon text-xl lg:text-2xl mb-6">
      Platform Workshop Kreatif untuk Semua Usia
    </h2>
    <p className="font-open-sans text-coklat max-w-2xl mx-auto mb-8">
      Bergabunglah dengan komunitas kreatif kami!
    </p>
    <Button className="btn-playful text-lg px-8 py-6">
      🚀 Mulai Sekarang
    </Button>
  </div>
</section>
```

### Footer
```jsx
<footer className="bg-maroon text-broken-white relative overflow-hidden">
  {/* Decorative background circles */}
  <div className="absolute inset-0 opacity-10">
    <div className="absolute top-10 left-10 w-32 h-32 rounded-full bg-pink" />
    <div className="absolute bottom-10 right-10 w-40 h-40 rounded-full bg-krem" />
  </div>
  
  <div className="relative z-10">
    <div className="gradient-pink-warm p-2 rounded-playful">
      <Flame className="text-maroon" />
    </div>
    <h3 className="font-latuscha text-krem">Section Title</h3>
    <p className="font-open-sans text-pink-muda/80">
      Content text
    </p>
    
    {/* Social icons with hover effect */}
    <a className="bg-pink-muda/20 rounded-playful hover:bg-pink hover:scale-110 transition-all">
      <Facebook className="text-pink-muda" />
    </a>
  </div>
</footer>
```

### Admin Sidebar
```jsx
<aside className="glass-pink border-r-4 border-pink">
  <button className={`
    rounded-playful font-open-sans transition-all
    ${isActive 
      ? 'bg-pink text-maroon font-semibold shadow-playful scale-105' 
      : 'text-maroon hover:bg-pink/30 hover:scale-102'
    }
  `}>
    Menu Item
  </button>
</aside>
```

### Form Input
```jsx
<div className="space-y-2">
  <Label className="font-open-sans font-medium text-maroon">
    Nama Lengkap
  </Label>
  <Input 
    className="
      border-2 border-pink/30 
      rounded-playful 
      focus:border-pink 
      focus:ring-pink
      font-open-sans
    " 
  />
</div>
```

### Alert/Info Box
```jsx
<div className="bg-pink-muda border-2 border-pink rounded-playful p-4 shadow-playful">
  <p className="font-open-sans text-maroon">
    ℹ️ Info penting untuk Anda!
  </p>
</div>

/* Success */
<div className="bg-krem border-2 border-pink rounded-playful p-4">
  <p className="font-open-sans text-maroon">
    ✅ Berhasil!
  </p>
</div>
```

### Badge/Tag
```jsx
<Badge className="sticker text-maroon font-open-sans">
  Workshop
</Badge>

<Badge className="bg-pink text-maroon rounded-playful font-open-sans">
  Popular
</Badge>

<Badge className="bg-khaky text-maroon rounded-playful font-open-sans">
  🔥 Hot!
</Badge>
```

## Kid-Friendly Design Principles 👶

### 1. **High Contrast for Readability**
- Maroon text on pink/krem backgrounds
- Clear, readable fonts (Open Sans for body)

### 2. **Large Touch Targets**
- Minimum button size: 44x44px
- Generous padding: `px-4 py-2.5` or more
- Easy to tap/click for small fingers

### 3. **Playful Interactions**
- Hover effects with scale transforms
- Smooth transitions (0.3s)
- Bounce/float animations on decorative elements

### 4. **Visual Feedback**
- Clear active states (different color + shadow)
- Hover states change appearance
- Loading states with animations

### 5. **Friendly Icons & Emojis**
- Use emojis where appropriate: 🎨 🚀 ✨ 💖 🔥
- Colorful icons with pink/maroon tint
- Rounded icon containers

### 6. **Soft Shadows**
- No harsh black shadows
- Pink-tinted soft shadows for depth
- Multiple layer shadows for dimension

### 7. **Rounded Everything**
- No sharp corners on interactive elements
- Minimum: `rounded-playful` (1.5rem)
- Creates friendlier, softer appearance

## Accessibility Notes ♿

Despite playful design, maintain accessibility:

1. **Color Contrast**: Maroon (#822021) on pink backgrounds meets WCAG AA
2. **Focus States**: All interactive elements have visible focus
3. **Touch Targets**: All buttons 44x44px minimum
4. **Animation**: Can be disabled with `prefers-reduced-motion`
5. **Alt Text**: All images have descriptive alt text

## Quick Reference Table

| Element | Classes |
|---------|---------|
| **Main Background** | Auto-applied with radial gradients on body |
| **Page Title (H1)** | `font-symphony font-bold text-maroon` |
| **Section Title (H2)** | `font-latuscha font-semibold text-maroon` |
| **Body Text** | `font-open-sans text-coklat` |
| **Primary Button** | `btn-playful` |
| **Card** | `card-playful` or `border-3 border-pink rounded-playful-lg` |
| **Badge/Tag** | `sticker text-maroon` |
| **Icon Container** | `gradient-pink-warm p-3 rounded-playful shadow-playful` |
| **Glass Header** | `glass-pink border-b-4 border-pink shadow-playful-lg` |
| **Hover Effect** | `hover-lift` or `hover:scale-105 transition-all` |

## Color Usage Guidelines

### Backgrounds
- **Main pages**: Pink Muda (#FFDEF8) - already applied to body
- **Cards**: White or `from-white to-pink-muda/10`
- **Headers**: Glass effect with `glass-pink`
- **Footers**: Maroon with decorative pink/krem circles

### Text
- **Headings**: Maroon (#822021)
- **Body**: Coklat (#B49F9A) or Maroon
- **Muted**: Pink Muda (#FFDEF8) on dark backgrounds

### Interactive Elements
- **Default**: Pink (#FFB3E1) background
- **Hover**: Darker pink or scale up
- **Active**: Bold + shadow + scale
- **Disabled**: 50% opacity

### Borders
- **Default**: `border-2 border-pink` or `border-3 border-pink`
- **Subtle**: `border-pink/30` or `border-pink-muda`
- **Hover**: `border-pink` solid

## Implementation Checklist ✅

When creating a new component:
- [ ] Use appropriate font family (Symphony/Latuscha/Open Sans)
- [ ] Apply playful rounded corners (`rounded-playful`)
- [ ] Add soft pink-tinted shadows (`shadow-playful`)
- [ ] Include hover effects (scale/lift)
- [ ] Use color palette consistently
- [ ] Add smooth transitions (0.3s)
- [ ] Ensure text contrast meets WCAG AA
- [ ] Make interactive elements 44x44px minimum
- [ ] Consider adding emoji/icon for visual interest
- [ ] Test on mobile for touch-friendliness

---

**Made with 💖 for Kreasi Hangat**
*A playful, kid-friendly, creative platform*
