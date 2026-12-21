# <img src="docs/assets/original.svg" width="40" alt=""> QuadFaultBench

**The Value of Fault Information in Reinforcement Learning-Based Fault-Tolerant Quadrupedal Locomotion**

[Berkay Gürkan](https://orcid.org/0000-0001-8445-5536)¹ · [Abdurrahman Yılmaz](https://orcid.org/0000-0001-8946-6664)² · [Muhammet Garip](https://orcid.org/0000-0001-6315-8540)¹

¹ Yildiz Technical University · ² Istanbul Technical University

[![Paper under review](docs/static/img/badge-status.svg)](https://berkaygurkan.github.io/QuadFaultBench/#release) [![Code to be released upon acceptance](docs/static/img/badge-code.svg)](#code-and-models) [![Project page](docs/static/img/badge-site.svg)](https://berkaygurkan.github.io/QuadFaultBench/)

**The manuscript is under review and has not yet been published.**

[Replay simulations](https://berkaygurkan.github.io/QuadFaultBench/#demos) · [Results](https://berkaygurkan.github.io/QuadFaultBench/#results) · [Contact](mailto:bgurkan@yildiz.edu.tr)

How much does knowing which joint failed help a quadruped follow a command? We study this question on a simulated Unitree A1 in Isaac Lab. Under **Lock**, the controller restricts the target angle with finite torque. Under **Zero Torque**, the actuator stops applying torque and the joint remains free to move.

[![Four policies in a simulated rear-left hip lock trial](docs/assets/poster/E.jpg)](https://berkaygurkan.github.io/QuadFaultBench/#demos)

*One illustrative episode. Top row, healthy and blind. Bottom row, fault mask and latent context. The interactive player offers 14 selected clips, per-policy zoom and up to two synchronized HUD measurements per policy.*

[Explore all 14 clips](https://berkaygurkan.github.io/QuadFaultBench/#demos) · Select a policy to enlarge it. Use **+ Add metric** to compare two measurements, or toggle **HUD** for an unobstructed view. The fault button replays the clip from one second before onset.

## Benchmark

We compare a healthy reference (M0), blind fault training (M1), two policies with privileged information (M2 and M3) and two students that estimate the privileged inputs from one second of observation history. Each combination of fault type, observation condition and training seed uses matched initial states, commands and scheduled fault onsets.

- 12 joints, 18 command combinations and five training seeds
- Four observation conditions varying foot contact and base velocity
- 6,048 Lock and 864 Zero Torque episodes per policy
- Single-joint failures on flat ground in simulation. No hardware trials.

## Selected draft results

With full observations, the fraction of scheduled episodes reaching 20 seconds increased from **53.9% to 98.3%** under Lock and **18.2% to 98.1%** under Zero Torque when comparing M0 with M1. M1 also received additional training updates.

| Policy | Post-onset yaw-rate RMSE (rad/s) | Positive mechanical power (W) |
| --- | ---: | ---: |
| M1 · Blind | 0.142 | 31.10 |
| M2 · Fault mask | 0.060 | 19.46 |
| M3 · Latent context | 0.061 | 19.90 |

Five-seed means under Zero Torque with full observations. Power measures positive mechanical joint work per second. The explicit-mask student tracked yaw rate more closely than M1 under Zero Torque in all four observation conditions. Both students performed worse than their teachers.

With full observations under Zero Torque, M2 and M3 reduced yaw-rate RMSE by 58% and 57%, respectively, compared with M1. They used 37% and 36% less positive mechanical power, respectively.

The blind policy trained under Zero Torque completed every fault-free episode but used 72% to 103% more positive mechanical power than M0 across the four observation conditions. Neither oracle policy showed this penalty.

## Code and models

**Code and models will be released upon acceptance.** For now, this repository hosts the project website and public demonstration media. The training and evaluation code, trained models, and complete underlying result data are not included. The following directories are reserved for the release:

| Part of the release | Directory |
| --- | --- |
| Isaac Lab task package | `isaaclab_task_package/` |
| Reference training, evaluation and analysis code | `reference/` |
| Installation and verification tools | `tools/` |
| Trained policies | `models/` |
| Result tables and figure data | `results/` |
| Dependency specifications | `requirements/` |
| Simulator-free tests | `tests/` |
| Checksums and source manifests | `provenance/` |

## Citation and license

A bibliographic citation will be added when publication details are available.

**License:** To be announced.
