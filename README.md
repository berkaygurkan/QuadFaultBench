# JILCFA

**Fault-adaptive locomotion for a simulated quadruped**

![Manuscript in Preparation](docs/static/img/badge-status.svg) [![Visit the project website](docs/static/img/badge-site.svg)](https://berkaygurkan.github.io/JILCFA/)

How does a quadruped follow a motion command when one of its joints fails? JILCFA studies this question in Isaac Lab using reinforcement learning and a simulated Unitree A1.

![Conceptual illustration of a quadruped with one joint highlighted.](docs/static/img/jilcfa-teaser.svg)

*Study schematic. The highlighted joint illustrates the location of a possible fault; the figure does not show an experimental outcome.*

## Research overview

The study compares policies trained for healthy locomotion with policies trained to encounter faults. It asks how fault exposure during training and the information available to the policy affect velocity and yaw tracking.

Two failure models distinguish restricted joint motion from loss of actuation. In the **joint-lock** condition, the motion of the affected joint is constrained. In the **zero-torque** condition, the actuator no longer applies active torque; the joint can still move. The study evaluates these conditions in simulation. It does not report hardware validation.

## Code and models

**Code and models will be released upon acceptance.** For now, this repository hosts the project website and public demonstration media. The training and evaluation code, trained models, and underlying result data are not included. The following directories are reserved for the release:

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

## Results and demonstrations

The [project website](https://berkaygurkan.github.io/JILCFA/) shows selected figures and videos from simulation, including a side-by-side comparison of locomotion policies. These examples illustrate behavior in specific test scenarios; they are not hardware trials.

## Citation and license

A bibliographic citation will be added when publication details are available.

**License:** To be announced.
