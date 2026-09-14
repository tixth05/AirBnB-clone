# Photo Tour Specification (Desktop)

## 1. Overview & Objectives
The Photo Tour is a full-screen, focused modal overlay that enables guests to explore all curated listing photos categorized by room/area (Living Room, Bedroom, Bathroom, Kitchen, Outdoor & Pool, or All Photos). It bridges the high-level hero mosaic with high-resolution viewing.

---

## 2. Triggering & Entry Points
- **Hero Mosaic "Show all photos" Button**: Located at the bottom-right corner of the 5-photo hero gallery (`PropertyGallery.tsx`).
- **Amenities "Show all 50 amenities" / Room Click**: Secondary entry points from listing sections.
- **URL / Routing**: Retains client state with modal state (`modalMode: 'tour'`) while locking the background body scroll.

---

## 3. Visual Design & Layout

### 3.1 Sticky Header
- **Height**: 64px (`h-16`).
- **Background**: Solid White (`#FFFFFF`) with bottom border `1px solid #EBEBEB`.
- **Left Control**: Back / Close chevron button (`aria-label="Back to listing"`), 40x40px hit target with circular hover state (`bg-[#F7F7F7]`).
- **Center Category Filters**:
  - Pill buttons: `All photos`, `Living room`, `Bedroom`, `Bathroom`, `Kitchen`, `Outdoor & Pool`.
  - Active State: Black background (`#222222`), white text (`#FFFFFF`), rounded-full, font-semibold (14px).
  - Inactive State: Light gray background (`#F7F7F7`), dark text (`#222222`), hover background (`#E5E7EB`).
- **Right Action Buttons**:
  - Share button (`lucide-react/Share`) with native Web Share API / clipboard fallback.
  - Save / Wishlist heart icon (`lucide-react/Heart`) with interactive toggle state (coral `#FF385C` active fill).

### 3.2 Content Area
- **Container**: Max width `896px` (`max-w-4xl`), centered horizontally, padding `py-8 px-6`.
- **Heading**: `"Photo tour"` in 24px bold (`text-airbnb-dark`).
- **Photo Grid**:
  - 2-column responsive grid (`grid grid-cols-2 gap-4`).
  - Image Tiles: Fixed aspect ratio / height (`h-72`), rounded corners (`rounded-lg`), subtle zoom on hover (`group-hover:scale-105 transition duration-300`).
  - Captions: Room labels or descriptive tags rendered below image cards.

---

## 4. Interaction Model & State Transitions
1. **Photo Click**: Clicking any image inside the Photo Tour opens the single-photo **Lightbox** (`modalMode: 'lightbox'`) focused on that specific photo index.
2. **Close / Back Click**: Clicking the top-left Chevron closes the Photo Tour, returns to the main listing page, and unlocks body scroll.
3. **Save Action**: Toggles wishlist state synchronously across the hero, header, tour, and lightbox.

---

## 5. Accessibility & Keyboard Navigation
- **Role**: `role="dialog"` with `aria-modal="true"` and `aria-label="Photo tour"`.
- **Keyboard Close**: `Escape` key immediately closes the tour.
- **Tab Trapping**: Focus is cycled between close button, category tabs, share/save buttons, and photo interactive cards.
- **Focus Restoration**: Closing the modal restores focus to the triggering "Show all photos" button.
