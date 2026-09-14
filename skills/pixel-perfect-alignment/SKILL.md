---
name: pixel-perfect-alignment
description: Layout alignment, responsive container scaling, sticky coordinate synchronization, and modal gallery indexing.
version: 1.0.0
category: frontend
---

# Pixel-Perfect Alignment Skill

## Purpose
Ensures exact visual and behavioral alignment between the implementation and the reference website across typography, spacing, sticky interactions, and photo coordination.

## Key Procedures
1. **Container Width Management**: Calibrate main page wrapper to `max-w-[1280px] mx-auto px-6` to match real desktop reference density.
2. **Sticky Sub-Nav Orchestration**:
   - Fixed `top-0`, `h-20` ($80\text{px}$), threshold activation at `scrollY > 400`.
   - Scroll-spy tracking across `#photos-section`, `#amenities-section`, `#reviews-section`, and `#location-section`.
3. **Sticky Reservation & Promo Synchronization**:
   - Group `<PromoBanner />` and `<StickyReservationCard />` inside a unified sticky container at `top-28` ($112\text{px}$).
   - Ensures both cards stick together with proper breathing room below the $80\text{px}$ subnav without disappearing on scroll.
4. **Photo Tour & Lightbox Index Coordination**:
   - Hero grid photos and Sleeping Arrangement cards map directly to specific `tourPhotoId` and `tourRoomId` targets.
   - Smooth auto-scroll with `scroll-mt-24` to the clicked photo upon modal launch.
   - Bidirectional Lightbox navigation with circular wrapping and Esc dismissal back to the exact tour position.
