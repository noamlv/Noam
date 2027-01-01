import assert from "node:assert/strict";
import { evaluateRuntimeCapabilities } from "../lib/runtime-capabilities.ts";

assert.deepEqual(evaluateRuntimeCapabilities({ NODE_ENV: "production" }), {
  analytics: false,
  leadIntake: false,
  newsletter: false
});

assert.deepEqual(evaluateRuntimeCapabilities({ NODE_ENV: "production", DATABASE_URL: "postgres://db/noam" }), {
  analytics: false,
  leadIntake: true,
  newsletter: false
});

assert.deepEqual(evaluateRuntimeCapabilities({
  NODE_ENV: "production",
  DATABASE_URL: "postgres://db/noam",
  RESEND_API_KEY: "re_example",
  LEAD_NOTIFY_FROM: "NOAM <contacto@noam.pe>"
}), {
  analytics: false,
  leadIntake: true,
  newsletter: true
});

assert.deepEqual(evaluateRuntimeCapabilities({ NODE_ENV: "development" }), {
  analytics: false,
  leadIntake: true,
  newsletter: true
});

const enabled = { NOAM_ANALYTICS_ENABLED: "true" };
assert.equal(evaluateRuntimeCapabilities({ ...enabled, NODE_ENV: "production" }).analytics, false);
assert.equal(evaluateRuntimeCapabilities({ ...enabled, NODE_ENV: "production", DATABASE_URL: "postgres://db/noam" }).analytics, true);
assert.equal(evaluateRuntimeCapabilities({ ...enabled, NODE_ENV: "development" }).analytics, true);
assert.equal(evaluateRuntimeCapabilities({ DATABASE_URL: "postgres://db/noam", NOAM_ANALYTICS_ENABLED: "false" }).analytics, false);

console.log("Runtime capabilities OK");
