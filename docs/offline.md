# What travels separately

[Team guide](../README.md) · [Restore on the GB10](field-guide.md) · [Capacity planning](stack-and-models.md)

| Item | In GitHub? | Purpose |
|---|---|---|
| Team notes, practice quiz and two fictional datasets | Yes | Read and rehearse before the event. No production data. |
| [Baseline manifest](usb-baseline.sha256) | Yes, hashes only | Compare a copy of the December 30 offline kit. It covers the original drive files, not the edited GitHub guides. |
| Full USB backup | No | About 13.86 GB across 55 listed files: model files, runtime images, release bundle, selected docs, field guide and data. |
| [Privacy evaluation](../Privacy-Bench/README.md) | Protocol only, plus SQL, license and scorecard | Rebuild separately at home; isolate labels from the agent. |
| Larger model candidates | No | Research options, not included in the baseline. Verify before depending on them. |

## Night before

1. Download the [guide ZIP](https://github.com/5e1drT3c4/miami-gb10-team-kit/archive/refs/heads/main.zip) on each laptop. Open the playbook without Wi-Fi. Choose one person to carry a complete, verified USB backup and a second copy if available.
2. Confirm the drive supports the largest file, that cables carry data and that files can be read back. Keep home practice separate from approved event materials. Do not bring a previous entry or solution.
3. Verify the drive on the destination, not just the original. In Bash, from this repo, set the absolute path to the folder containing the drive's own CHECKSUMS.sha256:

~~~sh
export KIT_DIR="/replace/with/actual/kit/root"
# For the original December 30 snapshot, both commands should succeed.
cmp docs/usb-baseline.sha256 "$KIT_DIR/CHECKSUMS.sha256" && bash lab.sh verify
~~~

If the manifest differs, identify why before trusting the drive. If the kit was intentionally updated, verify against its new trusted manifest. Checksums detect copy errors, not whether a package is safe or approved. Do not load untrusted packages.

## Optional home checks with the full kit

The public clone alone cannot run these commands. Use a Linux ARM64 Docker environment with the correct local images cached. The baseline uses Ollama 0.40.25 and Node 22 Alpine. See [archive loading instructions](field-guide.md) first if needed. Do not replace an existing tag.

~~~sh
bash lab.sh inventory
bash lab.sh toolchain
bash lab.sh offline granite4:micro 3
~~~

The first command lists models in an isolated container. The second checks the packaged CLI versions, not a deployment. The third tries three short synthetic tool-call exercises on CPU without external networking. Slow or incorrect replies are possible. None proves that the GB10 GPU, agent permissions or full stack works.

## At the venue

Prefer the installed stack. Ask before mounting removable media, loading images or starting a service. Use only approved data, packages and reference materials. Never give the agent access to the entire USB drive. A local Git repository can work through a Wi-Fi outage, but uploads still require a connection. Confirm the submission path early.
