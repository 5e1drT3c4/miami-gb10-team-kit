# Miami | Offline field guide

Sunday, January 10, 2027 · The LAB Miami, 2750 NW 3rd Ave #24 · Eastern time

[Team guide](../README.md) · [Access and rules](rules.md) · [USB inventory](offline.md)

**The restore commands need a separate, complete offline kit.** This GitHub download is not that drive. Start the competition project in an empty repository on site, during the authorized build window. Keep weights, archives, credentials, home exercises and runtime state out of the public entry. Declare the stack and approved synthetic fixtures.

## First 15 minutes with the box

1. Ask the mentor which stack version is installed, whether you may load images, and how the local channel is judged. Do not replace or restart their services. Prefer the organizers' working installation.
2. Check the provided computer, not your laptop. Run these read-only checks where available:

~~~sh
uname -sm
nvidia-smi
df -h .
docker version
docker image ls
command -v nemoclaw openshell openclaw ollama
~~~

3. The backup is for Linux aarch64, Docker with NVIDIA GPU access and a compatible host driver. If these are unavailable, get a mentor before installing anything. Use laptops for notes or approved access only. Keep development, inference and tools on the Dell unless the organizers explicitly clarify otherwise.
4. From the root of the copied USB contents, verify integrity before use. On Linux run `sha256sum -c CHECKSUMS.sha256`; on macOS run `shasum -a 256 -c CHECKSUMS.sha256`. If a file fails, recopy it from the original, not a different download.

## Restore the fallback only if needed and permitted

The commands assume Linux ARM64, permission to load images, and a fresh working folder outside the public repository. If a tag already identifies a different image, stop and ask the mentor. Loading an archive can replace a tag. A full GPU and sandbox deployment has not been verified on the loaner.

~~~sh
# From the copied kit root, not inside a repo:
KIT="$PWD"
docker load -i "$KIT/packages/inference-arm64.tar"
docker load -i "$KIT/packages/agent-stack-arm64.tar"
docker image inspect ollama/ollama:0.40.25 --format '{{.Os}}/{{.Architecture}}'
docker image inspect ghcr.io/nvidia/nemoclaw/v1/openclaw:miami-kit-0.1.2 --format '{{.RepoDigests}}'
WORK=$(mktemp -d)
tar -xzf "$KIT/packages/nemoclaw-v0.1.2-linux_arm64.tar.gz" -C "$WORK"
NC="$WORK/dist/linux_arm64/bin/nemoclaw"
"$NC" --version
"$WORK/dist/linux_arm64/libexec/openshell" --version
~~~

For a standalone offline GPU check, keep the temporary Ollama server isolated. These commands use no port on the host and do not attach to the event stack. Run the test before configuring the agent; do not submit the check as your demo.

~~~sh
CHECK_ID=$(docker run -d --rm --pull=never --network none \
  --gpus all -e OLLAMA_NO_CLOUD=1 -e OLLAMA_NOPRUNE=1 \
  -e OLLAMA_HOST=127.0.0.1:11434 -e OLLAMA_MODELS=/models \
  -v "$KIT/model-kit/models:/models:ro" ollama/ollama:0.40.25 serve)
# Wait for startup; retry list if needed.
docker exec "$CHECK_ID" ollama list
docker exec "$CHECK_ID" ollama run granite4:micro 'Return the single word READY.'
docker exec "$CHECK_ID" ollama run gemma4:12b 'Translate: el barco no está en el muelle.'
docker exec "$CHECK_ID" ollama ps
docker stop "$CHECK_ID"
~~~

Check that the processor column shows GPU use, the response is meaningful, and the expected model IDs appear. A correct string alone is not proof of local tool use.

## Connect to the required stack

