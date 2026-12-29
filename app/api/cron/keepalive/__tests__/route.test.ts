import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const db = vi.hoisted(() => ({ limit: vi.fn(), from: vi.fn() }));

vi.mock("@/lib/supabase/service-client", () => ({ getServiceRoleClient: () => ({ from: db.from }) }));

import { GET } from "../route";

const call = (authorization?: string) =>
  GET(new Request("http://localhost/api/cron/keepalive", { headers: authorization ? { authorization } : {} }));

describe("GET /api/cron/keepalive", () => {
  beforeEach(() => {
    vi.stubEnv("CRON_SECRET", "test-secret");
    db.limit.mockReset().mockResolvedValue({ error: null });
    db.from.mockReset().mockReturnValue({ select: () => ({ limit: db.limit }) });
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("rejects a caller without the cron secret and leaves the database alone", async () => {
    expect((await call()).status).toBe(401);
    expect((await call("Bearer wrong")).status).toBe(401);
    vi.stubEnv("CRON_SECRET", "");
    expect((await call("Bearer ")).status).toBe(401);
    expect(db.from).not.toHaveBeenCalled();
  });

  it("sends several requests to the database", async () => {
    const response = await call("Bearer test-secret");
    expect(response.status).toBe(200);
    expect(db.limit).toHaveBeenCalledTimes(5);
  });

  it("fails loudly when the database does not answer", async () => {
    vi.spyOn(console, "error").mockImplementationOnce(() => {});
    db.limit.mockResolvedValueOnce({ error: { message: "unreachable" } });
    expect((await call("Bearer test-secret")).status).toBe(500);
  });
});
