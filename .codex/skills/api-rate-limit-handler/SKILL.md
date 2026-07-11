---
name: api-rate-limit-handler
description: "Use when designing, reviewing, or fixing API retry, throttling, HTTP 429, Retry-After, provider rate-limit, timeout, cancellation, idempotency, caching, queueing, or safe logging behavior. Avoid bypassing provider limits or inventing limits without documentation."
---

# API Rate Limit Handler

Use this skill to make API integrations reliable without violating provider rules.

## Required Behavior

- Classify failures before retrying.
- Respect `Retry-After` and documented provider rate-limit headers.
- Use exponential backoff with jitter for retriable failures.
- Set retry limits and total time budgets.
- Prevent retry storms with queue concurrency, shared throttles, or circuit breakers.
- Require idempotency for retried writes.
- Use timeouts and cancellation so work does not hang indefinitely.
- Log safely without secrets, tokens, raw authorization headers, or private payloads.
- Return clear user-facing errors when work is delayed or exhausted.

## Workflow

1. Check official provider docs for endpoint limits and retry rules.
2. Identify each operation as read, idempotent write, or non-idempotent write.
3. Define retryable and terminal failure classes.
4. Implement backoff, jitter, max attempts, and timeout budgets.
5. Add tests for 429, Retry-After, timeout, exhausted retries, and idempotency.
6. Document operational tuning such as queue concurrency and cache TTLs.

## Output

- Retry policy.
- Idempotency and logging notes.
- Tests run.
- Provider documentation references or stated gaps.