**Route warning for the December 30 kit:** the staged Gemma 4 12B Linux manifest includes a projector. The [v0.1.2 managed Ollama resolver](https://github.com/NVIDIA/NemoClaw/blob/v0.1.2/docs/agents-inference/inference.md) rejects projector layers. The same-host proxy path below is a candidate, not a verified workaround. A standalone model response is not an OpenClaw result. See [the qualification plan](readiness/handoff.md) before relying on this route.

Use the event's prescribed local route. The cached v0.1.2 release uses the v1 documentation, not the older Classic commands. In that release, a possible route is a GB10-local Ollama daemon, the managed Ollama proxy, OpenShell and the OpenClaw harness. Keep the daemon on loopback. Never point the sandbox at a Mac, cloud model or hosted tool.

If authorized to run a new local server, with port 11434 unused and no event daemon, start it on the Dell:

~~~sh
docker run -d --rm --name miami-local-model --pull=never --gpus all \
  --network host -e OLLAMA_HOST=127.0.0.1:11434 -e OLLAMA_NO_CLOUD=1 \
  -e OLLAMA_MODELS=/models -e OLLAMA_NOPRUNE=1 -e OLLAMA_CONTEXT_LENGTH=32768 \
  -v "$KIT/model-kit/models:/models:ro" ollama/ollama:0.40.25 serve
curl -fsS http://127.0.0.1:11434/api/tags
~~~

Use the full model digest from that inventory. Read `reference/docs/get-started/onboard.md` and the section “Using External Ollama Through a Managed Proxy” in `reference/docs/agents-inference/inference.md`. Run `"$NC" onboard --no-express --write-only --output "$WORK/deployment.yaml"` only on an authorized machine. Choose OpenClaw. Review the generated YAML before any plan or apply. Do not accept a hosted preset. For an external local Ollama configuration, use the documented `ollamaProxy` service and a private proxy address reachable by the gateway on that machine. Match upstream tag, full digest, image reference and route. Never copy example models or IP addresses blindly. If unavailable, use the mentor-approved local provider.

The cached proxy is not the managed Ollama GPU service image. If asked to pull a managed model, stop and confirm the local provider. Some Docker stores lose repository digest references on import, and the gateway may request additional images or a registry check. Do not bypass checks. Verify the plan resolves local images, then use the release's documented plan/apply flow in a fresh private state directory with team approval. For the full test, ask OpenClaw to read one novel local record and perform one permitted local action. Show the resulting file or state change and a second run without duplicates.

Only stop services you started. Follow Dell's cleanup instructions and remove your team's private state from the loaner before returning it. Do not leave tokens, shell history containing secrets, or personal account sessions.

## Inventory and provenance

- Gemma 4 12B, Linux GGUF Q4_K_M, ID 6114515d63c1, about 8.0 GB. First choice to test: [Ollama model card](https://ollama.com/library/gemma4:12b). Different from a Mac MLX cache with the same tag.
- Granite 4 Micro, ID 89962fcc7523, about 2.1 GB. Use for startup checks, not unattended decisions: [Ollama model card](https://ollama.com/library/granite4:micro). Both model manifests reference license blobs. Keep them intact and review terms before sharing.
- Ollama 0.40.25 and Node 22 Alpine in the inference archive. [Ollama Docker](https://docs.ollama.com/docker) · [local-only mode](https://docs.ollama.com/faq) · [Node container](https://hub.docker.com/_/node).
- Linux ARM64 CLI bundle plus separate OpenClaw and Ollama proxy images from [NVIDIA NemoClaw v0.1.2](https://github.com/NVIDIA/NemoClaw/releases/tag/v0.1.2). OpenShell gateway, supervisor and sandbox use the digests pinned in that CLI. Selected [release documentation](https://github.com/NVIDIA/NemoClaw/tree/v0.1.2/docs) is included under reference; some cross-links require the rest of the repo. [Inference reference](https://docs.nvidia.com/nemoclaw/v1/inference) · [prerequisites](https://docs.nvidia.com/nemoclaw/v1/prerequisites).
- Two fictional business datasets with notes in data/README.md. No API, online database or external embedding service is needed to read them.

## Deadline card

08:30 doors and teams. 09:30 roster lock. 10:00 start. By 11:00 prove an agent tool runs on the GB10. By 13:00 finish one case. By 15:00 show a duplicate, a contradiction and a restart. At 16:00 stop adding features. At 16:30 capture a walkthrough under three minutes. Target 17:15 for upload and feedback. Confirm working GB10 demo, public repository link for prize eligibility, video, writeup and NVIDIA feedback form before 18:00. At 18:30 the top eight present.

The [organizer's rules and FAQ](https://builderbase.com/event/dell-x-nvidia-ai-hackathon-miami?referrer=luma) name Slack, Discord or Telegram but also prohibit external APIs at runtime. Clarify this before using a live channel. Keep a local demonstration available and do not assume a simulated channel qualifies. Arrange separate connectivity for submission.
