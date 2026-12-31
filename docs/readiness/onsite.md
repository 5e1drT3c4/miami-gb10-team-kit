# GB10 preflight and blank build specification

[Team playbook](../team-playbook.md) · [Console checks](../field-guide.md) · [Rules](../rules.md) · [Submit](../demo.md)

**Use as a reference only.** Confirm the [current organizer instructions](https://builderbase.com/event/dell-x-nvidia-ai-hackathon-miami). Do not copy the preparation kit, prior application, private lab or saved agent state into the entry. Start a separate empty project on the supplied machine when authorized.

## First 45 minutes of the sprint

These are planning targets, not guarantees. One operator owns the runtime while the rest of the team works through the questions below.

| Elapsed | Runtime operator | Teammates |
|---|---|---|
| 0–10 min | Confirm permissions, Linux architecture, GPU, free space, installed versions and working services. Prefer the organizer's installation. | Confirm team roles, approved collaboration and messaging path. Open the empty repository and choose one business outcome. |
| 10–25 min | Verify the actual local model identity, capacity, routing and absence of remote fallback. Check a native OpenClaw reply in OpenShell. | Agree on input, expected output, disallowed action, privacy boundary and failure behavior. |
| 25–45 min | Test an authorized on-box tool with a fresh synthetic input. Inspect the resulting state, then repeat to check recovery. | Agree on the first end-to-end acceptance test. Assign small tasks with clear file ownership and an integration time. |

If the first route fails, use a mentor-approved local fallback on the same required stack. Do not substitute a laptop, remote inference or standalone Ollama demo. If multiple terminals are not approved, rotate one console driver. Keep planning and manual labeling moving while the operator asks for help.

## Blank spec to fill on site

| Decision | Team answer |
|---|---|
| Who needs this, and what goes wrong today? | |
| Which new event should the always-on agent notice? | |
| What observable local change proves useful work? | |
| What requires model judgment, deterministic checks or human approval? | |
| Who may see the evidence? What must never appear in a general alert? | |
| What happens on ambiguity, restart, replay or model failure? | |
| Which channel and transport did the organizer approve? | |
| What unseen example and metric establish success? | |
| What will we deliberately leave out? | |
| Who owns each part, the next integration and submission? | |

Before splitting up, have one teammate restate the success case and another explain the prohibited action. Build one working path first. Keep the 18:00 ET submission deadline in view and use the [demo checklist](../demo.md).
