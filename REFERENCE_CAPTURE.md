# Reference Capture & Visual Analysis (Desktop 1440×900)

## 1. Executive Summary & Reconnaissance Scope
- **Target Reference**: `https://airbnb-clone-umber-two.vercel.app/`
- **Inspection Viewport**: Desktop Fixed `1440px × 900px`
- **Methodology**: Non-invasive rendered-UI visual capture and recording analysis; 100% clean-room observation without source code scraping or anti-bot circumvention.
- **Evidence Baseline**: High-definition reference video recording and captured viewport frames across all 8 scroll states and modal overlays.

---

## 2. Layout Geometry & Viewport Dimensions

| Container / Section | Observed Width | Padding / Margins | Alignment & Structure |
|---|---|---|---|
| **Global Page Viewport** | 1440px | Gutters ~156px on each side | Centered content |
| **Main Content Container** | 1128px | `max-w-[1128px] mx-auto px-6` | Centered |
| **Global Header** | 1440px full-width | `px-10 h-20` (80px height) | Fixed/Sticky top with bottom border `1px solid #EBEBEB` |
| **Hero Photo Gallery** | 1128px | Height ~400px - 440px | 5-photo grid: 1 large left (50%), 4 small right (2x2 grid, 50%) |
| **Two-Column Split** | 1128px total | Left: ~650px (~58%), Right: ~380px (~34%), Gap: ~80px | Grid/flex layout; terminates before Reviews section |
| **Reservation Card** | ~380px | `p-6`, sticky offset `top-28` | Border `1px solid #DDDDDD`, `rounded-2xl`, shadow `0 6px 16px rgba(0,0,0,0.12)` |
| **Full-Width Lower Section** | 1128px | Full container width | Reviews, Location, Host, Things to Know, More Stays |

---

## 3. Computed Visual Properties & Typography

### 3.1 Color Palette
- **Primary Text**: `#222222` (Airbnb Dark Charcoal)
- **Secondary Text / Subtitles**: `#717171` (Airbnb Slate Gray)
- **Borders & Dividers**: `#EBEBEB` (Light dividers), `#DDDDDD` (Card borders)
- **Card Backgrounds / Hover**: `#F7F7F7` (Light gray pill buttons / tags)
- **Brand Accent / CTA**: `#E00B41` to `#BD1E59` (Berry/crimson gradient on Reserve buttons)
- **Rating Star / Badges**: `#222222` (Solid black stars in Guest Favourite & Reviews)
- **Map Ocean / Land**: Water `#BCD8EC`, Land `#E8EFE5`, Grid lines `#DCE6DA`

### 3.2 Typography Hierarchy
- **Property Title (`h1`)**: 26px font-weight: 600, line-height: 1.25, color `#222222`.
- **Section Headings (`h2`)**: 22px font-weight: 600, line-height: 1.3, color `#222222`.
- **Subsection Titles (`h3`)**: 16px font-weight: 600, line-height: 1.4.
- **Body & Subtitles**: 15px - 16px font-weight: 400, line-height: 1.5, color `#222222`.
- **Metadata / Secondary Details**: 14px font-weight: 400, color `#717171`.
- **Review Rating Number**: Giant 4.95 rendered in ~72px bold with 3D laurel wreath branches.

---

## 4. Section-by-Section Visual & Content Observations

### 4.1 Sticky Sub-Navigation
- **Appears**: As soon as the hero gallery scrolls out of view (~scrollY >= 450px).
- **Height**: 64px, background solid white, border bottom `1px solid #EBEBEB`.
- **Left Links**: `Photos`, `Amenities`, `Reviews`, `Location`.
  - Active tab indicator: 2px solid black underline (`border-b-2 border-black`).
- **Right Pricing & CTA**:
  - `₹28,499 for 5 nights` (bold price).
  - Rating: `★ 4.95 · 19 reviews`.
  - CTA: Crimson pill button `"Reserve"`.

### 4.2 Hero Photo Gallery
- 5-photo mosaic:
  - Left: 1 large photo (living room with jacuzzi background).
  - Right: 4 equal grid photos (living room seating, dining, bedroom, building exterior).
- Radius: `rounded-2xl` on the outer bounds of the 5-photo grid.
- Hover: Individual photos dim to ~90% brightness on cursor hover.
- "Show all photos" button:
  - Position: Bottom-right corner of the grid (`bottom-5 right-5`).
  - Style: White background, 1px solid black border, rounded-lg, 9-dot grid icon + "Show all photos".

