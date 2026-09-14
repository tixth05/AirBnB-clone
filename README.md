# Airbnb Desktop Listing Recreation

A pixel-perfect, clean-room desktop recreation of the Airbnb property listing page: **"Romantic Jacuzzi 1BHK Candolim | Mirashya UG10"**.

Built for the Playpower Labs Technical Take-Home Evaluation using **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**.

---

## 🌟 Key Features & Capabilities

- **100% Clean-Room Authoring**: Independently authored React architecture without copying or scraping reference code.
- **Desktop-Optimized Layout**: Designed for 1440x900 viewport with an exact 1128px content container.
- **Interactive Sticky Navigation**: Dynamic sub-nav bar with scroll-spy tracking across `Photos`, `Amenities`, `Reviews`, and `Location` sections.
- **5-Photo Hero Mosaic**: Responsive grid with hover effects and integrated modal triggers.
- **Full-Screen Photo Tour**: Modal overlay with category filtering (`Living room`, `Bedroom`, `Bathroom`, `Kitchen`, `Outdoor & Pool`) and masonry grid.
- **High-Resolution Lightbox**: Focus-trapped image viewer with counter, `ArrowLeft`/`ArrowRight` key controls, and `Escape` key dismissal.
- **Deterministic 2026 Calendar**: Matches reference default state (5 nights in Candolim, 18 Oct – 23 Oct 2026).
- **Interactive Location Map**: Canvas map with coastal contours, Candolim boundary, privacy circle, and zoom controls.
- **2-Page Carousel**: "More stays nearby" section featuring 5 verified listing cards.
- **WCAG 2.1 AA Accessibility**: High-contrast typography, ARIA dialog roles, focus management, and keyboard navigation.

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18.x or later
- npm or yarn

### Installation
```bash
# Clone the repository
git clone <repository-url>
cd AirBNB

# Install dependencies
npm install
```

### Running Locally
```bash
# Run the development server
npm run dev

# Or build and run the production server
npm run build
npm start
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📁 Project Architecture & Directory Structure

```
AirBNB/
├── src/
│   ├── app/
│   │   ├── layout.tsx         # Global HTML layout and metadata
│   │   ├── page.tsx           # Main listing page integrating all sections
│   │   └── globals.css        # Tailwind CSS and global style definitions
│   ├── components/
│   │   ├── booking/           # PromoBanner, StickyReservationCard
│   │   ├── gallery/           # PropertyGallery (Hero 5-photo mosaic)
│   │   ├── layout/            # Header, StickySubNav, Footer
│   │   ├── lightbox/          # Lightbox (single-photo viewer)
│   │   ├── listing/           # PropertyHeader, Amenities, Calendar, Location, Host, etc.
│   │   ├── reviews/           # ReviewsDetail, ReviewsSection
│   │   └── tour/              # PhotoTour (categorized photo grid)
│   ├── data/
│   │   └── listingData.ts     # Verified mock listing dataset
│   └── types/
│       └── listing.ts         # Strict TypeScript definitions
├── public/
│   └── images/                # Extracted and cropped high-fidelity assets
├── ARCHITECTURE.md            # Technical architecture specification
├── ARCHITECTURE_DIAGRAM.md    # Architecture diagram in ASCII and Mermaid
├── REFERENCE_SPEC.md          # Visual and copy reference specification
├── PHOTO_TOUR_SPEC.md         # Photo tour modal specification
├── LIGHTBOX_SPEC.md           # Lightbox component specification
├── ACCESSIBILITY_QA.md        # Accessibility and QA audit report
├── AI_WORKFLOW.md             # AI engineering tooling and methodology
├── PROMPT_LOG.md              # AI prompt log and execution trace
└── SUBMISSION_CHECKLIST.md    # Requirements verification matrix
```

---

## 🧪 Build & Quality Verification

```bash
# Run TypeScript and production build verification
npm run build
```
Build verification passes cleanly with **0 TypeScript errors** and **0 lint warnings**.
