<h1 align="center">JILCFA</h1>
<p align="center"><b>Fault-adaptive locomotion for a simulated Unitree A1 quadruped</b></p>

<p align="center">
  <img alt="paper: manuscript in preparation" src="https://img.shields.io/badge/paper-manuscript%20in%20preparation-lightgrey">
  <img alt="code and models: released upon acceptance" src="https://img.shields.io/badge/code%20%26%20models-released%20upon%20acceptance-lightgrey">
  <a href="https://berkaygurkan.github.io/JILCFA/"><img alt="project page" src="https://img.shields.io/badge/project-page-blue"></a>
</p>

> **Code and models will be released upon acceptance.** This repository currently holds the project description and project page only. Results will be added once the scientific evaluation is complete.

JILCFA is a simulation study of joint-fault adaptation for a Unitree A1 quadruped in Isaac Lab. A velocity- and yaw-tracking policy is hit by a sudden joint fault, either a joint lock (`LOCK`) or a loss of actuator torque (`ZERO_TORQUE`). Four policy families are compared: a healthy-trained policy (M0), the same policy fine-tuned under faults (M1), M1 with an additional 12-D fault-mask input (M2), and a policy conditioned on an 8-D learned latent of the fault (M3). Every comparison is repeated under four observation conditions (O-R0, O-R1, O-A, O-B) that remove contact and/or base linear-velocity information. All experiments are in simulation; no real-robot claim is made.

**Project page:** https://berkaygurkan.github.io/JILCFA/

## Study design

| Condition | Contact observation | Base linear velocity |
|---|---|---|
| O-R0 | live | live |
| O-R1 | zeroed | live |
| O-A | live | zeroed |
| O-B | zeroed | zeroed |

Methods are compared in matched evaluation on identical fault scenarios, separately for each training seed and fault physics. The unit of replication across seeds is the independent training seed.

## Status

| Item | Status |
|---|---|
| Paper | Manuscript in Preparation |
| Code | Released upon acceptance |
| Trained models | Released upon acceptance |
| Results | Added after the scientific evaluation is complete |
| Project page | Available (`docs/`) |

## License

To be announced.
