# Airbnb Clone Reference Specification (REFERENCE_SPEC.md)
*Authoritative Specification Reconciled from Real Reference Evidence*

---

## 1. Evidence Reconciliation & Status Classification

Every specification element is classified into four strict evidentiary categories:
- **[A] CONFIRMED BY RECORDING / SCREENSHOT**: Directly observed and confirmed from the provided visual captures of the reference site.
- **[B] CONFIRMED BY LIVE REFERENCE**: Validated against live server parameters and network structure.
- **[C] REQUIRED BY ASSIGNMENT BUT NOT VISUALLY CAPTURED**: Explicitly mandated by the assignment specification PDF (e.g. full-screen Photo Tour and keyboard-navigated Lightbox overlay views, production architecture diagram).
- **[D] NOT YET CONFIRMED**: Secondary optional variations or browser-specific rendering nuances.

---

## 2. Confirmed Visual & Behavioral Specifications

### 2.1. Header & Navigation [A]
- **Search Pill**: Divided into 3 segments: `Anywhere | Anytime | Add guests`. Pink circular search button with magnifying glass.
- **Right Navigation**: Text link `Become a host`, Globe icon button, and User menu button (hamburger + avatar).
- *(Note: Do NOT use "Any week" or "Airbnb your home")*.

### 2.2. Sticky Sub-Navigation Bar [A]
- Appears when user scrolls past hero section, fixed/sticky at the top with subtle border-bottom and white background.
- **Left Side**: Scroll-spy section links with active state indicator and animated bottom underline:
  - `Photos` | `Amenities` | `Reviews` | `Location`
- **Right Side**: Compact booking summary & trigger:
  - Price: `₹28,499 for 5 nights`
  - Rating: `★ 4.95 · 19 reviews`
  - CTA Button: Compact pink-red `Reserve` button.

### 2.3. Property Title, Capacity & Actions [A]
- **Marketing Title**: `Romantic Jacuzzi 1BHK Candolim | Mirashya UG10`
- **Property Name**: `Amor De Goa` (distinguished from the listing title).
- **Top Right Actions**: `Share` (with upload icon) and `Save` (with heart icon).
- **Capacity Metadata**: `3 guests · 1 bedroom · 1 bed · 1 bathroom` (located right under property type "Entire serviced apartment in Candolim, India").

### 2.4. Hero Gallery (5-Photo Mosaic) [A, C]
- 5-photo grid: 1 large photo on the left (50% width), 4 smaller photos on the right (2x2 grid).
- Rounded outer corners (`rounded-xl`), subtle hover brightness reduction.
- Bottom-right corner: `Show all 15 photos` button with grid icon.
- Clicking any photo or the button opens the Photo Tour / Lightbox.

### 2.5. Guest Favourite Badge Card [A]
- Dedicated bordered card directly below title/capacity area.
- Layout:
  - Laurel wreath emblem on left.
  - Heading: `Guest favourite`
  - Subtext: `One of the most loved homes on Airbnb, according to guests`
  - Center-right: Large bold rating `4.95`, 5 filled stars row.
  - Vertical divider.
  - Right: Large bold count `19`, subtext `Reviews`.

### 2.6. Promotional Discount Banner [A]
- Positioned in the right column immediately above the Sticky Reservation Card.
- Contents:
  - Green discount tag icon.
  - Text: `Get 10% off your next stay.`
  - Link: Underlined `Terms apply`.
  - Right-aligned: Pill button `Claim`.

### 2.7. Host Block [A]
- Circular avatar: Green circular Mirashya Homes logo with a small red checkmark verification badge overlapping the bottom-right of the avatar.
- Primary Title: `Hosted by Mirashya Homes`
- Subtitle: `2 years hosting`

### 2.8. Highlights [A]
Three verified highlights with dedicated icons:
1. **Outdoor entertainment**: "The pool and alfresco dining are great for summer trips."
2. **Designed for staying cool**: "Beat the heat with the A/C and ceiling fan."
3. **Self check-in**: "You can check in with the building staff."

### 2.9. Translation Notice & Property Description [A]
- **Translation Banner**: Light-gray text: `Some info has been automatically translated. Show original` (`Show original` is underlined).
- **Description Content**:
  > "🌴 Plan Your Relaxing Holiday at Amor De Goa by Mirashya Homes! ✨ Stay in this cozy 1BHK in the heart of Candolim, featuring a private jacuzzi 🛁 for the perfect unwind."
  - Followed by features: high-speed WiFi, Smart TV, pet-friendly comfort, stylish interiors, Candolim Beach, cafés, restaurants, nightlife.
  - Truncated with a functional `Show more >` expander toggle.

### 2.10. Where You'll Sleep [A]
- Heading: `Where you'll sleep`
- Two bordered cards:
  - **Bedroom**: 1 double bed (bed icon).
  - **Living room**: 1 sofa (sofa icon).

### 2.11. Amenities [A]
- Visible available amenities with icons:
  - Kitchen
  - Wifi
  - Dedicated workspace
  - Free parking on premises
  - Pool
  - Hot tub
  - Pets allowed
  - Exterior security cameras on property
- Explicitly unavailable / struck-through amenities:
  - ~~Carbon monoxide alarm~~
  - ~~Smoke alarm~~
- CTA Button: `Show all 50 amenities`

