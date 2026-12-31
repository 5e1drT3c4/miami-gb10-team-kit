# Linux readiness lab: restart brief

[Repository guide](../../README.md) · [Working agreement](../../AGENTS.md) · [Training](training.md) · [Evidence](evidence.md) · [On-site card](onsite.md)

**First open task: L1.** Prove a real, observable local tool action through the required stack on Linux ARM64. No competition application is being developed. Complete one repeatable path before collecting more models, UI frameworks or starter kits.

## Scope and rules

The [organizer](https://builderbase.com/event/dell-x-nvidia-ai-hackathon-miami) describes an empty repo, an on-site build on the supplied GB10, and all inference on that box using NemoClaw, OpenClaw and OpenShell. Scaffolds and libraries are allowed, substantially prebuilt work is not. The FAQ invites USB models, datasets and packages and bars external APIs at runtime. Confirm the current rules and the [unanswered questions](../rules.md) before relying on any particular setup.

Use the time before January 10 to build **training and validation materials only**. Keep practice solutions at home. Prepare for console-only, manual development without assuming that AI coding, SSH, shared networking, GitHub during the sprint or a simulated messaging channel is permitted. Do not publish private organizer correspondence. Do not import this repository into the submission.

## Starting evidence: December 31, 2026

The initial kit was published as commit `925a2da`. Its 55-file offline manifest and the public fixture checks were rechecked on December 31. These are historical observations, not evidence that a fresh clone includes the binaries.

| Check | What was observed | What remains open |
|---|---|---|
| Environment | Docker server reported linux/arm64 on an Apple Silicon host | Linux deployment feasibility, NVIDIA GPU, CUDA and loaner permissions |
| Public fixtures | 12 jobs, 24 deliveries, 22 messages; 12 POs, 15 receipts, 18 invoices; 15 quiz answer checks passed | No model or agent was called by these checks |
| Separate backup | 55 checksums verified; packaged CLI reported NemoClaw 0.1.2 and OpenShell 0.1.12 | Actual gateway, sandbox creation, agent startup and disconnected restore |
| Isolated Ollama inventory | gemma4:12b, ID prefix 6114515d63c1; granite4:micro, ID prefix 89962fcc7523 | No qualified model or verified agent route. Resolve full served digests, not just these prefixes. |
| Event | [Field guide](../field-guide.md), [synthetic fixtures](../../USB/data/README.md), [bilingual assessment](../../Privacy-Bench/README.md) and practice tools exist | No Linux full-stack pass or GB10 pass. Additional package collections and generic scaffolds were proposals, not completed builds. |

## Resume from a fresh chat

Use the existing checkout when available. Otherwise clone [the public repo](https://github.com/5e1drT3c4/miami-gb10-team-kit) and read the working agreement. Do not overwrite a dirty checkout. Commands below run in Bash at the repository root. Check for missing cache or media before running the corresponding test.

~~~sh
git status -sb
git log -1 --oneline
docker version --format '{{.Server.Os}}/{{.Server.Arch}}'
docker image inspect node:22-alpine ollama/ollama:0.40.25 --format '{{.Os}}/{{.Architecture}} {{.Id}}'
bash lab.sh check
~~~

On the original workstation the **separate** media folder is a sibling of the checkout: `../Miami-GB10-Prep/USB`. The optional evaluation pack is beside it in `../Miami-GB10-Prep/Privacy-Bench`. If missing, reconnect the verified drive or request its location. The public ZIP contains neither the Docker archives nor the weights. Use [offline instructions](../offline.md) and do not assume missing files should be downloaded.

~~~sh
# Only with the original media present and matching image tags cached:
export KIT_DIR="$(cd ../Miami-GB10-Prep/USB && pwd)" && (
  set -e
  cmp docs/usb-baseline.sha256 "$KIT_DIR/CHECKSUMS.sha256"
  bash lab.sh verify
  bash lab.sh toolchain
  bash lab.sh inventory
)
~~~

## L1: first native agent action

1. **Map the runtime.** Confirm the Linux client, engine, gateway, sandbox and local inference host. Check versions, architecture, image digests, disk space and which images are present versus only archived. Use the [matching release](https://github.com/NVIDIA/NemoClaw/releases/tag/v0.1.2) and [prerequisites](https://docs.nvidia.com/nemoclaw/v1/prerequisites). A Docker Desktop Linux server does not by itself provide a suitable Linux deployment host. Do not mount a host Docker socket into the agent or expose services to the LAN to work around this.
2. **Choose one local route.** Start with the smallest compatible tool-capable model for wiring, not quality claims. The [pinned inference guide](https://github.com/NVIDIA/NemoClaw/blob/v0.1.2/docs/agents-inference/inference.md) distinguishes managed Ollama from a separate Ollama daemon on the same Linux host via a managed proxy. The backup has the proxy, not the special managed GPU runtime. The packaged Gemma manifest contains a projector rejected by the pinned managed resolver. A same-host proxy is a candidate only. Check loopback and gateway reachability from the correct network namespace; never point to macOS Ollama.
3. **Build a disposable rehearsal.** In a private project work area, prepare a fresh deployment with a matching OpenClaw image, new state and no external inference or fallback. Inspect plan, deferred checks, permissions and local images before any authorized apply. Document any actual registry requirement. Stop if missing permissions or runtime features require host changes.
4. **Exercise the real agent.** Follow the [pinned native invocation guide](https://github.com/NVIDIA/NemoClaw/blob/v0.1.2/docs/agents-inference/agents.md). Use an unrelated synthetic exercise: generate a new random practice code in an allowed input file; ask OpenClaw to read it and place a short receipt in a permitted scratch directory. Do not put the code in the request. Verify the file contents independently, observe actual tool use and verify the selected local model. Confirm an unrelated synthetic file remains outside the allowed workspace. Repeat after a fresh session, then after restart with external access unavailable. No real business workflow is needed.
5. **Checkpoint.** Record the commands, version pins, actual results, uncertainties and smallest next action in an [evidence record](evidence.md). Teach the operator how to reproduce the result. If blocked, report the exact dependency or capability missing and distinguish what can still be tested. Do not mark a direct API response, mocked run or healthy container as a native pass. Stop for review before expanding the matrix.

## After L1

Proceed through the [training track](training.md). The goal is one proven primary path, one exercised fallback and a team that can start from an empty repository. Do not recreate a general-purpose coding factory. Keep one model loaded at a time until the baseline is stable. Reserve GPU fit, thermals, performance, venue network and supplied image compatibility for the actual hardware.