### 4.3 Guest Favourite Badge & Property Subheader
- Subheader: `"Entire serviced apartment in Candolim, India"` (22px font-semibold).
- Capacity: `"3 guests · 1 bedroom · 1 bed · 1 bathroom"` (16px).
- Promo banner (Right column above reservation card):
  - Green discount tag icon.
  - Text: `"Get 10% off your next stay."` with `"Terms apply"` underlined.
  - Button: `"Claim"` (pill button, light gray `#F7F7F7` bg).
- Guest Favourite Card:
  - Border: 1px solid `#DDDDDD`, `rounded-2xl`, `p-6`.
  - Left column: Laurel wreath branches flanking `"Guest"` (top) and `"favourite"` (bottom).
  - Middle column: `"One of the most loved homes on Airbnb, according to guests"`.
  - Vertical divider.
  - Rating: `"4.95"` with 5 black stars.
  - Vertical divider.
  - Review count: `"19"` (bold) / `"Reviews"` (underlined).

### 4.4 Reservation Card
- Header:
  - `"₹28,499"` (bold, underlined) `"for 5 nights"`.
  - *Note*: In the reference reservation card itself, there is NO star rating badge on the right of the price; it cleanly shows the price and duration.
- Check-in / Checkout box:
  - Border: 1px solid `#B0B0B0`, `rounded-xl`.
  - Top row split: `CHECK-IN 10/18/2026` | `CHECKOUT 10/23/2026`.
  - Bottom row: `GUESTS 2 guests` with chevron-down.
- Free cancellation banner:
  - Light gray background pill box (`bg-[#F7F7F7] p-3 rounded-lg text-center`).
  - Text: `"Free cancellation before 17 October"` with **17 October** in bold.
  - *Position*: Placed directly *above* the Reserve button.
- Reserve CTA:
  - Full width button with deep crimson/berry gradient (`#E00B41` to `#BD1E59`).
  - Text: `"Reserve"` in white font-semibold 16px.
- Supporting Copy:
  - Centered gray text: `"You won't be charged yet"`.
- Bottom Flag:
  - Centered: Flag icon + `"Report this listing"` (underlined text).

### 4.5 Where You'll Sleep
- Heading: `"Where you'll sleep"` (22px font-semibold).
- Two photo cards side by side:
  - Left: Bedroom photo with `rounded-xl` image, title `"Bedroom"` (bold 16px), subtitle `"1 double bed"` (gray 14px).
  - Right: Living room photo with `rounded-xl` image, title `"Living room"` (bold 16px), subtitle `"1 sofa"` (gray 14px).
  - *Note*: The image itself has rounded corners; the text sits naturally below it without a box wrapper border around the whole card.

### 4.6 What This Place Offers (Amenities)
- Heading: `"What this place offers"`.
- 2-column list of 10 items:
  - Left: Kitchen, Dedicated workspace, Pool, Pets allowed, Strikethrough Carbon monoxide alarm.
  - Right: Wifi, Free parking on premises, Hot tub, Exterior security cameras on property, Strikethrough Smoke alarm.
- Button: `"Show all 50 amenities"` (1px solid black border, `rounded-lg px-6 py-3`).

### 4.7 Calendar Section
- Heading: `"5 nights in Candolim"`.
- Subtitle: `"18 Oct 2026 - 23 Oct 2026"`.
- 2-month side-by-side calendar: `October 2026` and `November 2026`.
- Selected range: 18 Oct (black circle) to 23 Oct (black circle) with 19-22 on light gray connected background band.
- Navigation: Left chevron `<` and right chevron `>`.
- Bottom controls: Keyboard icon on the left, `"Clear dates"` underlined on the right.

### 4.8 Reviews Section (Full-Width)
- **Layout**: Spans the full 1128px width centered (after the 2-column section concludes).
- **Hero Rating Moment**:
  - Centered giant `4.95` flanked by 3D leaf wreath illustrations.
  - Centered `"Guest favourite"`.
  - Centered `"This home is a guest favourite based on ratings, reviews and reliability"`.
  - Centered link `"How reviews work"` (underlined).
- **6-Column Category Breakdown**:
  - `Overall rating`: Vertical tier bars (5 stars ~95%, 4 stars ~5%, 3/2/1 empty).
  - `Cleanliness`: `5.0` + spray bottle icon.
  - `Accuracy`: `5.0` + checkmark in circle icon.
  - `Check-in`: `5.0` + key icon.
  - `Communication`: `5.0` + speech bubble icon.
  - `Location`: `4.8` + map icon.
  - `Value`: `4.8` + price tag icon.
- **Topic Filter Pills Row**:
  - `🛋️ Comfort 6`, `✅ Accuracy 5`, `🪵 Hot tub 5`, `🍧 Condition 4`, `🎁 Hospitality 8`, `🧼 Cleanliness 4`, `🎂 Amenities 2`.
