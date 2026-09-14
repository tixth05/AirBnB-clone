---
name: accessibility-audit
description: WCAG 2.1 AA accessibility verification, keyboard navigation contracts, ARIA semantics, and focus management.
version: 1.0.0
category: accessibility
---

# Accessibility Audit Skill

## Purpose
Verifies that all components comply with WCAG 2.1 Level AA accessibility standards, support complete keyboard navigation, and manage focus correctly.

## Key Procedures
1. **Color Contrast Verification**: Validate minimum contrast ratio of 4.5:1 for normal text (`#222222` on `#FFFFFF` achieves 16.1:1; `#717171` on `#FFFFFF` achieves 4.6:1).
2. **Keyboard Navigation Contracts**:
   - `Escape`: Closes active Lightbox or Photo Tour modal and restores focus to triggering element.
   - `ArrowLeft` / `ArrowRight`: Navigates between photos in Lightbox.
   - `Tab` / `Shift+Tab`: Trapped within active modal dialogs.
3. **Semantic HTML & ARIA Landmarks**:
   - Proper heading hierarchy (`h1` marketing title, `h2` section headings, `h3` subheadings).
   - Dialog elements marked with `role="dialog"`, `aria-modal="true"`, and descriptive labels.
   - All interactive icon-only buttons include descriptive `aria-label` or accessible SVG titles.
