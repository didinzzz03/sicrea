# Color Scheme Update - Kreasi Hangat

## 🎨 New Color Scheme

### Primary Colors
- **Khaky** (`#FFBE8E`) - Background dasar untuk seluruh website
- **Pink** (`#FFB3E1`) - Elemen penting (buttons, highlights, borders)
- **Maroon** (`#822021`) - Text & contrast elements

### Supporting Colors
- **Pink Muda** (`#FFDEF8`) - Soft accents
- **Krem** (`#FCF5E6`) - Secondary backgrounds
- **Coklat** (`#B49F9A`) - Muted text & borders
- **Broken White** (`#FAF8F1`) - Clean backgrounds

## ✅ Updated Components

### 1. Global Styles (`/styles/globals.css`)
- ✅ Background: Khaky (`#FFBE8E`)
- ✅ Primary: Pink (`#FFB3E1`)
- ✅ Added `.glass-khaky` class
- ✅ Updated gradient classes
- ✅ Background pattern with soft radial gradients

### 2. Header (`/components/Header.tsx`)
- ✅ Background: Krem (`#FCF5E6`)
- ✅ Border: Pink (4px)
- ✅ Navigation buttons: Pink for active state
- ✅ Logo icon: Pink gradient
- ✅ Shadow: Playful pink-tinted

### 3. Footer (`/components/Footer.tsx`)
- ✅ Background: Maroon (tetap sama)
- ✅ Text: Broken white & Pink muda
- ✅ Decorative circles

### 4. AdminSidebar (`/components/AdminSidebar.tsx`)
- ✅ Background: Glass khaky
- ✅ Active state: Pink background
- ✅ Border: Pink

### 5. EventCard (`/components/EventCard.tsx`)
- ✅ Border: Pink (3px)
- ✅ Badge: Sticker style with pink border
- ✅ Icons: Pink color
- ✅ Hover: Lift effect with pink shadow

## 📋 Components That Need Update

### Priority 1 - Public Pages
Update these pages to use new color scheme:

#### HomePage (`/pages/HomePage.tsx`)
**Changes needed:**
```jsx
// Hero Section
<section className="gradient-khaky-pink py-20 lg:py-32">
  
// Badge
<div className="bg-white px-4 py-2 rounded-playful shadow-playful border-2 border-pink">
  <Sparkles className="text-pink" />
</div>

// Title
<h1 className="font-symphony font-bold text-maroon">
  Wujudkan Kreativitas Anda Bersama Kami
</h1>

// Primary Button
<Button className="btn-playful">
  Lihat Event Terbaru
  <ArrowRight className="ml-2" />
</Button>

// Stats Card
<div className="gradient-pink-warm p-3 rounded-playful shadow-playful">
  <Users className="text-maroon" />
</div>

// Stats Section Background
<section className="py-16 bg-krem border-y-2 border-pink">

// CTA Section
<section className="py-20 gradient-animated text-maroon">
```

#### EventsPage (`/pages/EventsPage.tsx`)
**Changes needed:**
```jsx
// Header
<h1 className="font-symphony font-bold text-maroon">Event & Workshop</h1>

// Filter buttons
<Button className={`rounded-playful ${selected ? 'bg-pink' : 'bg-white border-pink'}`}>

// Search input
<Input className="rounded-playful border-2 border-pink focus:border-pink focus:ring-pink" />
```

#### EventDetailPage (`/pages/EventDetailPage.tsx`)
**Changes needed:**
```jsx
// Badge
<Badge className="sticker text-maroon">Kategori</Badge>

// Info sections
<div className="gradient-pink-warm p-3 rounded-playful">
  <Icon className="text-maroon" />
</div>

// Register button
<Button className="btn-playful w-full">Daftar Sekarang</Button>

// Price
<span className="font-latuscha text-maroon">Rp 150.000</span>
```

#### PortfolioPage (`/pages/PortfolioPage.tsx`)
**Changes needed:**
```jsx
// Gallery cards
<Card className="card-playful">
  <img className="group-hover:scale-110 transition-all" />
</Card>

// Category filter
<Button className={`rounded-playful ${active ? 'bg-pink' : 'hover:bg-pink/30'}`}>
```

#### AboutPage (`/pages/AboutPage.tsx`)
**Changes needed:**
```jsx
// Hero
<section className="gradient-khaky-pink py-20">
  <h1 className="font-symphony font-bold text-maroon">

// Values cards
<Card className="border-2 border-pink rounded-playful-lg">
  <div className="gradient-pink-warm rounded-playful">
    <Icon className="text-maroon" />
  </div>
</Card>

// Contact CTA
<section className="gradient-animated py-20">
```

#### PartnershipPage (`/pages/PartnershipPage.tsx`)
**Changes needed:**
```jsx
// Benefits cards
<Card className="card-playful">
  <div className="gradient-pink-warm p-3 rounded-playful">
    <Icon className="text-maroon" />
  </div>
</Card>

// CTA Button
<Button className="btn-playful">Download Proposal</Button>
```

#### LoginPage (`/pages/LoginPage.tsx`)
**Changes needed:**
```jsx
// Card
<Card className="border-2 border-pink rounded-playful-lg shadow-playful-lg">
  
// Logo
<div className="gradient-pink-warm p-3 rounded-playful shadow-playful">
  <Flame className="text-maroon" />
</div>

// Title
<h1 className="font-symphony font-bold text-maroon">Kreasi Hangat</h1>

// Input
<Input className="rounded-playful border-2 border-pink/30 focus:border-pink" />

// Submit button
<Button className="btn-playful w-full">Login</Button>
```

### Priority 2 - User Pages

