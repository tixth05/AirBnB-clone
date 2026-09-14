# AI Engineering Workflow & Tooling

## 1. Overview
This project was engineered following modern AI-assisted software development practices. The workflow combined multi-modal reference visual analysis, systematic requirement specification, modular component architecture design, sub-agent delegation, and iterative verification.

---

## 2. AI Tools & Environment
- **Lead Assistant**: Antigravity 2.0 (Google DeepMind Advanced Agentic Coding).
- **Core Capabilities Utilized**:
  - Multi-modal Video & Screenshot Frame Analysis
  - Automated Browser & Visual Auditing (Puppeteer headless browser testing)
  - Codebase Search & Static Type Checking (`npm run build`, Next.js App Router compiler)
  - High-Fidelity Asset Processing & Cropping (Canvas & Sharp image pipeline)

---

## 3. Workflow Phases

### Phase 1: Reference Reconnaissance & Evidence Gathering
- Extracted and reviewed reference screen recordings and high-resolution visual frame captures.
- Reconciled discrepancies against standard Airbnb templates to isolate verified reference data (e.g. "Anywhere | Anytime | Add guests", flat pricing `₹28,499 for 5 nights`, October 2026 deterministic date range, Mirashya Homes host details).

### Phase 2: Specification & Architecture Design
- Created comprehensive design documents:
  - `REFERENCE_SPEC.md`
  - `ARCHITECTURE.md`
  - `ARCHITECTURE_DIAGRAM.md`
  - `PHOTO_TOUR_SPEC.md`
  - `LIGHTBOX_SPEC.md`

### Phase 3: Modular Frontend Implementation
- Clean, independently authored React/Next.js components.
- Zero copy-pasting or scraping of reference code; 100% clean-room architectural recreation.
- Strict TypeScript type safety across all listing models and UI props.

### Phase 4: Verification & Automated Auditing
- Full visual QA across desktop viewport sizes (1440x900).
- Automated build validation (`npm run build`) ensuring zero type or compilation errors.
- Comprehensive accessibility review (WCAG 2.1 AA compliance, ARIA attributes, keyboard navigation).

---

## 4. Sub-Agent Configurations & Skill Modules

### Specialized Sub-Agents (`agents/`)
1. **Reference Reconnaissance Agent** (`agents/reference-reconnaissance-agent.json`): Specialized in multi-modal video/screenshot frame extraction, viewport geometry measurement, and deterministic listing state isolation.
2. **Visual QA Auditor** (`agents/visual-qa-auditor.json`): Automated headless browser validation (Puppeteer) monitoring scroll states, sticky coordinate synchronization, console errors, and network 404s.
3. **Accessibility Auditor** (`agents/accessibility-auditor.json`): Focuses on WCAG 2.1 AA compliance, modal focus management (focus traps/restoration), keyboard event contracts, and ARIA semantics.
4. **Production Hardening Agent** (`agents/production-hardening-agent.json`): Audits static typing via `tsc --noEmit`, Next.js static page generation, Linux case-sensitivity parity, and repository hygiene.

### Reusable Skills (`skills/`)
1. **Reference Reconnaissance** (`skills/reference-reconnaissance/SKILL.md`): Step-by-step procedures for forensic video and image analysis.
2. **Pixel-Perfect Alignment** (`skills/pixel-perfect-alignment/SKILL.md`): Layout calibration, container width tuning (`max-w-[1280px]`), sticky subnav tracking, and photo tour indexing.
3. **Accessibility Audit** (`skills/accessibility-audit/SKILL.md`): Standards for color contrast, keyboard navigation contracts, and accessible ARIA attributes.
