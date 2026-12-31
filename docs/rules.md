# Build boundaries and organizer questions

[Team guide](../README.md) · [BuilderBase rules and FAQ](https://builderbase.com/event/dell-x-nvidia-ai-hackathon-miami) · [Luma listing](https://luma.com/x8j5yv7s)

Checked December 30, 2026. Clarification questions have been sent to the organizers. No reply is recorded here yet. These notes distinguish published requirements from our conservative working assumptions.

## What is published

| Topic | Published wording or requirement |
|---|---|
| Build location | Rule 1: “On site, on the provided GB10. Scaffolds and libraries are fine; anything substantially pre-built is disqualified.” The event describes starting from an empty repo. |
| Inference | Rule 2: “All inference on the GB10, using NemoClaw, OpenClaw and OpenShell. No remote LLM calls.” |
| Laptop | The FAQ asks for a laptop for development. It does not explicitly authorize every off-box development workflow. |
| Runtime | The FAQ requires local reasoning and tool use; Luma says “No remote LLM calls at runtime.” Do not treat the narrower wording as an exemption from rule 2. |
| Materials | Bring models, datasets and packages on USB. Declare the stack and use only material cleared for the intended use. |
| Project | Always-on, useful business workflow. Technical execution, business value, local-first design and demo quality are the published criteria. Privacy is our proposed emphasis, not a separate judging category. |
| Submission | A working GB10 demo, a video up to three minutes, a short writeup and the NVIDIA feedback form by 18:00 ET. A public GitHub repository linked in the submission is required for prize eligibility. |

## Ask before relying on any of these

| Question | Default until answered |
|---|---|
| May we author code on laptops and integrate on the GB10? | Author and build on the GB10. Do not develop a separate laptop version and deploy it at the end. |
| Can we use GitHub for live collaboration, or just for submission? | Keep Git history locally on the GB10. Confirm the permitted publication route early enough to submit. |
| Are cloud coding assistants or laptop-local coding models allowed? What about GB10-hosted coding assistants? | Disable automatic AI completions and remote agents. Use manual development until scope is clear. |
| May multiple people connect over SSH? Are separate accounts or an isolated local network available? | Use the supplied console. No new accounts, routers, access changes or installs without permission. |
| What OS, drivers, stack versions and registries are preloaded? May we import ARM64 images and USB data? | Inspect first. Prefer the installed stack. Do not overwrite event services. |
| How should Slack, Discord or Telegram coexist with no external runtime APIs? Is a replay accepted? | Ask at kickoff. Rehearse a local display, but do not assume it meets the channel requirement. |
| Which generic scaffolds, test data and benchmarks may we reuse? | Keep practice code, answers and prior outputs outside the entry. Declare approved inputs and dependencies. |

## Recording a clarification

For each answer, record the date, the topic, a short organizer-approved summary, and what it changes for the team. Use a public policy link when available. Never paste private correspondence or attendee information here. If a ruling is unclear, ask the lead mentor before building around it.
