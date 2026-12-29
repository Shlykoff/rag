// Daily Vercel cron (vercel.json). A Free-plan Supabase project is paused after a
// week without enough database requests; these reads keep it awake. Nothing read
// here leaves the server.

import "server-only";
import { getServiceRoleClient } from "@/lib/supabase/service-client";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const TABLES = ["ai_models", "projects", "documents", "conversations", "usage_events"] as const;

export async function GET(request: Request): Promise<Response> {
  const secret = process.env.CRON_SECRET;
  if (!secret || request.headers.get("authorization") !== `Bearer ${secret}`) {
    return Response.json({ error: "unauthorized" }, { status: 401 });
  }

  const supabase = getServiceRoleClient();
  const results = await Promise.all(TABLES.map((table) => supabase.from(table).select("*").limit(1)));
  const errors = results.flatMap(({ error }) => (error ? [error.message] : []));
  if (errors.length > 0) {
    console.error("keepalive: database request failed:", errors);
    return Response.json({ ok: false }, { status: 500 });
  }
  return Response.json({ ok: true });
}
