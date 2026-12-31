# Working agreement for the preparation repository

Read [the restart brief](docs/readiness/handoff.md), [rules](docs/rules.md) and [team playbook](docs/team-playbook.md) before changing this kit. The target is the January 10, 2027 Dell × NVIDIA Miami event. This public repository is a training resource, never the competition entry.

- **Reproduce the event stack.** Linux ARM64, local inference through NemoClaw, OpenShell and OpenClaw. Use a Linux Docker environment where viable. Run the deployment client and agent path in Linux, not through native macOS services. Do not introduce another coding harness, orchestrator or multi-agent platform.
- **Prepare and teach.** Build generic home-only test materials using unrelated synthetic exercises. Explain what each check proves, what failure looks like and how to recover. Keep competition-specific prompts, skills, workflow code, UI, permissions and filled specifications for the on-site build.
- **Protect the host.** Keep changes project-scoped. Do not install host packages, share the Docker socket with an agent, enable privileged containers, alter host networking, replace existing tags or stop unrelated services. If Linux VM access, GPU hardware, extra privileges, large new downloads or paid infrastructure are needed, describe the blocker and obtain approval. Never silently substitute a remote model.
- **Protect the repository.** No private project details, correspondence, personal paths, weights, archives, real identifiers, raw logs, model answers, local state, deployment IDs or credentials in Git. Use ignored local scratch space. The portable kit is a separate read-only input. Review provenance, licenses and redistribution terms.
- **Report evidence.** Separate component checks, full Linux rehearsals and actual GB10 results. Mark blocked work explicitly. Only record an observed pass with the exact conditions. Use [the evidence template](docs/readiness/evidence.md).
- **Change control.** Check branch, status and existing work first. For future changes use a feature branch, present the diff and test results for review, and leave publication, merges and releases to the owner unless specifically authorized.

Run `bash lab.sh check` with the cached Node image and inspect local Markdown links before handing off changes. This command checks synthetic fixtures and the quiz grader only.