### 2.12. Interactive Calendar [A]
- Header: `5 nights in Candolim`
- Subheader: `18 Oct 2026 - 23 Oct 2026`
- Displays 2 months side-by-side: **October 2026** and **November 2026**.
- Initial deterministic selected range: **18 Oct → 23 Oct 2026** (filled start/end circular markers, continuous highlighted span band).
- Action: `Clear dates` button below calendar.
- Decorative rating emblem below calendar: Laurel graphics with bold `4.95`.

### 2.13. Sticky Reservation Card (Right Column) [A]
- Pricing Header: `₹28,499 for 5 nights`
- Input Grid:
  - `CHECK-IN`: `10/18/2026`
  - `CHECKOUT`: `10/23/2026`
  - `GUESTS`: `2 guests`
- Primary CTA Button: Full-width pink-red gradient `Reserve` button.
- Subtext: `You won't be charged yet`
- Cancellation notice: `Free cancellation before 17 October. Cancel before check-in on 18 October for a partial refund.`
- Footer link: `Report this listing`.

### 2.14. Reviews Section [A]
- Header: `Guest favourite`
- Subtitle: `This home is a guest favourite based on ratings, reviews and reliability` · `How reviews work` link.
- Overall Rating & 1–5 Star Rating Distribution Bars.
- Category breakdown scores with icons:
  - Cleanliness: **5.0**
  - Accuracy: **5.0**
  - Check-in: **5.0**
  - Communication: **5.0**
  - Location: **4.8**
  - Value: **4.8**
- Horizontally scrollable topic-tag pill row:
  - `Comfort 6` | `Accuracy 5` | `Hot tub 5` | `Condition 4` | `Hospitality 8` | `Cleanliness 4` | `Amenities 2`
- 2-Column Review Grid with reviewer profiles:
  - **Amit** (5 stars, detailed feedback)
  - **Aheesh** (5 stars)
  - **Samiksha** (5 stars)
  - **Vedant** (5 stars)
  - **Vaibhav S** (5 stars)
  - **Mohd** (5 stars)
  - Each review contains: avatar, name, tenure on Airbnb, star row, date, review text, `Show more` where applicable.
- Button: `Show all 19 reviews`.

### 2.15. Location Section [A]
- Heading: `Where you'll be`
- Subheading: `Candolim, Goa, India.`
- Map visual: Stylized map with soft blue water, green terrain, privacy radius circle, black house marker, zoom (+/-) controls, and search control.
- Neighborhood description paragraph with `Show more >` expander.

### 2.16. Meet Your Host Section [A]
- Heading: `Meet your Host`
- Host Profile Card:
  - Mirashya Homes logo badge + Superhost / Verified emblem.
  - Stats: **1,463 Reviews**, **4.68★ Rating**, **2 Years hosting**.
- Bio & Details:
  - `Born in the 80s`
  - `Where I went to school: NICMAR GOA.`
- Co-hosts list: Sharath, Aman Dev Pahwa, Maria Karen Priyanka, Simran, Pallavi, Sanyukta, Shruti, Amisha.
- Responsiveness: `Response rate: 100%`, `Responds within an hour`.
- CTA Button: `Message host`.
- Safety disclaimer: *"To help protect your payment, always use Airbnb to send money and communicate with hosts."*

### 2.17. Things to Know Section [A]
Three distinct columns with icons and "Learn more":
1. **Cancellation policy**:
   - "Free cancellation before 17 October. Cancel before check-in on 18 October for a partial refund."
   - "Review this host's full policy for details."
2. **House rules**:
   - "Check-in after 2:00 pm"
   - "Checkout before 11:00 am"
   - "3 guests maximum."
3. **Safety & property**:
   - "Carbon monoxide alarm not reported"
   - "Smoke alarm not reported"
   - "Exterior security cameras on property."

### 2.18. More Stays Nearby (Carousel) [A]
- Heading: `More stays nearby` with index counter `1 / 2` and previous/next circular arrow buttons.
- Stateful multi-card carousel cards:
  1. `Beautiful Studio with a view to die for` — ₹23,600 · ★4.91
  2. `NAQAB - 1bhk with private pool` — ₹42,218 · ★4.95
  3. `Greentique Luxury Flat with plunge pool, Calangute` — ₹44,506 · ★4.94
  4. `The Tropical Studio | 5 mins to Beach` — ₹22,824 · ★4.96
  5. `Luxury Casa Bella 1BHK with plunge pool, Calangute` — ₹39,942 · ★4.95

---

## 3. Assignment-Required Behavior Not Visually Captured in Recording [C]

### 3.1. Photo Tour View (Full-Screen Overlay)
- Triggered by clicking "Show all photos" or any hero image.
- Full viewport overlay with back button, category quick-jump tabs, and high-resolution photo feed.
- Clicking any photo in the tour opens the Lightbox focused on that photo.

### 3.2. Lightbox View (Single-Photo Viewer)
- Triggered by clicking any photo in the gallery or tour.
- Single-photo display with photo counter (`X / N`), close button, and circular prev/next arrow buttons.
- Keyboard navigation: `ArrowLeft`, `ArrowRight`, and `Escape` to exit.
- Focus trap and focus restoration to original trigger element.

---

## 4. Accessibility & Semantics [A, C]
- Semantic HTML5 structure (`<header>`, `<nav>`, `<main>`, `<section>`, `<aside>`, `<footer>`, `<dialog>`).
- Full keyboard Tab loop within modal overlays and clear visible focus rings.
- ARIA attributes: `role="dialog"`, `aria-modal="true"`, `aria-label`, `aria-expanded`.
