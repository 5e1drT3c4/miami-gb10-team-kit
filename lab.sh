#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
img=ollama/ollama:0.40.25
nodeimg=node:22-alpine
base="${KIT_DIR:-}"
coach=(--rm --pull=never -v "$PWD/home:/lab:ro" -w /lab)
case "${1:-help}" in
  verify|inventory|toolchain|offline)
    if [[ "$base" != /* || ! -f "$base/CHECKSUMS.sha256" || ! -d "$base/model-kit/models" || ! -d "$base/packages" ]]; then
      echo "Separate offline kit needed. Set KIT_DIR to its absolute path. See docs/offline.md." >&2
      exit 1
    fi ;;
esac
case "${1:-help}" in
  check)
    docker run "${coach[@]}" --network none -v "$PWD/USB/data:/data:ro" "$nodeimg" node check.mjs
    docker run "${coach[@]}" --network none "$nodeimg" node coach.mjs selftest ;;
  quiz) docker run "${coach[@]}" -it --network none "$nodeimg" node coach.mjs "$@" ;;
  bench) docker run "${coach[@]}" -e COACH_DOCKER=1 "$nodeimg" node coach.mjs "$@" ;;
  repeat) docker run "${coach[@]}" -e COACH_DOCKER=1 -e RESTATE=1 "$nodeimg" node coach.mjs bench ;;
  verify) (cd "$base" && if command -v sha256sum >/dev/null; then sha256sum -c CHECKSUMS.sha256; else shasum -a 256 -c CHECKSUMS.sha256; fi) ;;
  toolchain)
    docker run --rm --network none --pull=never -v "$base/packages:/kits:ro" --entrypoint sh "$img" -ec '
      cd /tmp; tar -xzf /kits/nemoclaw-v0.1.2-linux_arm64.tar.gz
      cd dist/linux_arm64; bin/nemoclaw --version; libexec/openshell --version
      bin/nemoclaw onboard --help' ;;
  inventory|offline)
    id=$(docker run -d --rm --pull=never --network none --platform linux/arm64 \
      -e OLLAMA_MODELS=/models -e OLLAMA_HOST=127.0.0.1:11434 -e OLLAMA_NO_CLOUD=1 \
      -e OLLAMA_NOPRUNE=1 -e OLLAMA_NUM_PARALLEL=1 -v "$base/model-kit/models:/models:ro" "$img" serve)
    trap 'docker stop -t 2 "$id" >/dev/null 2>&1 || true' EXIT
    for n in {1..30}; do
      if docker exec "$id" ollama list >/dev/null 2>&1; then break; fi
      sleep 1
    done
    docker exec "$id" ollama list
    if [[ $1 == offline ]]; then
      docker run "${coach[@]}" --network "container:$id" "$nodeimg" node coach.mjs bench "${2:-granite4:micro}" "${3:-3}"
    fi ;;
  *) docker run "${coach[@]}" --network none "$nodeimg" node coach.mjs "$@" ;;
esac
