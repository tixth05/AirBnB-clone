# Lightbox Specification (Desktop)

## 1. Overview & Objectives
The Lightbox is an immersive, high-contrast, distraction-free modal viewer designed for inspecting individual photos in maximum resolution.

---

## 2. Triggering & Entry Points
- **Hero Photos**: Clicking any of the 5 images on the listing hero mosaic opens the Lightbox directly with that photo selected.
- **Photo Tour Grid**: Clicking any photo card inside the Photo Tour opens the Lightbox focused on that photo.

---

## 3. Visual Design & Layout

### 3.1 Overlay & Scrim
- **Background**: Solid deep black with 95% opacity (`bg-black/95`).
- **Z-Index**: `z-50` (layering above all normal page content and sticky navigation).
- **Selection**: `select-none` to prevent accidental text selection during arrow navigation.

### 3.2 Top Bar Controls
- **Height**: 64px (`h-16`).
- **Left**: `"Close"` button with `X` icon and text label, rounded-full with translucent white hover effect (`hover:bg-white/10`).
- **Center**: Current index counter: `X / N` (e.g. `1 / 10`) in crisp white medium text (`text-sm font-medium`).
- **Right**: Action buttons for Share (`lucide-react/Share`) and Save / Wishlist (`lucide-react/Heart`), styled with translucent hover pills.

### 3.3 Main Viewport & Navigation
- **Image Area**: Centered both horizontally and vertically, constrained to `max-h-[82vh]` and `max-w-[85vw]` with `object-contain`.
- **Previous Button**: Left-positioned circular button (48x48px) with `lucide-react/ChevronLeft`, translucent backdrop blur (`bg-white/10 hover:bg-white/20 backdrop-blur-md`).
- **Next Button**: Right-positioned circular button (48x48px) with `lucide-react/ChevronRight`, translucent backdrop blur (`bg-white/10 hover:bg-white/20 backdrop-blur-md`).

### 3.4 Bottom Caption Bar
- **Height**: 64px (`h-16`).
- **Content**: Room / area caption (e.g. `"Jacuzzi Deck"`, `"Bedroom - 1 double bed"`) in translucent white (`text-white/80 text-sm font-normal`).

---

## 4. Keyboard Navigation & Interaction Matrix
| Key / Input | Action |
|---|---|
| `Escape` | Closes the Lightbox, restores scroll, and returns focus to source element |
| `ArrowLeft` | Navigates to previous photo (wraps around to end if at start) |
| `ArrowRight` | Navigates to next photo (wraps around to start if at end) |
| `Click on Prev Arrow` | Navigates to previous photo |
| `Click on Next Arrow` | Navigates to next photo |
| `Click on Close` | Closes Lightbox |

---

## 5. Accessibility & ARIA Attributes
- **Container**: `role="dialog"` with `aria-modal="true"` and `aria-label="Photo lightbox"`.
- **Buttons**: Every button has a descriptive `aria-label` (`"Close photo viewer"`, `"Previous photo"`, `"Next photo"`, `"Share photo"`, `"Save to wishlist"`).
- **Focus Management**: Focus is locked within the dialog while active; pressing `Tab` cycles between Close, Share, Save, Prev, and Next controls.
