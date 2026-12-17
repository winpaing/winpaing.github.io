# Atelier POS — Fashion Studio Management + POS

Live: https://winpaing.pages.dev/pos-fashion/

Local-first business POS. Data: localStorage + IndexedDB mirror + previous-version
backup slot, JSON export/import restore (validated). Demo PINs:
Owner/Designer 1111 · Tailor 2222 · Cashier 3333 (device lock only —
production auth = Supabase Auth + RLS, see SUPABASE-ACTIVATION.md).

Business features: actionable dashboard (clickable overdue/fittings), POS with
keyboard shortcuts (F2, /, Enter, Ctrl+Enter), payment verification
(PromptPay/bank reference + verified checkbox), tax invoice receipt (VAT
breakdown, buyer tax ID), refunds/returns with restock, order cancellation
with deposit refund, daily cash drawer open/close reconciliation, audit log,
duplicate-transaction guard + unique client transaction IDs, fabric
reservation/consumption, garment design photos (client-side compressed),
material/labour costing + profit, tailor filter, kanban/list orders with
deadline badges, reports split revenue/deposits/refunds/cash, Burmese/Thai
language toggle, THB formatting.

Still needs user decision: Supabase project creation + running
supabase-schema.sql (separate project, NOT the kanji project), then entering
URL/anon key in Settings for cloud sync + real auth. Until then single-device.