#### UserProfilePage (`/pages/UserProfilePage.tsx`)
**Changes needed:**
```jsx
// Avatar
<div className="gradient-pink-warm rounded-full">
  <User className="text-maroon" />
</div>

// Cards
<Card className="border-2 border-pink rounded-playful">

// Buttons
<Button className="btn-playful">Update Profil</Button>
```

#### EventRegistrationPage (`/pages/EventRegistrationPage.tsx`)
**Changes needed:**
```jsx
// Steps indicator
<div className={`rounded-playful ${active ? 'bg-pink' : 'bg-pink/30'}`}>

// Form sections
<Card className="border-2 border-pink rounded-playful">
  <div className="gradient-pink-warm p-2 rounded-playful">
    <Icon className="text-maroon" />
  </div>
</Card>

// Payment info
<div className="bg-krem border-2 border-pink rounded-playful">

// Submit button
<Button className="btn-playful w-full">Bayar Sekarang</Button>
```

### Priority 3 - Admin Pages

#### AdminDashboard (`/pages/AdminDashboard.tsx`)
**Changes needed:**
```jsx
// Stats cards
<Card className="border-2 border-pink rounded-playful">
  <div className="gradient-pink-warm p-2 rounded-lg">
    <Icon className="text-maroon" />
  </div>
</Card>

// Quick actions
<Card className="card-playful hover-lift">
```

#### AdminEventsPage, AdminPortfolioPage, dll
**Changes needed:**
```jsx
// Table rows
<tr className="hover:bg-pink/10">

// Action buttons
<Button className="bg-pink hover:bg-pink/90 rounded-playful">

// Status badges
<Badge className="sticker text-maroon">Active</Badge>
```

#### AdminReportsPage (`/pages/AdminReportsPage.tsx`)
**Changes needed:**
```jsx
// Selection cards
<Card className="border-2 ${selected ? 'border-pink bg-pink/10' : 'border-pink/30'}">

// Download buttons
<Button className="btn-playful">
  <Download className="mr-2" />
  Unduh CSV
</Button>

// Summary box
<div className="bg-krem border-2 border-pink rounded-playful">
```

## 🎨 Quick Find & Replace Guide

### Global Replacements
Use find & replace across all page files:

| Find | Replace |
|------|---------|
| `from-primary to-orange-600` | `gradient-pink-warm` |
| `from-orange-50 to-amber-50` | `from-khaky to-krem` |
| `bg-gradient-to-br from-orange-50` | `bg-krem` |
| `text-primary` | `text-pink` (for icons) |
| `bg-primary hover:bg-primary/90` | `btn-playful` (for buttons) |
| `border-primary` | `border-pink` |
| `text-orange-600` | `text-maroon` |
| `bg-orange-50` | `bg-khaky` or `bg-krem` |
| `border-orange-100` | `border-pink/30` |
| `rounded-xl` | `rounded-playful` |
| `rounded-2xl` | `rounded-playful-lg` |

### Specific Patterns

#### Buttons
```jsx
// OLD
<Button className="bg-primary hover:bg-primary/90">

// NEW
<Button className="btn-playful">
```

#### Cards
```jsx
// OLD
<Card className="hover:shadow-lg">

// NEW
<Card className="card-playful">
```

#### Icon Containers
```jsx
// OLD
<div className="bg-gradient-to-br from-primary to-orange-600 p-3 rounded-lg">

// NEW
<div className="gradient-pink-warm p-3 rounded-playful shadow-playful">
```

#### Hero Sections
```jsx
// OLD
<section className="bg-gradient-to-br from-primary to-orange-600 text-white">

// NEW
<section className="gradient-animated text-maroon">
```

#### Badges
```jsx
// OLD
<Badge className="bg-white/90 text-foreground">

// NEW
<Badge className="sticker text-maroon">
```

## 🔄 Gradients Available

```css
.gradient-pink-playful    /* Pink → Khaky → Krem (3 colors) */
.gradient-pink-warm       /* Pink → Pink Muda */
.gradient-khaky-pink      /* Khaky → Pink */
.gradient-krem-pink       /* Krem → Pink Muda */
.gradient-pink-vibrant    /* Pink Dark → Pink */
.gradient-khaky-soft      /* Khaky → Krem */
.gradient-animated        /* Animated shifting gradient */
```

## 📝 Typography Reminder

- **H1**: `font-symphony font-bold text-maroon`
- **H2-H4**: `font-latuscha font-semibold text-maroon`
- **Body/p**: `font-open-sans text-coklat` or `text-maroon`
- **Buttons**: `font-open-sans font-medium`

## 🎯 Implementation Steps

1. ✅ Update `globals.css` - DONE
2. ✅ Update `Header.tsx` - DONE
3. ✅ Update `Footer.tsx` - DONE
4. ✅ Update `AdminSidebar.tsx` - DONE
5. ✅ Update `EventCard.tsx` - DONE
6. ⏳ Update `HomePage.tsx`
7. ⏳ Update `EventsPage.tsx`
8. ⏳ Update `EventDetailPage.tsx`
9. ⏳ Update remaining pages...

## 🎨 Color Reference

```css
--khaky: #FFBE8E;        /* Background dasar */
--pink: #FFB3E1;          /* Elemen penting */
--pink-muda: #FFDEF8;     /* Soft accents */
--krem: #FCF5E6;          /* Secondary bg */
--maroon: #822021;        /* Text & contrast */
--coklat: #B49F9A;        /* Muted text */
--broken-white: #FAF8F1;  /* Clean bg */
```

## 📱 Responsive Considerations

All playful elements are responsive:
- Touch targets: min 44x44px
- Rounded corners scale appropriately
- Animations can be disabled with `prefers-reduced-motion`
- Glass effects work on mobile

---

**Last Updated**: Current session
**Status**: In Progress
**Next**: Update HomePage and EventsPage
