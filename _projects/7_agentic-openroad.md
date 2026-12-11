---
layout: page
title: Agentic OpenROAD
description: LLM-assisted physical-design research, from flow parameter exploration to protected source-level optimization of EDA algorithms.
importance: 5
category: research
github: https://github.com/yuan-fd/ReviewDSE-Artifact-Evaluation
---

Agentic OpenROAD is my research direction on using language-model agents to analyze and optimize open-source physical design. I am particularly interested in how the search space changes when agents can inspect the source code of an EDA tool rather than only adjust its exposed parameters.

## Flow-level optimization

[TaiWei-flow-Agent](https://github.com/CODA-Team/TaiWei-flow-Agent), a collaborative project also known as A2-ORFO, extends the ORFS-Agent approach. The system combines feedback from physical-design runs with retrieval of domain knowledge and numerical search, such as Bayesian optimization. It explores constrained flow parameters against objectives including effective clock period and wirelength. My contributions include integrating its execution with the Pin-3D flow.

## Source-level exploration: ReviewDSE

My first-author work at MLCAD 2026, [From Tool Invocation to Source-Mechanism Exploration: Protected White-Box DSE for Open-Source EDA](https://arxiv.org/abs/2607.11294), asks whether an agent can improve the implementation of a physical-design optimization method itself.

ReviewDSE explores selected mechanisms in OpenROAD detailed placement. It first builds reusable method evidence and source-code starting points from calibration designs. In later searches, agents propose complete source candidates for a target design, and a protected evaluator records the quality of results (QoR), runtime, legality, and behavior across design stages. A review process uses this evidence to guide subsequent exploration.

{% include figure.liquid path="assets/img/projects/reviewdse-workflow.png" alt="ReviewDSE two-level workflow with calibration, source-start construction, target-specific exploration, protected evaluation, and review" class="img-fluid rounded bg-white d-block mx-auto" avoid_scaling=true zoomable=true caption="Overview of the two-level ReviewDSE research workflow (source: public artifact repository)." %}

Across nine detailed-placement target tasks, the paper reports an average reduction of 1.78% in final post-DPL half-perimeter wirelength (HPWL) under a 2× runtime constraint, compared with 0.38% for public-parameter Bayesian optimization. A runtime-aware selection retains a 1.68% average reduction at 1.11× runtime. These measurements concern the detailed-placement objective; the paper also evaluates downstream stage composability and cases involving hard cut-row legality constraints.

The accompanying artifact contains the pinned EDA toolchain, experiment configurations, source candidates, and reproduction workflows. It is the primary entry point for exploring and reproducing the published work.

## Related resources

- [ReviewDSE paper — MLCAD 2026](https://arxiv.org/abs/2607.11294) · [Publications entry]({{ '/publications/' | relative_url }}#zheng2026reviewdse)
- [ReviewDSE artifact and reproduction guide](https://github.com/yuan-fd/ReviewDSE-Artifact-Evaluation) · [Archived artifact on Zenodo](https://doi.org/10.5281/zenodo.21629308)
- [TaiWei-flow-Agent](https://github.com/CODA-Team/TaiWei-flow-Agent) · [ORFS-Research]({{ '/projects/3_orfs-research/' | relative_url }})
