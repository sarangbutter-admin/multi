-- Auto-priced delivery zones: a zone's fee can follow a courier's live price (e.g. GrabExpress Instant via Biteship),
-- checked twice a day by netlify/functions/zone-fees.mjs. Run after 0003. Safe to run twice.

alter table public.courier_zones add column if not exists auto           jsonb;        -- null = fixed fee; { courier, service, markup_pct, add, round_to }
alter table public.courier_zones add column if not exists fee_source     bigint;       -- the courier's own price at the last check
alter table public.courier_zones add column if not exists fee_checked_at timestamptz;
alter table public.courier_zones add column if not exists fee_error      text;         -- why the last check failed (fee was left as it was)
