# Visual QA & Audit Report (VISUAL_QA.md)

## 1. Overview
A full-page visual and behavioral audit was conducted against the real reference evidence for the desktop Airbnb Listing recreation.

---

## 2. Complete Section-by-Section Visual Audit Table

| Section / Component | Target Reference Value | Implemented Status | Verification Notes |
| :--- | :--- | :--- | :--- |
| **1. Header Brand Logo** | Coral pink Airbnb icon & wordmark | ✅ **Verified** | Positioned left, #FF385C, 21px font weight, tracking-tight |
| **2. Search Navigation Pill** | Anywhere | Anytime | Add guests | ✅ **Verified** | Exact copy, pink search circle, 3 segments with vertical dividers |
| **3. Right Header Nav** | Become a host, Globe, User Menu | ✅ **Verified** | Verified hover pills, globe button, and rounded user menu |
| **4. Listing Title** | Romantic Jacuzzi 1BHK Candolim | Mirashya UG10 | ✅ **Verified** | text-[26px], font-semibold, dark #222222 |
| **5. Top Action Controls** | Share & Save | ✅ **Verified** | Aligned right, underline styling, interactive wishlist heart toggle |
| **6. Hero Gallery** | 5-photo asymmetric mosaic + Show all photos | ✅ **Verified** | Left 50% hero, 2×2 right grid, rounded-2xl, hover brightness transition |
| **7. Initial Capacity Summary** | Entire serviced apartment in Candolim, India · 3 guests · 1 bedroom · 1 bed · 1 bathroom | ✅ **Verified** | Exact property type and verified capacity numbers |
| **8. Guest Favourite Card** | Laurel wreath emblem, 4.95, 5 stars, 19 Reviews | ✅ **Verified** | Dedicated bordered card below capacity with verified copy |
| **9. Promotional Banner** | Green tag, Get 10% off your next stay., Claim | ✅ **Verified** | Placed above sticky reservation card with #F4FAF5 background |
| **10. Host Summary** | Green Mirashya Homes logo + red checkmark, 2 years hosting | ✅ **Verified** | Green circular logo with overlapping red verification badge |
| **11. Verified Highlights** | Outdoor entertainment, Designed for staying cool, Self check-in | ✅ **Verified** | 3 verified highlights with distinct icons and descriptions |
| **12. Translation Banner** | Some info has been automatically translated. Show original | ✅ **Verified** | Interactive underline toggle for translated/original |
| **13. Property Description** | Amor De Goa copy with emojis & Show more > | ✅ **Verified** | Truncated state with smooth expander toggle |
| **14. Where You'll Sleep** | Bedroom: 1 double bed · Living room: 1 sofa | ✅ **Verified** | 2 rounded cards with double bed & sofa glyphs |
| **15. Amenities Grid** | 8 available + 2 struck-through alarms + Show all 50 amenities | ✅ **Verified** | Struck-through styling for unavailable carbon monoxide & smoke alarms |
| **16. Deterministic Calendar** | 5 nights in Candolim, 18 Oct - 23 Oct 2026, Laurel 4.95 moment | ✅ **Verified** | October & November 2026 2-month view, start/end circles, Clear dates |
| **17. Sticky Sub-Navigation** | Photos | Amenities | Reviews | Location + Pricing & CTA | ✅ **Verified** | Native IntersectionObserver scroll-spy with active bottom underline |
| **18. Sticky Reservation Card** | ₹28,499 for 5 nights, ★4.95 · 19 reviews, 10/18-10/23, 2 guests | ✅ **Verified** | Sticky sidebar, gradient reserve button, Free cancellation before 17 October |
| **19. Reviews Breakdown & Grid** | Category bars: 5.0, topic pills, Amit, Aheesh, Samiksha, Vedant, Vaibhav S, Mohd | ✅ **Verified** | 6 Category bars, horizontal topic pill row, 2-column verified reviewer grid |
| **20. Where You'll Be (Map)** | Candolim map with pale blue water, green land, privacy circle, marker | ✅ **Verified** | Styled map graphic with search pill, +/- zoom, and neighborhood text |
| **21. Meet Your Host** | Mirashya Homes, 1,463 reviews, 4.68★, 2 years hosting, 8 co-hosts | ✅ **Verified** | 2-column host profile card, bio bullets, 100% response rate |
| **22. Things to Know** | Cancellation policy, House rules, Safety & property | ✅ **Verified** | 3-column layout with icons and Learn more > links |
| **23. More Stays Nearby** | Interactive carousel with 1 / 2, 2 / 2, prev/next buttons | ✅ **Verified** | Stateful pagination for 5 confirmed nearby Candolim & Calangute stays |
| **24. Overlays & Modals** | Full-Screen Photo Tour & Single-Photo Lightbox | ✅ **Verified** | Full viewport overlays, keyboard ArrowLeft / ArrowRight / Escape navigation |

---

## 3. Discrepancies Resolved During QA

1. **Header Copy Discrepancy**: Replaced placeholder "Any week" / "Airbnb your home" with verified reference values "Anytime" and "Become a host".
2. **Pricing & Ratings Precision**: Replaced calculated per-night fee estimations with exact observed lump-sum pricing: ₹28,499 for 5 nights and ★ 4.95 · 19 reviews.
3. **Property Capacity**: Corrected capacity from generic 4 guests / 2 beds to exact 3 guests · 1 bedroom · 1 bed · 1 bathroom.
4. **Guest Favourite Card**: Created dedicated standalone badge card directly below the capacity header with laurel wreath, 4.95, and 19 Reviews.
5. **Highlights Alignment**: Removed incorrect highlights (Dedicated workspace, Free cancellation) and implemented exact verified trio: Outdoor entertainment, Designed for staying cool, and Self check-in.
6. **Unavailable Amenities**: Explicitly styled Carbon monoxide alarm and Smoke alarm with line-through and muted gray text.
7. **Deterministic Calendar**: Hardcoded initial deterministic October/November 2026 range (18 Oct → 23 Oct) with active selected range band.
8. **Scroll-Spy Robustness**: Refactored StickySubNav to use IntersectionObserver with smooth section jumping.
9. **Carousel Stateful Paging**: Implemented true page indexing (1 / 2 and 2 / 2) with enabled/disabled button states and 5 confirmed property cards.
10. **Keyboard Navigation & A11y**: Ensured Lightbox and Photo Tour modals trap focus and respond cleanly to ArrowLeft, ArrowRight, and Escape.
