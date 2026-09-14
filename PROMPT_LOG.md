# AI Prompt Log & Execution Trace

This document records the major AI-assisted engineering iterations used to develop the Airbnb listing clone.

The implementation was developed as an original clean-room implementation based on visual and behavioural observation of the provided reference website. The reference was treated as the visual source of truth, while the implementation itself was written independently using React, Next.js, TypeScript and CSS/Tailwind.

---

## Iteration 1: Assignment Analysis & Requirements Decomposition

### Prompt

Analyze the Playpower Labs Airbnb-clone take-home assignment in detail before writing implementation code.

Break the assignment into:

- required application views
- required interactions
- visual fidelity requirements
- accessibility requirements
- keyboard navigation requirements
- animation/transition requirements
- architecture diagram requirements
- AI-native workflow requirements
- submission requirements
- plagiarism/clean-room constraints

Identify which requirements are explicitly stated by the assignment and which details will need to be discovered from the reference website.

Create a development plan that prioritizes a complete, visually accurate implementation over unnecessary backend infrastructure.

### Outcome

The assignment was decomposed into:

1. Listing Page
2. Photo Tour
3. Lightbox
4. Production-scale architecture proposal
5. AI workflow documentation
6. Prompt history
7. Sub-agent/skill configuration
8. Final accessibility and visual QA

The implementation strategy was kept focused on the frontend because the assignment allows browser/local storage and does not require a production backend for the clone itself.

---

## Iteration 2: Reference Website Reconnaissance

### Prompt

Deeply inspect the provided Airbnb reference website and available reference recording.

Do not copy source code.

Instead, reverse-engineer the rendered experience by observing:

- page structure
- section ordering
- visual hierarchy
- typography
- spacing
- colors
- borders
- shadows
- image composition
- icons
- responsive/container behaviour
- sticky elements
- scroll behaviour
- interactions
- buttons
- galleries
- carousels
- modal behaviour

Document concrete observations separately from assumptions.

Pay particular attention to the Listing Page because it contains the majority of the reference's visual structure.

### Outcome

The initial reference specification was created and the listing was decomposed into reusable UI sections rather than attempting to reproduce the reference implementation directly.

---

## Iteration 3: Automated Reference Inspection & Evidence Collection

### Prompt

Create a browser-based inspection workflow to assist visual reconnaissance of the reference website.

Use browser automation only to observe the rendered page and collect visual/behavioural evidence.

Capture relevant states while scrolling through the listing, including:

- header
- hero gallery
- property information
- guest favourite
- host summary
- highlights
- description
- sleeping arrangements
- amenities
- calendar
- reviews
- location
- host section
- things to know
- nearby stays

Do not extract or reuse the reference website's source code.

If browser automation encounters anti-bot/challenge or timeout issues, handle the failure safely and fall back to the provided screen recording rather than attempting to bypass protected source code.

### Outcome

Browser inspection and the screen recording were used as complementary evidence sources.

The resulting observations established concrete reference values including the listing title, ₹28,499 price, 4.95 rating, 19 reviews, 18 October–23 October 2026 dates, host information, review structure, amenities, nearby stays and section ordering.

---

## Iteration 4: Reference Specification & Listing Data Model

### Prompt

Convert the verified reference observations into a structured implementation specification.

Create a reference specification covering:

- exact visible text
- property metadata
- pricing
- dates
- ratings
- review information
- host information
- amenities
- sleeping arrangements
- location information
- nearby stays
- image categories
- gallery relationships

Separate confirmed reference evidence from implementation assumptions.

Design a centralized TypeScript listing data model so that UI components consume the same source of truth instead of duplicating content throughout the application.

### Outcome

`REFERENCE_SPEC.md` and centralized listing data structures were created.

The application data became centralized and reusable across the Listing Page, Photo Tour, Lightbox, reviews and nearby-stays components.

---

## Iteration 5: Frontend Architecture & Component Boundaries

### Prompt

Design an original desktop-first implementation architecture using Next.js App Router, React, TypeScript and Tailwind/CSS.

Break the listing experience into maintainable components.

Define clear responsibilities for:

- Header
- Property Header
- Property Gallery
- Guest Favourite
- Host Summary
- Highlights
- Translation Banner
- Description
- Sleeping Arrangements
- Amenities
- Calendar
- Reservation Card
- Reviews
- Location
- Meet Your Host
- Things to Know
- More Stays
- Sticky Sub Navigation
- Photo Tour
- Lightbox

Keep the architecture simple enough for a take-home assignment while maintaining production-quality code organization.

