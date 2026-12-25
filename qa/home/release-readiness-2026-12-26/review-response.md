# PR #296 review response

Owner: Codex. Reviewer: claude[bot], review run 51866138475. The review read core code, skimmed other changes and did not execute tests; its successful workflow status is not blanket approval.

- Global budget availability: added a per-client budget before the shared ceiling for auth/consent/cloud/reauth. Only Vercel-provided forwarding metadata is trusted on Vercel; invalid/non-Vercel headers share a fallback budget. Raw IPs are transient HMAC inputs, never counter values. Authenticated reauth also consumes the owner/profile-guarded budget. Volumetric attacks and shared-NAT effects are not eliminated.
- Recovery diagnostics: added fixed-enum kind/phase/step events. No user id, email, exception name/message or payload is passed to logs. Diagnostic sink failure cannot remove the durable retry. Actual mail alert delivery remains unverified.
- Filter/Limit and claim contention: existing tests already cover claim loss, filtered empty pages and the ten-page cap/cursor. Persisted cursor is retained; introducing a GSI is deferred as a schema/performance change. No completion deadline is guaranteed.
- Deletion intent replay: no token-scheme change. The documented short-lived, signed account/provider/session binding, OAuth state verification and final new-session proof remain; the review did not identify a demonstrated bypass.
- Reauth response: id/email support account confirmation and cross-account protection in the deletion UI. It remains authenticated/proof-gated and no-store.
- Diagnostics and client-IP HMAC processing are reflected in both draft privacy policies. Secrets remain server-only. Operator identity guard refuses root before any verification data client is constructed.

Validation after changes: 122 web test files / 1,127 tests passed; focused security tests 42 passed; lint, all workspace/tool typechecks, aws/legal=false Webpack build and whitespace checks passed. New commit requires fresh remote CI/review.
