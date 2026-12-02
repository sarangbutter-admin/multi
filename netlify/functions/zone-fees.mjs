// Twice a day: auto-priced delivery zones take the courier's current price (e.g. GrabExpress Instant via Biteship).
// Netlify schedules are in UTC: 01:00 and 06:00 UTC = 08:00 and 13:00 WIB (Jakarta).
import { makeApp } from '../../lib/app.mjs';
import { supabaseDb } from '../../lib/db-supabase.mjs';

export default async () => {
  const app = makeApp({ db: supabaseDb({ url: process.env.SUPABASE_URL, key: process.env.SUPABASE_SERVICE_ROLE_KEY }), env: process.env });
  console.log('zone fees:', await app.refreshZoneFees());
};
export const config = { schedule: '0 1,6 * * *' };
