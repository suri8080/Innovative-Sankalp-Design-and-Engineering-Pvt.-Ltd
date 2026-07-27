# Innovative Sankalp Design & Engineering - Design System

## Brand Identity

**Company Name:** Innovative Sankalp Design & Engineering Pvt. Ltd  
**Industry:** Engineering & Design Services  
**Positioning:** Professional, innovative, precision-focused engineering solutions

## Visual Direction: "Modern Professional"

A clean, contemporary design that conveys **precision, innovation, and trustworthiness**. The aesthetic combines minimalist principles with subtle technical elements, reflecting the engineering expertise of the company.

### Color Palette

| Element | Color | Hex | Usage |
|---------|-------|-----|-------|
| **Primary Brand** | Deep Blue | `#0F3A7D` | Headers, CTAs, key highlights |
| **Secondary Accent** | Steel Gray | `#4A5568` | Text, borders, secondary elements |
| **Tertiary Accent** | Teal | `#00A8A8` | Interactive elements, hover states |
| **Background** | Off-White | `#F8F9FA` | Page backgrounds, light sections |
| **Dark Text** | Charcoal | `#1A202C` | Body text, primary content |
| **Light Text** | White | `#FFFFFF` | Text on dark backgrounds |
| **Success** | Green | `#10B981` | Success messages, confirmations |
| **Warning** | Amber | `#F59E0B` | Alerts, warnings |
| **Error** | Red | `#EF4444` | Errors, destructive actions |

### Typography

| Element | Font | Weight | Size | Usage |
|---------|------|--------|------|-------|
| **Headlines (H1)** | Inter | 700 (Bold) | 3.5rem / 56px | Page titles, hero section |
| **Headlines (H2)** | Inter | 700 (Bold) | 2.25rem / 36px | Section titles |
| **Headlines (H3)** | Inter | 600 (SemiBold) | 1.5rem / 24px | Subsection titles |
| **Body Text** | Inter | 400 (Regular) | 1rem / 16px | Paragraphs, descriptions |
| **Small Text** | Inter | 500 (Medium) | 0.875rem / 14px | Labels, captions, metadata |
| **Button Text** | Inter | 600 (SemiBold) | 1rem / 16px | Call-to-action buttons |

### Design Elements

- **Border Radius:** 8px (cards, buttons), 4px (inputs)
- **Shadows:** Subtle elevation with `0 2px 8px rgba(0,0,0,0.08)` for cards, `0 4px 16px rgba(0,0,0,0.12)` for modals
- **Spacing:** 8px base unit (8px, 16px, 24px, 32px, 48px, 64px)
- **Icons:** Lucide React (24px default size)

### Layout Approach

- **Header:** Fixed top navigation with logo, company name, and navigation menu
- **Hero Section:** Asymmetric layout with headline, description, and CTA on left; technical illustration or image on right
- **Content Sections:** Alternating left-right layouts to create visual rhythm
- **Footer:** Multi-column layout with company info, links, and contact details

### Interaction Design

- **Hover States:** Buttons scale to 1.02x with color transition to teal
- **Transitions:** 200-250ms ease-out for all interactive elements
- **Loading States:** Spinner in primary blue
- **Focus States:** Visible focus ring for accessibility

## Brand Voice

**Tone:** Professional, clear, and approachable  
**Personality:** Innovative, reliable, detail-oriented  
**Key Messages:**
- "Precision engineering for your vision"
- "Where innovation meets precision"
- "Engineering excellence, delivered"

## Implementation Notes

- Use CSS variables in `client/src/index.css` for all colors to maintain consistency
- Import fonts from Google Fonts (Inter family)
- Apply responsive design with mobile-first approach
- Ensure WCAG AA accessibility compliance
