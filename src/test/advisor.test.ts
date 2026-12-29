import { describe, expect, it, vi } from "vitest";

import {
  checkAdvisorRateLimit,
  DEFAULT_GEMINI_MODEL,
  parseGeminiAdvisorResponse,
  requestAdvisorRecommendations,
  resetAdvisorRateLimiter,
} from "@/lib/advisor.functions";
import { SERVICES } from "@/lib/content";

describe("advisor Gemini integration", () => {
  it("returns a clean error when GEMINI_API_KEY is missing", async () => {
    const fetchSpy = vi.fn();
    const res = await requestAdvisorRecommendations("We need PLC automation for our plant.", {
      apiKey: "",
      fetchFn: fetchSpy as unknown as typeof fetch,
    });

    expect(res.ok).toBe(false);
    if (!res.ok) {
      expect(res.error).toContain("not configured");
    }
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("parses valid Gemini JSON responses and filters out unknown service slugs", () => {
    const validSlug = SERVICES[0]!.slug;
    const result = parseGeminiAdvisorResponse(
      {
        candidates: [
          {
            content: {
              parts: [
                {
                  text: JSON.stringify({
                    summary: "Recommended industrial automation scope.",
                    recommendations: [
                      { slug: validSlug, reason: "Matches your PLC requirement." },
                      { slug: "non-existent-slug", reason: "Should be filtered out." },
                    ],
                    nextSteps: ["Share machine specs", "Book a discovery call"],
                    outOfScope: false,
                  }),
                },
              ],
            },
          },
        ],
      },
      SERVICES.map((s) => s.slug),
    );

    expect(result.summary).toBe("Recommended industrial automation scope.");
    expect(result.recommendations).toEqual([
      { slug: validSlug, reason: "Matches your PLC requirement." },
    ]);
    expect(result.outOfScope).toBe(false);
  });

  it("calls the Gemini REST endpoint with x-goog-api-key and handles 429 rate limits", async () => {
    const mockFetch = vi.fn().mockResolvedValue(new Response(null, { status: 429 }));

    const res = await requestAdvisorRecommendations("We need an IoT telemetry dashboard.", {
      apiKey: "test-key",
      fetchFn: mockFetch as unknown as typeof fetch,
    });

    expect(mockFetch).toHaveBeenCalledTimes(1);
    const [url, init] = mockFetch.mock.calls[0]!;
    expect(url).toBe(
      `https://generativelanguage.googleapis.com/v1beta/models/${DEFAULT_GEMINI_MODEL}:generateContent`,
    );
    expect((init?.headers as Record<string, string>)["x-goog-api-key"]).toBe("test-key");
    expect(res).toEqual({
      ok: false,
      error: "The advisor is busy right now. Please try again in a minute.",
    });
  });

  it("enforces best-effort 10 requests per 10 minutes sliding window per IP", () => {
    resetAdvisorRateLimiter();
    const base = 1_700_000_000_000;
    for (let i = 0; i < 10; i += 1) {
      expect(checkAdvisorRateLimit("203.0.113.10", base + i * 1000)).toBe(true);
    }
    expect(checkAdvisorRateLimit("203.0.113.10", base + 20_000)).toBe(false);
    expect(checkAdvisorRateLimit("203.0.113.11", base + 20_000)).toBe(true);
    expect(checkAdvisorRateLimit("203.0.113.10", base + 10 * 60 * 1000 + 1000)).toBe(true);
    resetAdvisorRateLimiter();
  });
});