### Outcome

The project was structured into modular React components with centralized data and shared types.

`ARCHITECTURE.md` and the initial architecture diagram were created.

---

## Iteration 6: Listing Page Foundation

### Prompt

Implement the complete desktop Listing Page using the reference specification.

Build the major page structure first before fine visual tuning.

Implement:

- Airbnb-style header
- listing title/action area
- five-image hero gallery
- property information
- guest favourite section
- host summary
- highlights
- translation notice
- description
- sleeping arrangements
- amenities
- calendar
- reviews
- location
- host details
- things to know
- nearby stays

Create the main two-column listing layout with the primary content area and reservation sidebar.

Keep all content driven from centralized data.

Do not copy reference source code.

### Outcome

The complete Listing Page structure was implemented with reusable components and a desktop-oriented two-column layout.

---

## Iteration 7: Header, Hero Gallery & Primary Visual Hierarchy

### Prompt

Perform a dedicated visual implementation pass on the top portion of the listing.

Match the reference screenshots for:

- header height
- Airbnb branding
- search control
- navigation controls
- listing title
- Share/Save controls
- hero gallery dimensions
- five-image arrangement
- image gaps
- rounded corners
- image cropping
- Show all photos control

Use the provided reference screenshots as visual evidence.

Do not use generic Airbnb assumptions where the screenshot provides concrete evidence.

Tune CSS dimensions, spacing, typography and image object positioning against the captured reference.

### Outcome

The header and hero gallery were refined against the reference screenshots, including the five-photo mosaic and Show all photos control.

---

## Iteration 8: Global Layout Width & Desktop Density Correction

### Prompt

Compare the current implementation against the reference at the same desktop viewport.

The implementation is visually too narrow and leaves excessive empty space on both sides.

Identify the underlying layout/container constraint responsible for this instead of individually enlarging components.

Correct the global desktop content width and ensure the same container system is used consistently by:

- header
- listing content
- hero gallery
- sticky sub-navigation
- reviews
- location
- host section
- nearby stays

Do not use transform scaling.

Preserve the established component hierarchy while correcting the actual layout geometry.

### Outcome

The main container was increased toward the reference's approximately 1280px desktop footprint.

The hero, main content and sticky navigation were aligned to the corrected container system.

---

## Iteration 9: Booking Sidebar, Sticky Navigation & Scroll Behaviour

### Prompt

Implement and visually align the reservation experience.

Match the reference for:

- ₹28,499 / 5 nights
- check-in 10/18/2026
- checkout 10/23/2026
- 2 guests
- cancellation notice
- Reserve button
- charge disclaimer
- Report this listing

Implement the sticky reservation behaviour.

Also implement the sticky section navigation:

Photos | Amenities | Reviews | Location

The active navigation item should update according to the user's scroll position.

Ensure keyboard and focus behaviour remains accessible.

### Outcome

The reservation card and sticky section navigation were implemented with scroll-spy behaviour and deterministic reference data.

---

## Iteration 10: Detailed Listing Sections & Reference Asset Matching

### Prompt

Perform a detailed visual pass through the lower listing sections.

Compare the implementation against the reference screenshots section-by-section.

Refine:

- Guest Favourite card
- 4.95 rating presentation
- laurel graphics
- host logo
- verification badge
- highlights
- translation banner
- description
- sleeping arrangements
- amenities
- unavailable safety amenities
- calendar
- review summary
- rating categories
- review topic chips
- reviewer cards
- location
- host/co-host section
- things to know

Use the provided reference assets where available.

Audit repeated assets so the same incorrect logo/icon/avatar is not used in multiple places.

### Outcome

Detailed listing sections were aligned with the captured reference evidence.

The review detail section, host presentation, laurel graphics, co-hosts, reviewer avatars and other reference-specific assets were integrated.

---

## Iteration 11: Reviews, Host Assets & Micro-Visual Fidelity

### Prompt

Perform a dedicated asset and micro-fidelity audit.

For every reference-specific visual asset, verify:

- correct source image
- correct crop
- correct dimensions
- correct border radius
- correct position
- correct repeated usage

Specifically audit:

- Airbnb logo
- Guest Favourite laurels
- Mirashya Homes logo
- host verification badge
- co-host avatars
- reviewer avatars
- promotion tag
- report listing icon
- map artwork
- nearby-stay images

Compare the reference screenshots directly and fix discrepancies without changing unrelated UI.

### Outcome

Reference-specific assets were corrected across their repeated usages, including host branding, reviewer/co-host imagery, guest-favourite decoration and promotion visuals.

