# Visual Discrepancy Report: Reference vs. Current Implementation

## 1. Overview
This report provides a granular, component-by-component visual discrepancy audit comparing the authoritative reference captures against our current Next.js implementation at fixed desktop resolution `1440×900`.

---

## 2. Granular Section-by-Section Audit

| Section / Component | Reference Ground Truth | Current Implementation | Discrepancy Level | Required Alignment Action |
|---|---|---|---|---|
| **Two-Column vs. Full-Width Layout Boundary** | Two-column layout terminates after Calendar. Reviews, Location, Host, Things to Know, and More Stays are 100% full-width centered across 1128px. | Reviews and parts were nested inside the 2-column left column grid. | **High** | Move Reviews, Location, Host, Things to Know, and More Stays outside the 12-column grid to span the full 1128px width. |
| **Reservation Card Header** | Shows only `₹28,499 for 5 nights` (underlined bold price). Does NOT display rating on top right. | Currently displays `★ 4.95 · 19 reviews` next to the price. | **Medium** | Remove the duplicate star rating from the reservation card header (already present in Guest Favourite & sticky sub-nav). |
| **Free Cancellation Banner** | Gray background pill container (`bg-[#F7F7F7]`) positioned **above** the "Reserve" button. | Positioned below the Reserve button as plain text. | **High** | Move the cancellation container above the Reserve button with `bg-gray-100 rounded-lg p-3 text-center text-sm font-medium`. |
| **Reserve CTA Button** | Rich crimson/berry gradient (`#E00B41` to `#BD1E59`) with bold white text. | Flat magenta `#FF385C` background. | **Medium** | Apply authentic Airbnb crimson gradient: `bg-gradient-to-r from-[#E00B41] via-[#D70466] to-[#BD1E59]`. |
| **Guest Favourite Badge** | Left side features a laurel wreath around `"Guest favourite"`. Center has text with vertical dividers on both sides. Right has 4.95 with 5 black stars and 19 reviews. | Currently uses a shield checkmark icon. | **High** | Replace shield icon with the laurel wreath flanking "Guest favourite", and add the vertical divider columns. |
| **Host Summary Avatar** | Dark green circle with white cursive logo: `MIRASHYA HOMES`. | Green circle with single capital letter "M". | **Medium** | Render stylized `MIRASHYA HOMES` host mark inside the avatar circle. |
| **Where You'll Sleep** | Rounded images (`rounded-xl`) with plain text below (`Bedroom` / `1 double bed`), without a box container border. | Has an enclosing `border border-gray-200 rounded-xl p-4` around the entire card. | **Medium** | Remove the outer card border; keep `rounded-xl` on the image with margin below for typography. |
| **Reviews Rating Hero Moment** | Giant centered `4.95` flanked by 3D leaf wreath illustrations, followed by "Guest favourite" and "How reviews work" link. | Left-aligned smaller rating inside column. | **High** | Center the giant 4.95 with laurel wreath graphics, subtitle, and 6-column category breakdown. |
| **Reviews 6-Column Category Breakdown** | 6 horizontal columns: Overall rating (vertical bar graph), Cleanliness (spray bottle), Accuracy (checkmark circle), Check-in (key), Communication (speech bubble), Location (map), Value (price tag). | Category bars were styled with horizontal progress bars in a 2-column grid. | **High** | Reorganize into standard Airbnb 6-column category layout with exact iconography. |
| **Reviews Topic Filter Pills** | 7 topic pills: `🛋️ Comfort 6`, `✅ Accuracy 5`, `🪵 Hot tub 5`, `🍧 Condition 4`, `🎁 Hospitality 8`, `🧼 Cleanliness 4`, `🎂 Amenities 2`. | Standard generic text pills without icons/counts. | **High** | Replace pills with exact icons, labels, and count badges. |
| **Review Cards Content** | Exact 6 reviews with confirmed reviewer names (Amit, Aheesh, Samiksha, Vedant, Vaibhav S, Mohd) and authentic copy. | Generic placeholder reviews. | **High** | Update `src/data/listingData.ts` with the exact verified review texts and timestamps. |
| **Meet Your Host Layout** | Host card on left with "Born in the 80s" and "Where I went to school: NICMAR GOA" below it. Right side has 3-column Co-Hosts list with circular avatars, host details, and "Message host" button. | Put co-hosts in gray pill badges; school/birth info in different position. | **High** | Match reference: education/birth under host card; 3-column co-hosts list with circular avatars; host response stats; message host button. |
| **Location Description** | Sub-text: "Exact location will be provided after booking." and "Neighbourhood highlights" with specific text about Amor de Goa. | Generated generic coastal description. | **Medium** | Align copy with reference neighbourhood highlight text. |

---

## 3. Prioritized Action Plan for Implementation
1. **Layout Shell Restructuring**:
   - Limit the 2-column grid to the main property description, sleeping arrangements, amenities, calendar, and sticky reservation card.
   - Position Reviews, Location, Host, Things to Know, and More Stays as full-width children of `max-w-listing`.
2. **Reservation Card Tuning**:
   - Reorder elements: Price Header -> Date/Guest selector -> Gray Cancellation Pill -> Reserve Button -> Supporting Text -> Report flag.
3. **Reviews Section Overhaul**:
   - Full-width hero 4.95 rating moment with laurels and 6 category columns.
   - 7 topic pills with emojis and exact counts.
   - Update `mockListingData` reviews to exact reference text.
4. **Host & Location Alignment**:
   - Re-arrange host card, education/birth info, and 3-column co-hosts grid.
   - Add exact neighbourhood highlight copy below map.
