# Project memory

## Product intent & audience

- **MoneyMate**: student expense tracking web app for Ugandan university students; tracks income, daily spending, and remaining balance in UGX.
- Built for a university "vibe coding" assignment — must be a complete working prototype (not a mockup), demo-ready with realistic sample transactions (allowance, hostel rent, market groceries, boda boda rides, etc.).
- Scope is intentionally lightweight: no authentication, no external APIs, no backend. Transactions persist in localStorage.
- Core features: dashboard (total income, total expenses, auto-calculated balance, recent transactions), transaction CRUD (add/delete with name, amount, category, date), doughnut chart of expenses by category (food, transport, accommodation, education, entertainment) that updates live.

## Brand personality & voice

- Professional yet approachable fintech feel, friendly to students.
- Clear, encouraging microcopy; validation messages are direct and helpful (e.g. reject empty fields and zero/negative amounts with explicit errors).

## Visual design & UX direction

- Color scheme: green (primary/accent), white, charcoal — applied consistently across cards, buttons, and chart.
- Clean financial dashboard: rounded cards, Lucide icons, modern look.
- Responsive: single/stacked layout on mobile, grid dashboard on desktop. Delete affordance is hover-revealed on desktop, always visible on mobile.
- Doughnut chart is a hand-rolled SVG (no chart library) with legend showing amounts and percentages per category.
- All monetary values formatted as UGX.

## Decisions, constraints & rationale

- Stack: Vite + React + Tailwind, JSX, `@/` path alias, lucide-react only for icons (per `.bolt/prompt` global instructions — no additional UI/chart packages installed).
- Chart built as custom SVG doughnut to avoid extra dependencies, consistent with the no-extra-packages rule.
- Storage layer: localStorage module seeded with sample transactions so the demo works on first load.
- Form validation: required fields enforced; amounts must be positive (zero and negatives rejected).
- Transaction form uses a type toggle (income vs expense) that drives fields/categories.
- Build/typecheck verified passing after implementation.

## Open questions & assumptions

- Sample transactions are hardcoded seed data; no editing of existing transactions (only add/delete) — editing may be a future request.
- Categories are a fixed list; no user-defined categories yet.
- No multi-currency or currency-switching support; UGX-only by design.
- Chart intentionally ignores income breakdown; income shown only in totals.