---

## Iteration 12: Photo Tour & 43-Photo Gallery Architecture

### Prompt

Implement the Photo Tour as a separate full-screen gallery experience based on the assignment requirements and captured reference screenshots.

Create a centralized photo collection supporting the complete reference gallery.

Organize photos by the observed room/category structure.

The implementation must support:

- full photo collection
- room/category navigation
- correct image ordering
- individual photo selection
- opening from the Listing Page
- opening at the corresponding selected image
- scrolling to the relevant photo
- accessible controls

Do not generate missing property images.

Do not use random stock images.

Use only the actual captured/provided reference assets and leave genuinely unavailable property assets replaceable through centralized data.

### Outcome

`PhotoTour.tsx` and the gallery data structure were implemented.

The Photo Tour was organized around room/category metadata and a centralized photo mapping.

---

## Iteration 13: Lightbox, Photo Targeting & Keyboard Accessibility

### Prompt

Implement and validate the single-photo Lightbox behaviour.

When a user opens a photo from the Photo Tour:

- Lightbox must open on that exact photo.

Support:

- previous photo
- next photo
- ArrowLeft
- ArrowRight
- Escape
- close control
- focus management
- accessible labels

Also connect Listing Page photo clicks to the corresponding Photo Tour position rather than always opening at photo #1.

Test hero photos and sleeping-arrangement photos individually.

Ensure Photo Tour and Lightbox share the same photo index/data model so navigation cannot become desynchronized.

### Outcome

Listing → Photo Tour → Lightbox navigation was connected using photo identifiers/index mappings.

Keyboard navigation and Escape handling were implemented and validated.

---

## Iteration 14: Nearby Stays Carousel & Promotional Behaviour

### Prompt

Implement and visually validate the dynamic behaviours visible in the reference.

For More Stays Nearby:

- reproduce the two-page carousel
- show the correct page indicator
- preserve card ordering
- use the correct page-2 properties
- smoothly transition horizontally
- support previous/next navigation

For the promotion/reservation area:

- reproduce the 10% promotion banner
- maintain the correct relationship between promotion and reservation card while scrolling
- avoid layout jumps or overlapping sticky elements

Do not replace the carousel with an instant content swap.

Match the reference interaction and transition behaviour.

### Outcome

The nearby-stays section was implemented as a two-page sliding carousel.

The promotion and reservation elements were coordinated into the sticky right-side experience.

---

## Iteration 15: Automated Visual, Behavioural, Accessibility & Production QA

### Prompt

Perform a final hiring-level QA pass against the reference screenshots and assignment requirements.

Test the application at the same desktop viewport as the captured reference.

Audit:

### Visual fidelity

- container width
- spacing
- typography
- colors
- borders
- shadows
- image crops
- image ordering
- button dimensions
- icon placement
- section alignment

### Behavioural parity

- sticky navigation
- scroll spy
- reservation interaction
- Show all photos
- Photo Tour
- Photo Tour room navigation
- Lightbox
- ArrowLeft
- ArrowRight
- Escape
- More Stays carousel
- smooth transitions

### Accessibility

- semantic buttons
- keyboard navigation
- focus management
- accessible labels
- image alt text
- focus visibility
- modal interaction
- keyboard escape behaviour

### Production quality

Run:

npm run build
npx tsc --noEmit
lint if configured

Check:

- browser console
- missing assets
- failed network requests
- incorrect file casing
- localhost references
- environment/secrets
- broken imports

Do not declare completion merely because the build succeeds. Compare the rendered implementation against the actual reference evidence and correct confirmed discrepancies.

### Outcome

The implementation passed production build and TypeScript validation.

Automated and manual QA documentation was created, including accessibility and visual QA records.

The final application was prepared as an original clean-room implementation with documented AI-assisted development and production architecture planning.

---

# AI Workflow Summary

The development workflow followed a staged AI-native engineering process:

1. Assignment decomposition
2. Reference reconnaissance
3. Automated evidence collection
4. Reference specification
5. Architecture design
6. Component implementation
7. Visual alignment
8. Global layout correction
9. Behavioural implementation
10. Asset fidelity audit
11. Photo Tour implementation
12. Lightbox/accessibility implementation
13. Carousel and sticky interaction refinement
14. Automated QA
15. Final production/submission audit

AI was used as an engineering collaborator for planning, implementation, visual analysis, debugging, accessibility verification and QA rather than as a mechanism for copying the reference website's source code.

The reference implementation itself was not used as the application codebase.