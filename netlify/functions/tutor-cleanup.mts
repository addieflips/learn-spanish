// Daily clean-up of tutor messages older than 90 days (decision R26). A
// Netlify scheduled function: it runs on its own, needs no request, and sends
// nothing anywhere. Expired messages are already never read; this deletes them.
import { purgeExpiredMessages } from "../../src/server/tutor/retention.server";

export default async function tutorCleanup() {
  const deleted = await purgeExpiredMessages();
  console.log(`[sobremesa] tutor clean-up: ${deleted} expired message(s) deleted`);
  return new Response(null, { status: 204 });
}

export const config = { schedule: "@daily" };
