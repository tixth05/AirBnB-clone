---
name: reference-reconnaissance
description: Multi-modal visual reference analysis, deterministic state extraction, and clean-room architectural specification.
version: 1.0.0
category: analysis
---

# Reference Reconnaissance Skill

## Purpose
Establishes an empirical, evidence-based ground truth for the listing recreation by analyzing video recordings and rendered screenshots without source-code scraping.

## Key Procedures
1. **Viewport Calibration**: Inspect rendered reference at fixed desktop resolution ($1440 \times 900$).
2. **Dimension Extraction**: Measure container widths (e.g. $1280\text{px}$ listing bounds, $62\% / 38\%$ two-column split, $80\text{px}$ sticky subnav).
3. **Deterministic State Modeling**:
   - Title: *"Romantic Jacuzzi 1BHK Candolim | Mirashya UG10"*
   - Capacity: 3 guests · 1 bedroom · 1 bed · 1 bathroom
   - Pricing: ₹28,499 for 5 nights (October 18 – October 23, 2026)
   - Rating: ★ 4.95 (19 reviews) with Guest Favourite laurel badge
   - Host: Mirashya Homes (2 years hosting, 1,463 reviews, 6 co-hosts)
4. **Specification Synthesis**: Produce structured markdown specifications before initiating implementation.
