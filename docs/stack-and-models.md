# Miami GB10 | Stack and model guide

Research snapshot: December 30, 2026. This is a study guide, not a competition implementation. The [separate offline kit](offline.md) is the baseline. This repository provides [synthetic examples](../USB/data/README.md) and a [benchmark protocol](../Privacy-Bench/README.md), not model weights.

## Learn the box first

The working assumption is Linux ARM64 (aarch64), NVIDIA DGX OS 7 on Ubuntu 24.04 LTS. [Dell lists DGX OS 7 for this model](https://www.dell.com/support/home/en-us/drivers/supportedos/dell-pro-max-fcm1253-micro). [Dell's installation guide](https://dell.com/support/kbdoc/en-us/000382042/how-to-reinstall-the-nvidia-dgx-operating-system-on-dell-pro-max-with-grace-blackwell-systems) identifies Ubuntu 24.04 LTS and illustrates 7.2.1. That screenshot is not a promise of the event build. The [event brief](https://builderbase.com/event/dell-x-nvidia-ai-hackathon-miami?referrer=luma) confirms the hardware, not the OS point release, exact drivers, administrator rights, Docker permissions or preloaded software.

The 20-core Arm CPU and Blackwell GPU share 128 GB LPDDR5X at 273 GB/s. Think of it as one pool, not 128 GB of GPU memory plus another 128 GB of RAM. The operating system, processes, weights, temporary calculations and attention cache all need space. A model's file size is a lower bound for planning, not a guarantee. The headline FP4 compute rate does not predict how long a tool call takes. [Hardware details](https://www.nvidia.com/en-us/support/dgx-spark.md) and [Dell's deployment notes](https://www.dell.com/en-us/infohub/articles/dell-pro-max-gb10-deploying-llms).

An Apple Silicon Mac can rehearse ARM64 Linux containers. It cannot reproduce the loaner’s Blackwell GPU, CUDA driver, NVIDIA container runtime or venue network. MLX is not a portable CUDA runtime. Use Linux-specific model manifests and check both OS and CPU architecture.

On the loaner, ask permission before loading anything. These read-only checks tell you what you actually received:

~~~sh
cat /etc/os-release
uname -m
free -h
df -h .
nvidia-smi
docker version
docker image ls
command -v nemoclaw openshell openclaw ollama
~~~

Read the distribution and version, check for aarch64, and note available memory and disk. Record the driver and Docker server versions. A missing CLI on PATH does not rule out a containerized installation. Ask the mentor before replacing anything.

## Understand the agent by following one request

Suppose a supplier sends a Spanish invoice containing a personal phone number and a disputed charge. The accounts payable reviewer needs the discrepancy; the general operations channel does not need the phone number.

| Layer | Job | What to verify |
|---|---|---|
| NemoClaw | Configures the deployment: agent, inference, policies and lifecycle. | Does the plan select the local model and no hosted fallback? |
| OpenShell | Provides the sandbox and applies filesystem, process and network boundaries. | Can the agent read only its permitted data? Can it write only the review queue? |
| OpenClaw | Runs the agent session, asks the model for decisions and invokes tools. | Which actual tool ran, with which arguments, and what changed? |
| Ollama or another local inference service | Loads weights and answers requests on the GB10. | Is the requested model local and on GPU? Does a novel input work with the internet disconnected? |
| Your team's business logic | Applies authorization, exact checks, status transitions and output rules. | Is the amount independently verified? Who can see which fields? Does replay create duplicate work? |

These layers are not three competing AI models. In [NVIDIA's v1 architecture](https://docs.nvidia.com/nemoclaw/v1/ecosystem), OpenTofu orders deployment changes and NeMo Fabric connects agent runtimes. The [inference guide](https://docs.nvidia.com/nemoclaw/v1/inference) distinguishes a managed model service from a proxy to an already-running Ollama. A proxy on the GB10 can count as local; a server on your laptop does not satisfy the event requirement.

The [v0.1.2 release](https://github.com/NVIDIA/NemoClaw/releases/tag/v0.1.2) uses the v1 documentation. The [Classic guide](https://docs.nvidia.com/nemoclaw/v0/user-guide/openclaw/about/ecosystem) describes a different CLI generation. Match the installed release before typing commands. Start with the [free NVIDIA lab](https://build.nvidia.com/spark/nemoclaw/instructions) for concepts, not automatic installation. Avoid hosted defaults. If you have the separate kit, follow the [inventory procedure](offline.md) before trying an installation.

## Privacy is the outcome, not just the deployment location

[PrivacyPal describes on-device substitution](https://privacypal.ai/privacy-twins.html) before data is sent to an AI provider. The different opportunity here is to prevent unnecessary internal sharing even when all inference already stays on premises. The [organizer](https://builderbase.com/event/dell-x-nvidia-ai-hackathon-miami?referrer=luma) lists PrivacyPal as a community partner, not a mandated product or a separate judging category.

**Pitch to discuss:** a private handoff agent for accounts payable. It notices incoming invoices, proposes a review when details change, and separates the minimum operational alert from the restricted evidence. Never pay, change bank details or send a real message. Show the same event from two roles. A reviewer sees the discrepancy with the evidence needed to resolve it; a general queue sees only a case ID, reason and urgency.

Challenge the idea with three questions. If a name is removed but a unique company and transaction still identify a person, is the alert safe? If every document is blocked, did the agent do useful work? If the alert is clean but a log contains the source document, did privacy actually improve? Use synthetic data and test each claim explicitly.

## What to bring, not what to run simultaneously

| Candidate and exact local tag | Approx. disk | Why test it | Decision |
|---|---:|---|---|
| [Gemma 4 26B A4B](https://ollama.com/library/gemma4/tags) · gemma4:26b-a4b-it-q4_K_M | 18 GB | Tool-capable image and text option that leaves room for the stack. | Start here for a first complete loop. |
| [OpenAI gpt-oss](https://ollama.com/library/gpt-oss:120b) · gpt-oss:120b | 65 GB | Text reasoning and structured tool use. Native MXFP4, Apache 2.0. [NVIDIA documents the hardware fit](https://developer.nvidia.com/blog/new-software-and-model-optimizations-supercharge-nvidia-dgx-spark/). | First large model. |
| [Mistral 5 Nano](https://ollama.com/library/mistral-5-nano:95b-a7b-q4_K_M) · mistral-5-nano:95b-a7b-q4_K_M | 53 GB | [December 17 preview](https://mistral.ai/news/mistral-5/), 95B class with 6.7B active. Modified license. This particular Ollama tag lists text input. | New challenger, not the only working route. |
| [NVIDIA Nemotron 3.5 Lightning](https://ollama.com/library/nemotron-3.5-lightning/tags) · nemotron-3.5-lightning:30b-a3b-q4_K_M | 25 GB | 30B total, 3B active, designed for always-on agents. | Optional alternative for small-model throughput. |
| [NVIDIA Nemotron 3.5 Super](https://ollama.com/library/nemotron-3.5-super/tags) · nemotron-3.5-super:120b-a12b-q4_K_M | 90 GB | Text and document images. Requires more memory headroom testing. | Substitute for another large model if images are central. |
| [OpenAI Privacy Filter](https://huggingface.co/openai/privacy-filter) | Separate runtime | [1.5B token classifier](https://openai.com/index/introducing-openai-privacy-filter/), not a chat model. Eight categories, primarily English. | Evaluate as a detector only if the offline runtime works. Test Spanish separately. |

Research shortlist only, not an endorsement or verified inventory. Review the licensing and provenance of weights, tokenizers, vision components and required dependencies before use. Do not use cloud tags. Verify the local tag, digest, model template and tool calls. A plain-text reply does not establish compatibility with OpenClaw.

Benchmark the time to a correct completed action, including tools, not just tokens per second. Record the cold start separately from warmed requests.

## Capacity and rehearsal

Buy 256 GB USB-C if possible. [Dell lists three USB-C 20 Gbps data ports](https://www.dell.com/support/manuals/en-us/dell-pro-max-fcm1253-micro/dell_pro_max_with_gb10_fcm1253_om/external-ports-and-slots?guid=guid-0114dee8-80a7-4bc7-bc30-9b88d3f56d2d&lang=en-us). Actual sustained writes matter more than the connector rating. A 65 GB file at 100 MB/s takes about 11 minutes to copy before verification; at 30 MB/s it takes about 36 minutes. Time an actual transfer before the event. Prefer exFAT if supported by the venue; avoid FAT32.

| Drive | Proposed contents | Estimated total before optional tooling |
|---|---|---:|
| 128 GB | Existing kit, benchmark pack, Gemma 26B and GPT-OSS 120B | 96.9 GB |
| 256 GB | The 128 GB list plus Mistral 5 Nano and Lightning | 174.9 GB |
| 256 GB, image-heavy alternative | Existing kit, benchmark pack, Gemma 26B, GPT-OSS 120B and Super | 186.9 GB |

Load one candidate at a time. Start with a small working path. Fix the input set, policy and tool schema before comparing larger models. Use ten examples for an initial screen, then the separate holdout for finalists. Measure sensitive fields disclosed, correct routing, false blocks, duplicate actions, p95 latency and peak memory. If the large model fails to improve decisions, keep the small one.

The evening before the event, check for organizer changes and new releases. Do not overwrite verified images or weights. A newcomer earns a place only if it passes a disconnected start, structured tool call, bilingual case, replay, checksum and disk check. Defer untested releases.