- **2-Column Review Cards Grid**:
  - Amit (avatar A, "2 months on Airbnb", "★★★★★ · 1 week ago", "Very helpful and responsive team. Safe and peaceful stay. loved everything about the property.")
  - Aheesh (avatar photo, "3 years on Airbnb", "★★★★★ · 2 weeks ago", "We had a wonderful stay. The apartment was clean, comfortable, and exactly as shown in the photos. The host was very responsive and helpful throughout our stay. We would definitely recommend this place and would love to stay here again. Show more")
  - Samiksha (avatar photo, "8 months on Airbnb", "★★★★★ · May 2026", "the host nitish was really great help")
  - Vedant (avatar V, "4 years on Airbnb", "★★★★★ · May 2026", "We had an amazing stay at this property in Goa! The entire home was spotless and exceptionally well-maintained, making us feel comfortable from the moment we arrived. The cleanliness standards were truly impressive, with every corner of the house looking fresh and pristine.... Show more")
  - Vaibhav S (avatar photo, "3 years on Airbnb", "★★★★★ · May 2026", "Great great experience living out there , can't expect more , will always look for it in the future and will recommend my friends too.")
  - Mohd (avatar photo, "5 years on Airbnb", "★★★★★ · May 2026", "Great place. Exactly as described in the listing.")
- Button: `"Show all 19 reviews"` (1px solid black border, `rounded-lg`).

### 4.9 Location Section
- Heading: `"Where you'll be"`.
- Subtitle: `"Candolim, Goa, India"`.
- Map Canvas:
  - Coastal water on left (`#BCD8EC`), land with light grid lines on right (`#E8EFE5`).
  - Search button (`Q` icon) top-left.
  - Zoom in `+` and zoom out `-` controls top-right.
  - Dark circle pin marker with house icon at Candolim location with soft shadow.
  - Translucent green privacy boundary circle.
- Sub-text below map:
  - `"Exact location will be provided after booking."`
  - `"Neighbourhood highlights"`: `"Located in the heart of Candolim, Amor de Goa offers a peaceful stay with easy access to beaches, cafés, and popular attractions."`
  - `"Show more >"`

### 4.10 Meet Your Host
- Heading: `"Meet your host"`.
- Left Card:
  - White card with shadow `0 6px 16px rgba(0,0,0,0.12)`, `rounded-2xl p-6`.
  - Mirashya Homes circular logo with red verified checkmark.
  - Title: `"Mirashya Homes"`, subtitle `"Host"`.
  - Stats: `1,463` Reviews, `4.68★` Rating, `2` Years hosting.
  - Below Card:
    - Balloon icon: `"Born in the 80s"`.
    - Graduation cap icon: `"Where I went to school: NICMAR GOA"`.
- Right Column:
  - `"Co-Hosts"` (font-semibold 16px).
  - 3-column list with circular user avatars and names:
    - Col 1: Sharath, Simran, Shruti (pink S)
    - Col 2: Aman Dev Pahwa, Pallavi, Amisha (blue A)
    - Col 3: Maria Karen Priyanka, Sanyukta
  - `"Host details"`:
    - `"Response rate: 100%"`.
    - `"Responds within an hour"`.
    - Button: `"Message host"` (gray/white pill with border).
    - Shield icon: `"To help protect your payment, always use Airbnb to send money and communicate with hosts."`

### 4.11 Things to Know
- Heading: `"Things to know"`.
- 3 Columns:
  1. `Cancellation policy`: Calendar with X icon, `"Free cancellation before 17 October. Cancel before check-in on 18 October for a partial refund."`, `"Review this host's full policy for details."`, `"Learn more"`.
  2. `House rules`: Key icon, `"Check-in after 2:00 pm"`, `"Checkout before 11:00 am"`, `"3 guests maximum"`, `"Learn more"`.
  3. `Safety & property`: Shield icon, `"Carbon monoxide alarm not reported"`, `"Smoke alarm not reported"`, `"Exterior security cameras on property"`, `"Learn more"`.

### 4.12 More Stays Nearby Carousel
- Heading: `"More stays nearby"`.
- Pagination Controls: Page indicator `"1 / 2"`, left circle arrow `<` and right circle arrow `>`.
- 5 Property Cards:
  1. `Beautiful Studio with a view to die for` - `₹23,600 ★ 4.91`
  2. `NAQAB - 1bhk with private pool` - `₹42,218 ★ 4.95`
  3. `Greentique Luxury Flat with plunge pool, Calangute` - `₹44,506 ★ 4.94`
  4. `The Tropical Studio | 5 mins to Beach` - `₹22,824 ★ 4.96`
  5. `Luxury Casa Bella 1BHK with plunge pool, Calangute` - `₹39,942 ★ 4.95`
