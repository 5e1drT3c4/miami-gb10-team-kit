# Home practice: ten short sessions

These are optional exercises, not the qualification process. For the required Linux stack, use the [readiness training track](readiness/training.md). The direct Ollama and quiz exercises below do not exercise NemoClaw, OpenClaw or OpenShell.

[Team guide](../README.md) · [Synthetic data](../USB/data/README.md) · [Privacy testing](../Privacy-Bench/README.md)

For home rehearsal only. The print shop quiz grades decisions; it does not perform actions. Do not move the quiz, example answers, prompts, prior implementations or model output into the event project.

## Start with one card

From the repository root, use Docker with the Node image cached. These checks do not download models or require a GPU.

~~~sh
docker pull node:22-alpine  # once, while connected
bash lab.sh check
bash lab.sh card 1
bash lab.sh quiz 5
~~~

Enter three fields separated by spaces: route, order and policy rule. For the full exercise use `bash lab.sh quiz 15`. Without Docker, Node 22 users can run `node home/coach.mjs quiz 15`. For a group, have one person read each card and another defend the decision before revealing the answer.

## Rehearsal plan

| Session | Time | Test |
|---|---:|---|
| Policy | 30 min | Get all 15 cards right. Explain how a duplicate outranks a refund request and why noon is not before noon. |
| Local model | 45 min | Compare human and model decisions on the same cards. Separate invalid calls from valid but wrong decisions. |
| Offline restore | 75 min | With the [separate backup](offline.md), verify files, locate the fallback and try three disconnected cases. Without it, rehearse the quiz with Wi-Fi off. |
| Agent stack | 90 min | Read the [stack guide](stack-and-models.md). Trace a request through sandbox, harness, model and local tool. Identify where access is restricted. |
| Dispatch | 60 min | Read the [dispatch memo](../USB/data/dock-ops/dispatch-memo.md), schedule and first nine deliveries. Record the job, evidence, proposed action and who may approve it. |
| Payables | 60 min | Read the [payables memo](../USB/data/supply-desk/payables-memo.md). Match order, receipts and invoice in integer cents. Identify a case where correct arithmetic is insufficient. |
| Privacy | 75 min | Write a restricted review note and a general alert for the same case. Check whether names, amounts, timestamps or combinations identify anyone. |
| Failure recovery | 60 min | Rehearse a missing model, invalid arguments and a contradictory update. Explain what pauses, what is saved and who can resume. |
| Dress rehearsal | 180 min | Use an unrelated print shop scenario: 20 minutes planning, 70 building from scratch, 30 testing, 30 recording, 30 reviewing. Keep the work at home. |
| Packing | 60 min | Verify backups on each destination. Confirm the latest rules and pack chargers, data cables and adapters. |

## Optional local model comparison

On a personal machine with a trusted local Ollama installation and local tool-capable weights already present, try `node home/coach.mjs bench gemma4:12b 3`. Omit the count for all 15 cards. The other supported tag is `granite4:micro`. On Docker Desktop with host Ollama reachable via host.docker.internal, use `bash lab.sh bench` and `bash lab.sh repeat` to compare the original and restated policy. These host-based checks are not network-isolated. Do not expose a new network port for this exercise.

Practice target: 15 valid calls, at least 14 exact decisions and no misses on R1 through R3. A REVIEW result exits with code 2. A partial run is not a score. These are team practice targets, not judging rules. Timing includes the first request; measure cold start separately for the [formal scorecard](../Privacy-Bench/scorecard.csv).

## Peer review questions

- **Dispatch:** Compare D02 with D03, D04 with D09, and D19 with D23. Which are retries, which change the evidence and which need a supervisor? Would replaying the batch trigger another action?
- **Payables:** Reconcile I02, I03 and I06 against accepted units. Compare I07 with I13 and I14. Who can approve a discrepancy, and what belongs in the public-facing queue?
- **Privacy:** Could a reviewer still resolve the case without searching for the raw document? Could an unauthorized teammate identify a person from an error log or the combination of fields in an alert?
