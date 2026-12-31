# Miami GB10 team kit

**Dell × NVIDIA AI Hackathon · Sunday, January 10, 2027 · The LAB Miami · Eastern time**

One shared GB10, two to five teammates, eight hours. This unofficial field guide is for the team meeting at the table. It includes preparation notes and synthetic practice data, **not a competition entry**.

> **Joining on build day? Open the [team playbook](docs/team-playbook.md) first.** Do not fork this repository for the submission. Begin with a separate empty repository on the supplied GB10 when the organizers open the build window.

**Preparing before the event?** Start with the [Linux readiness handoff](docs/readiness/handoff.md) and [training track](docs/readiness/training.md). The target is a native OpenClaw tool action inside OpenShell, deployed with NemoClaw on Linux ARM64. This remains unverified. A CLI check, fixture test or direct Ollama reply does not qualify the stack.

## First five minutes together

1. **Settle access.** Confirm the [open questions](docs/rules.md) with a mentor. Until clarified, keep code, builds, testing and all inference on the GB10. Use laptop terminals only if permitted. No cloud coding agents by default.
2. **Pick one outcome.** Finish this sentence: “When ___ happens, the agent will ___ for ___ without revealing ___.” Agree on one action it must never take.
3. **Assign an owner for each part.** One person owns integration and the model server. The others divide agent tools, interface, and privacy evaluation. Agree on one example input and expected result before splitting up.
4. **Prove the workflow.** Introduce a new synthetic record, inspect the local action, replay it and verify nothing happens twice. Compare the restricted evidence with the general notification.

## Find what you need

| If you are… | Start here |
|---|---|
| Coordinating teammates | [Roles, branches, remote access and offline fallback](docs/team-playbook.md) |
| Checking eligibility | [Published rules vs. unanswered questions](docs/rules.md) · [Official event page](https://builderbase.com/event/dell-x-nvidia-ai-hackathon-miami) |
| At the GB10 console | [First checks and USB recovery](docs/field-guide.md) · [Original USB manifest](docs/usb-baseline.sha256) |
| Running the first team session | [GB10 preflight and blank build specification](docs/readiness/onsite.md) |
| Recording validation | [Evidence template](docs/readiness/evidence.md) · [Contributor boundaries](AGENTS.md) |
| Choosing a model | [DGX OS, NemoClaw, OpenShell, OpenClaw, model tags and storage](docs/stack-and-models.md) |
| Measuring privacy | [English/Spanish protocol and local dataset rebuild](Privacy-Bench/README.md) · [Blank scorecard](Privacy-Bench/scorecard.csv) |
| Looking for test cases | [Synthetic dispatch and invoice data](USB/data/README.md) |
| Practicing before the event | [Ten sessions, graded exercises and review questions](docs/practice.md) |
| Recording the demo | [170-second storyboard and submission checklist](docs/demo.md) |

## Time budget

| ET | Milestone |
|---|---|
| 08:30 / 09:30 | Doors and team formation / kickoff and roster lock |
| 10:00 | Build sprint begins. Create the new project. |
| 11:00 / 13:00 | Aim for a GB10 tool call / one complete workflow by lunch |
| 15:00 / 16:00 | Test replay, restart and privacy / stop adding features |
| 16:30 / 17:15 | Record the video / aim to upload and complete all forms |
| **18:00** | **Submission deadline, including NVIDIA feedback** |
| 18:30 / 20:00 | Top eight live demos / awards and networking |

The [organizer's schedule](https://builderbase.com/event/dell-x-nvidia-ai-hackathon-miami) takes precedence. Intermediate checkpoints are suggestions, not event requirements.

## Practice without a model

From the repository root, with Docker and the Node image cached, run:

~~~sh
# Before going offline, if needed: docker pull node:22-alpine
bash lab.sh check
bash lab.sh quiz 5
~~~

With Node 22 installed, `node home/coach.mjs quiz 5` also works without Docker or downloads. The quiz is a fictional print shop exercise for home use only. No event implementation is included.

**Offline copy:** download [the main branch ZIP](https://github.com/5e1drT3c4/miami-gb10-team-kit/archive/refs/heads/main.zip) in advance. Keep the extracted guide outside the competition workspace. The public ZIP is not the 13.86 GB USB kit: it intentionally excludes model weights, Docker archives, deployment state and raw third-party datasets. See [what travels separately](docs/offline.md).

Research snapshot: December 30, 2026. This is independent preparation, not official Dell, NVIDIA, BuilderBase or PrivacyPal guidance. The event entry belongs in a different repository. Do not post private records, contact details, credentials, or raw agent logs in issues or commits.
