# Atelier POS — Fashion Studio Management + POS (MVP Demo)

Live: https://winpaing.pages.dev/pos-fashion/

Local-first MVP demo per `pos-fashion-plan-mm.md`. Data is stored in browser
localStorage with seed demo data, structured to be replaced by Supabase
(PostgreSQL + RLS + Storage) in Phase 2 without changing the UI flows.

Demo PINs: Owner/Designer 1111 · Tailor 2222 · Cashier 3333

Features: dashboard (sales/overdue/outstanding/appointments), POS billing
(size/color variants, Cash/PromptPay, receipt print), tailoring orders
(multiple garments, design spec sheet, measurement snapshot, quotation
approval, deposit/balance, production vs payment status, On Hold/Rework/
Cancelled, alteration history, QC checklist), customers + versioned
measurements, products/fabric stock + movement history, reports,
JSON backup export, PWA offline shell.

Limitations: single-device local data only, no cloud sync, no photo upload,
PromptPay QR is a demo placeholder, PINs are demo-only.
