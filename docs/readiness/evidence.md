# Readiness evidence: blank record

[Restart brief](handoff.md) · [Training track](training.md)

Copy this template to a private folder under ignored `results/`. One record per environment, model, route and version combination. Publish only a reviewed summary. Do not commit raw requests, logs, generated deployment state or credentials.

| Field | Fill from observation |
|---|---|
| Run date, test ID and operator role | |
| Scope | Component only / Linux full stack / assigned GB10 |
| Outcome | Not run / blocked / failed / passed |
| Linux distribution, architecture, container engine and GPU if present | |
| NemoClaw, OpenShell, OpenClaw versions and immutable image references | |
| Model tag, full served digest, format, quantization and provider route | |
| Network conditions, allowed paths and enabled tools | |
| Reproduction commands, sanitized | |
| Native agent action and independent evidence of resulting state | |
| Actual versus expected tool arguments, action count and replays | |
| Cold start, warm latency distribution, sample size and memory | |
| Offline startup versus offline operation after startup | |
| Private-data exposure, incorrect decisions and blocked cases | |
| Unverified items, blocker, fallback and next owner action | |

## Parameter trace

| Parameter | Requested | Accepted by plan | Observed at runtime | Behavior and evidence |
|---|---|---|---|---|
| Served model and digest | | | | |
| Context and prompt budget | | | | |
| Output limit and stop reason | | | | |
| Temperature | | | | |
| Top-p | | | | |
| Concurrency and timeout | | | | |

Write “not observable” rather than guessing. A component pass cannot be promoted to a Linux stack pass. A Linux stack pass cannot be promoted to an assigned-GB10 pass. Recheck after a change to the model, endpoint, adapter, stack version or target hardware.
