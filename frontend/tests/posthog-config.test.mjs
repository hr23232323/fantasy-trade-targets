import assert from "node:assert/strict";
import test from "node:test";
import { GET } from "../src/app/api/posthog-config/route.js";

test("browser config only returns an enabled PostHog project token", async (t) => {
  const original = process.env;
  process.env = { ...original };
  t.after(() => { process.env = original; });
  for (const [enabled, token, expected] of [
    ["1", "phc_example", "phc_example"],
    ["0", "phc_example", ""],
    ["1", "phx_example", ""],
    ["1", "phs_example", ""],
    ["1", "unknown", ""],
  ]) {
    process.env.ENABLE_POSTHOG = enabled;
    process.env.POSTHOG_KEY = token;
    const response = await GET();
    const config = await response.json();
    assert.equal(config.POSTHOG_KEY, expected);
    assert.equal(config.ENABLE_POSTHOG, expected ? "1" : "0");
    assert.equal(response.headers.get("Cache-Control"), "private, no-store");
  }
});
