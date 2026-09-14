# Implementation Architecture (ARCHITECTURE.md)
*Refined with Evidence-Based State Models & Component Hierarchy*

---

## 1. Architectural Blueprint & Core Tenets

- **Strict Evidence Fidelity**: Implements all 19 verified UI components and layout sections with exact copy, pricing (₹28,499 for 5 nights), rating (★4.95 · 19 reviews), and deterministic October 2026 calendar state.
- **Clean-Room TypeScript + Next.js (App Router)**: Fully independent authoring using standard React hooks, server/client boundary separation, and Tailwind CSS.
- **Scroll-Spy & Sticky Orchestration**: Dynamic sticky sub-navigation that activates on scroll with smooth section jumping and real-time active tab indicators.
- **Accessibility & Focus Management**: Native keyboard traps, ARIA dialog overlays for Photo Tour and Lightbox, focus preservation and restoration on modal dismiss.

---

## 2. Component Hierarchy & Tree

```mermaid
graph TD
    RootLayout[RootLayout (globals.css, font definitions)] --> AppShell[AppShell / Page Container]
    
    AppShell --> Header[Header / Navbar]
    Header --> Logo[Airbnb Brand Logo]
    Header --> SearchPill[Anywhere | Anytime | Add guests]
    Header --> UserNav[Become a host, Globe, User Menu]

    AppShell --> StickySubNav[StickySubNav (Scroll-spy: Photos, Amenities, Reviews, Location + Right Pricing/Reserve CTA)]

    AppShell --> MainContainer[Main Container (max-w-[1128px] mx-auto px-6)]
    
    MainContainer --> PropertyHeader[PropertyHeader (Marketing Title, Share, Save)]
    MainContainer --> HeroSection[HeroGallery (5-Photo Mosaic + Show all 15 photos button)]
    
    MainContainer --> TwoColumnLayout[Two-Column Content Grid]
    
    TwoColumnLayout --> LeftColumn[Left Column (Content Sections ~62%)]
    LeftColumn --> PropertySubHeader[Property Type & Capacity: 3 guests · 1 bedroom · 1 bed · 1 bath]
    LeftColumn --> GuestFavouriteBadge[GuestFavouriteCard (Laurel Wreath, 4.95, Stars, 19 Reviews)]
    LeftColumn --> HostSummaryBlock[HostSummary (Mirashya Homes Logo + Red verification badge, 2 years hosting)]
    LeftColumn --> HighlightsBlock[HighlightsList (Outdoor entertainment, Designed for staying cool, Self check-in)]
    LeftColumn --> TranslationNotice[TranslationBanner (Auto-translated notice + Show original)]
    LeftColumn --> DescriptionBlock[PropertyDescription (Amor De Goa Copy + Show More Expander)]
    LeftColumn --> SleepingSection[SleepingArrangements (Bedroom: 1 double bed, Living room: 1 sofa)]
    LeftColumn --> AmenitiesSection[AmenitiesList (8 Available + 2 Struck-through + Show all 50 amenities)]
    LeftColumn --> CalendarSection[CalendarView (5 nights in Candolim, Oct 18-23 2026, 2-Month Grid, Clear Dates)]
    LeftColumn --> ReviewsSection[ReviewsDetail (Category Bars: 5.0, Tags row, 2-Column Review Grid with Amit, Aheesh, etc.)]
    LeftColumn --> LocationSection[LocationView (Where you'll be, Candolim Map visual + Neighborhood guide)]
    LeftColumn --> HostSection[MeetYourHost (Mirashya Homes Bio, 1463 reviews, Co-hosts, Message Host CTA)]
    LeftColumn --> ThingsToKnowSection[ThingsToKnow (3 Columns: Cancellation Policy, House Rules, Safety & Property)]
    LeftColumn --> MoreStaysCarousel[MoreStaysNearby (Interactive 2-page carousel of nearby Candolim/Calangute stays)]

    TwoColumnLayout --> RightColumn[Right Column (Sticky Sidebar ~38%)]
    RightColumn --> PromoBanner[PromoBanner (Green discount tag, 10% off next stay, Claim CTA)]
    RightColumn --> StickyReservationCard[StickyReservationCard (₹28,499 for 5 nights, Date range 10/18 - 10/23, 2 guests, Reserve CTA)]

    AppShell --> GlobalFooter[Global Airbnb Footer]

    AppShell --> PhotoTourModal[PhotoTour (Full-Screen Overlay Dialog with Categorized Rooms)]
    AppShell --> LightboxModal[Lightbox (Single-Photo Viewer with Keyboard Arrow Navigation & Esc Close)]
```

---

## 3. Comprehensive State & Interaction Models

### 3.1. Scroll-Spy & Sticky Sub-Navigation State (`useScrollSpy`)
- `activeSection`: `'photos' | 'amenities' | 'reviews' | 'location'`
- `isStickyNavVisible`: `boolean` (activates when scroll position > hero section offset)
- `handleSectionClick(sectionId: string)`: Smoothly scrolls the window to `#photos`, `#amenities`, `#reviews`, or `#location` with sticky offset compensation.

### 3.2. Overlay & Gallery State
- `modalMode`: `'none' | 'tour' | 'lightbox'`
- `activePhotoIndex`: `number` (0 to 14)
- `activeTourCategory`: `'all' | 'living' | 'bedroom' | 'bathroom' | 'kitchen' | 'outdoor'`
- `isSaved`: `boolean` (persists wishlist heart toggle)

### 3.3. Deterministic Calendar & Reservation State
- `selectedStartDate`: `Date` (October 18, 2026)
- `selectedEndDate`: `Date` (October 23, 2026)
- `nightsCount`: `5`
- `totalPrice`: `28499`
- `guestCount`: `2`

### 3.4. Nearby Stays Carousel State
- `currentPage`: `number` (1 or 2)
- `totalPages`: `2`
- `handleNextPage()`, `handlePrevPage()`

---

## 4. Keyboard Navigation & A11y Contract

| Key Trigger | Context | Action |
| :--- | :--- | :--- |
| `Escape` | Lightbox Open | Closes Lightbox, returns focus to previous trigger element |
| `Escape` | Photo Tour Open | Closes Photo Tour, returns focus to "Show all photos" button |
| `ArrowLeft` | Lightbox Open | Navigates to previous photo (circular wrapping) |
| `ArrowRight` | Lightbox Open | Navigates to next photo (circular wrapping) |
| `Tab` / `Shift+Tab` | Modals Open | Trapped strictly within active modal dialog |

---

## 5. Visual Fidelity Tokens

- **Palette**:
  - `airbnb-brand`: `#FF385C` (Coral/Pink)
  - `airbnb-brand-gradient`: `linear-gradient(to right, #E61E4F, #E31C5F, #D70466)`
  - `airbnb-dark`: `#222222`
  - `airbnb-gray`: `#717171`
  - `airbnb-border`: `#DDDDDD`
  - `airbnb-border-light`: `#EBEBEB`
  - `airbnb-light`: `#F7F7F7`
  - `promo-green`: `#008A05` / `#EBF7EE`
- **Container**: Max width `1128px` centered, `px-6` horizontal padding.
