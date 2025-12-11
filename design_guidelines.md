# Educational Platform Design Guidelines

## Design Philosophy
A beautiful, modern educational platform with **glassmorphism** design inspired by Xylem + Byju's, but with a calmer study tone. The UI should feel soft, friendly, floating, and have 3D depth throughout.

## Core Visual Style

### Glassmorphism Treatment
- **Frosted glass panels** with `backdrop-blur-xl`
- **Translucent cards** with `bg-white/10`
- **Border treatment**: `border border-white/20`
- **3D depth** with purple glow shadows: `shadow-purple-500/30`
- Everything should feel like floating UI elements

### Color Palette
- **Primary Violet**: #8B5CF6
- **Secondary Indigo**: #6366F1
- **Accent Teal**: #14B8A6
- **Purple/blue gradients** throughout
- **Soft shadows** and **rounded corners** everywhere

### Typography
- Friendly, round sans-serif fonts
- Soft, approachable hierarchy for young learners

### Icons
- Use Lucide React or Heroicons
- Consistent style throughout

## Page Layouts

### 1. Home Page
**Hero Section:**
- Large heading: "Welcome to Your Learning Space"
- Floating 3D glass boxes as decorative elements
- Prominent CTA button: "Start Learning"

**Content Sections:**
- Latest modules showcase
- Category cards (Theatre, Dance, Music, Storytelling, English, etc.)
- All cards with glassmorphism treatment

### 2. Modules Page
- Grid layout of glass cards
- Each module card displays:
  - Module thumbnail image
  - Title
  - Progress bar
  - "Open Module" glass button
- **Hover effect**: Slight 3D tilt + glow animation

### 3. Video Class Page
**Layout Structure:**
- **Center**: Large glass video player (primary focus)
- **Right panel**: Notes panel
- **Left panel**: Lesson list
- **Bottom sticky bar** (3D glass) with:
  - Previous lesson button
  - Next lesson button
  - "Take Notes" button (opens modal)

### 4. Notes Page
- Editable glass textarea
- Auto-expand functionality
- Save notes button
- Smooth fade-in animations

## Core Components

### GlassNavBar
- 3D floating navbar at top
- Frosted glass effect
- Fixed position

### GlassButton
- 3D appearance with depth
- Glowing effect
- Hover: rise effect (lift up)
- Press animation (3D press down)

### GlassCard
- Tilt-on-hover effect
- Depth shadow for 3D feel
- Translucent background

### GlassModuleCard
- Extends GlassCard
- Includes progress bar
- Thumbnail, title, action button

### GlassVideoPlayer
- UI shell wrapper for video
- Glass controls overlay
- Integrated with lesson navigation

### NotesEditor
- Glass-styled textarea
- Smooth transitions
- Auto-save indicator

## Animation Principles

### Micro-Animations (Framer Motion)
- **Every card**: Gentle float animation (subtle up/down motion)
- **Buttons**: 3D press effect + glow on hover
- **Page transitions**: Fade + slide combinations
- **Video page**: Animated panels sliding in from sides
- Keep all animations smooth and subtle - never jarring

### Interaction States
- Hover effects on all interactive elements
- 3D tilt on cards
- Glow intensity changes
- Smooth color transitions

## Responsive Behavior
- Mobile-first approach
- Glass effects optimized for performance
- Cards stack gracefully on mobile
- Video player adapts to screen size
- Side panels become collapsible on smaller screens

## Images
**Module thumbnails**: Colorful, friendly illustrations representing each learning category
**Hero section**: Abstract floating geometric shapes with glass effect (decorative, not a large hero image)
**No large hero image** - design uses floating 3D glass elements instead

## Content Requirements
- 6 sample modules with varied categories
- 4 demo lessons per module
- Placeholder video URL
- Example notes content
- Progress indicators showing partial completion

## Design Consistency
- All elements maintain glassmorphism aesthetic
- Consistent rounded corners (large radius)
- Unified purple/blue gradient theme
- Cohesive 3D depth treatment across all components
- Soft, welcoming tone suitable for children