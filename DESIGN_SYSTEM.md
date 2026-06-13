# 🎨 Micro-Habits Streak — Design System

## Purpose
A concise, project-wide design system for Micro-Habits Streak. Provides variables, components, utilities, and usage rules so all UI is consistent, accessible, and easy to maintain.

## Contents
- Color tokens
- Typography scale
- Spacing & layout tokens
- Components and examples
- Utilities (spacing, flex, text, dimensions)
- Dark mode rules
- Contribution & verification checklist

## Quick Principles
- Use tokens (CSS vars) for color, spacing, type, radius, shadows, z-index.
- Mobile-first, responsive components.
- Keep components accessible (focus, labels, ARIA).
- Document any new token or component in the docs.

---

## Tokens (examples)
Use Index/design-system.css to change tokens project-wide.

Colors
```css
--primary-900: #6B5344;
--primary-700: #A5856F;
--primary-500: #D4B5A0;
--surface: #FFFFFF;
--bg: var(--surface);
--text: #1a1a1a;
--accent: #667eea;
--success: #27ae60;
--warning: #f39c12;
--error: #e74c3c;
```

Typography
```css
--font-family-base: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
--fs-xs: 0.75rem; --fs-sm: 0.875rem; --fs-md: 1rem; --fs-lg: 1.125rem; --fs-xl: 1.25rem;
--fw-regular: 400; --fw-semibold: 600; --fw-bold: 700;
```

Spacing & Layout
```css
--space-1: 4px; --space-2: 8px; --space-3: 16px; --space-4: 24px; --space-5: 32px;
--radius-sm: 4px; --radius-md: 8px; --radius-lg: 12px;
--shadow-sm, --shadow-md, --shadow-lg
```

---

## Components (summary)
Provide small, composable components only. Document markup, tokens used, accessibility notes, and usage examples.

- Buttons: primary, secondary, outline, sizes, block
- Cards: header/body/footer, elevation
- Forms: labeled inputs, selects, textareas, validation states
- Alerts & Badges: semantic colors
- Modals: focus trap, dismissible by keyboard

Example — primary button:
```html
<button class="btn btn-primary" aria-label="Save">Save</button>
```

---

## Dark Mode
Dark mode should be implemented by switching token values (prefer .dark on body).
Do not hard-code colors inside components; reference tokens so switching is automatic.

---

## Contribution & Maintenance
- Add tokens to Index/design-system.css.
- Add component docs to DESIGN_SYSTEM.md and a short entry in DESIGN_SYSTEM_QUICK_REFERENCE.md.
- Run visual checks and basic a11y checks locally before PR.

## Verification Checklist (before merge)
- [ ] Responsive: mobile/tablet/desktop
- [ ] Dark mode: token switch verified
- [ ] Accessibility: keyboard focus & labels
- [ ] No hard-coded colors/spacing
- [ ] Documentation updated

---

**Last Updated:** 2026-06-13
**Version:** 1.1
