import { afterEach, describe, expect, it, vi } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { AccountDeletionPanel } from "../src/components/AccountDeletionPanel";
import { executeAccountDeletionRequest, type AccountDeletionRequest } from "../src/adminApi";

const request: AccountDeletionRequest = { id: "request-fixture", profileId: "profile-fixture", name: "Fixture", email: "fixture@example.test", role: "client", status: "requested", requestedAt: "2026-11-15T12:00:00Z", dueAt: "2026-11-30T12:00:00Z", completedAt: null, verifiedAt: null, priority: "normal" };
afterEach(() => { vi.unstubAllGlobals(); vi.useRealTimers(); });

describe("verified deletion admin contract", () => {
  it("executes with explicit confirmation and accepts only a scrubbed verified result", async () => {
    const verified = { ...request, status: "completed", profileId: null, name: "Conta excluída", email: "", verifiedAt: "2026-11-15T12:10:00Z" };
    const transport = vi.fn().mockResolvedValue(new Response(JSON.stringify({ request: verified })));
    vi.stubGlobal("fetch", transport);
    expect((await executeAccountDeletionRequest("test-token", request.id)).request).toEqual(verified);
    const [url, init] = transport.mock.calls[0]!;
    expect(url).toContain("/account-deletion-requests/request-fixture/execute");
    expect(init.method).toBe("POST"); expect(JSON.parse(init.body)).toEqual({ confirmation: "DELETE_ACCOUNT_AND_DATA" });
    expect(init.headers.Authorization).toBe("Bearer test-token");
  });

  it.each([
    { ...request, status: "completed" },
    { ...request, status: "completed", verifiedAt: "2026-11-15T12:10:00Z" },
    { ...request, profileId: null, status: "completed", verifiedAt: "2026-11-15T12:10:00Z" }
  ])("rejects an incomplete or unverified server result", async result => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(JSON.stringify({ request: result }))));
    await expect(executeAccountDeletionRequest("test-token", request.id)).rejects.toThrow("sem verificação");
  });

  it("does not suppress operational errors", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(JSON.stringify({ error: { code: "UPSTREAM_ERROR", message: "A execução aguarda configuração." } }), { status: 503 })));
    await expect(executeAccountDeletionRequest("test-token", request.id)).rejects.toMatchObject({ status: 503, message: "A execução aguarda configuração." });
  });
  it("bounds the wait without claiming the server operation stopped", async () => {
    vi.useFakeTimers();
    vi.stubGlobal("fetch", vi.fn((_url, init) => new Promise((_resolve, reject) => {
      init.signal.addEventListener("abort", () => reject(new Error("aborted")));
    })));
    const expected = expect(executeAccountDeletionRequest("test-token", request.id)).rejects.toMatchObject({ status: 408, message: expect.stringContaining("pode continuar no servidor") });
    await vi.advanceTimersByTimeAsync(60_001); await expected;
  });

  it("keeps unverified legacy completions visible and never offers false copy-completion", () => {
    const html = renderToStaticMarkup(createElement(AccountDeletionPanel, { token: "test", requests: [{ ...request, status: "completed", verifiedAt: null }], onChange() {} }));
    expect(html).toContain("Excluir conta e dados"); expect(html).not.toContain("Concluir e copiar");
  });
  it("shows retry/media-review guidance", () => {
    const html = renderToStaticMarkup(createElement(AccountDeletionPanel, { token: "test", requests: [{ ...request, needsRetry: true, needsMediaReview: true }], onChange() {} }));
    expect(html).toContain("Tentar exclusão novamente"); expect(html).toContain("precisa de revisão");
  });
});
