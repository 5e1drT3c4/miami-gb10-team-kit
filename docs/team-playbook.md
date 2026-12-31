# One GB10, multiple developers

[Team guide](../README.md) · [Confirm permissions](rules.md) · [GB10 console checks](field-guide.md) · [Demo checklist](demo.md)

**Keep the working project on the GB10.** If authorized, teammates use laptop displays and keyboards to edit separate directories there. GitHub tracks the competition source and hosts the submission, but it should not be needed to run the product.

## Pick the collaboration mode

| What the organizer permits | How we work |
|---|---|
| Several remote sessions | Use approved SSH access. Open one working directory per developer on the Dell. Separate accounts should normally use separate clones with an approved shared Git remote. |
| One console, no SSH | Rotate the driver. In parallel, teammates map the workflow, label synthetic cases, review outputs, prepare the pitch and track risks. Keep substantive implementation on the box. |
| Explicit laptop development permission | Use short branches, integrate frequently on the GB10, and verify every submitted path there. Laptop development permission does not itself authorize cloud coding tools. |
| Venue internet goes down | Commit and integrate locally. Keep the most recent passing commit available. Push when connectivity returns, well before the submission deadline. Do not change the network without approval. |

For approved access, see [NVIDIA Sync](https://docs.nvidia.com/dgx/dgx-spark/nvidia-sync.html) and [VS Code Remote SSH](https://code.visualstudio.com/docs/remote/ssh). VS Code can require a server installation on the host. Have a terminal editor ready if installation or downloads are unavailable. Do not expose the model endpoint to the venue network or share private credentials.

## Divide the work

| Owner | Responsibility | First handoff |
|---|---|---|
| Integration | Confirm rules, create the empty entry repo, own the model server, review merges and protect the demo | One local model response and a shared input/output example |
| Agent | Connect OpenClaw's tools inside OpenShell using the permitted NemoClaw configuration | One local action that survives a restart |
| Interface | Make the action and evidence understandable | Restricted review view and minimal general alert |
| Evaluation | Define the disclosure policy, label unseen examples and measure task success | One valid case, one ambiguous case, one duplicate |
| Optional fifth | Own environment recovery, timing, recording and submission checks | A clean restart plus a short recorded walkthrough |

Two people: pair integration with agent work and interface with evaluation. Three: combine interface and demo, keep one person on the runtime, and assign evaluation to the integration lead. Four: take one primary role each. Agree on who has final merge authority.

## At the start of the build window

1. Create a **new empty repository**, not a fork or template of these notes. Start on the assigned GB10. Agree on what to declare as prior materials.
2. Pick a real user, one triggering event, one measurable result and one prohibited action. Let each teammate describe the expected outcome for the same synthetic input.
3. Write the interface agreement on site: input ID, required fields, output status, permitted audience, failure path and replay behavior. Assign ownership of overlapping files. The lead owns shared configuration and dependencies.
4. Give each person a small branch and an observable completion check. Keep a board with Ready, Building, Review, Verified on GB10 and Blocked. If offline, use a sheet of paper. Limit work in progress to one card per person.

### Worktrees for one approved local workspace

After the initial commit exists on main, the lead can use [Git worktrees](https://git-scm.com/docs/git-worktree) to keep separate branches checked out at once. These commands are examples for the **new entry**, never for the prep repository. Only use them in an organizer-approved shared workspace. Worktrees share repository metadata; they do not grant permissions or isolate users.

~~~sh
# From the root of the new project on the GB10, after the first commit:
git worktree add -b feat/agent ../team-agent main
git worktree add -b feat/interface ../team-interface main
git worktree add -b test/evaluation ../team-evaluation main
git worktree list
~~~

Each teammate edits and commits only in the assigned directory. Do not switch someone else's branch. Use separate temporary output paths and ports. Keep model files and datasets outside Git. If the team uses separate clones, do not use the worktree commands across user accounts.

## Integration rhythm

- **Every 30 to 45 minutes:** show a running change. Review its diff, run relevant checks and merge into main only with the lead's approval. Retest the complete path on the GB10; note the passing commit ID.
- **One model server:** the runtime owner coordinates loads, context budgets and benchmarks. Do not let parallel coding sessions change the model or consume the GPU during timing runs. If coding assistants are approved, use only the permitted inference path.
- **No internet:** Git works locally. If policy permits moving committed changes between disconnected clones, [Git bundles](https://git-scm.com/docs/git-bundle) are a fallback. Review the commits and do not transfer private data.
- **No working remote editor:** switch to the console plan immediately. Do not spend the first hour troubleshooting collaboration tools.
- **At 16:00:** freeze features, rehearse an unseen event and a replay, then follow the [submission checklist](demo.md). Keep the public entry limited to reviewed code, instructions and cleared examples.
