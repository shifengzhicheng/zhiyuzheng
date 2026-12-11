---
layout: page
title: OpenROAD-Research
description: An open research environment for physical-design algorithms, tool-level experimentation, and native 3D implementation.
importance: 4
category: research
github: https://github.com/ieee-ceda-datc/OpenROAD-Research
---

**[OpenROAD-Research](https://github.com/ieee-ceda-datc/OpenROAD-Research)** is a collaborative research codebase built around OpenROAD. Whereas OpenROAD-flow-scripts orchestrates an implementation run, this repository concerns the optimization engines themselves: the database, placement and partitioning algorithms, clocking, routing, and related analysis interfaces.

Its goal is to maintain accessible implementations of academic algorithms, including alternative heuristics and experimental modules that may not yet meet the requirements of the production OpenROAD release. This gives researchers a common codebase for examining algorithms, extending individual components, and comparing their behavior with established baselines.

## Research directions

- **Placement and partitioning:** alternative optimization strategies, including research detailed-placement and chiplet-partitioning modules.
- **Native 3D physical design:** methods that explicitly represent tier-level geometry and vertical interconnects. TaiWei's public integration work explores 3D-aware synthesis, detailed placement, and clock-tree synthesis; other 3D engines are discussed in our ICCAD 2026 invited paper.
- **ML-assisted and accelerated algorithms:** a research environment for exploring machine-learning guidance, GPU acceleration, and source-level algorithm development.

## My contributions

My work focuses on the engine-side changes needed to make 3D flows function reliably, including tier-aware handling of inactive instances in placement checks, connectivity-preserving cross-tier operations, power-network integration, and [adding research DPO and chiplet-partitioning modules back into the tool integration](https://github.com/ieee-ceda-datc/OpenROAD-Research/commit/5a65f91bb).

I evaluate these changes in the context of [ORFS-Research]({{ '/projects/3_orfs-research/' | relative_url }}) and [TaiWei-Pin-3D]({{ '/projects/2_taiwei-pin-3d/' | relative_url }}), where the same flow can exercise the downstream design stages. My related work on [Agentic OpenROAD]({{ '/projects/7_agentic-openroad/' | relative_url }}) investigates how agents can explore the implementation of physical-design algorithms at the source-code level.

## Code and related research

- [GitHub repository](https://github.com/ieee-ceda-datc/OpenROAD-Research) · [Upstream OpenROAD](https://github.com/The-OpenROAD-Project/OpenROAD)
- [ICCAD 2026 — Toward Unified Open-source Implementation Platforms for 3D Integration Paradigms]({{ '/publications/' | relative_url }}#hammad2026unified3d)
- [MLCAD 2026 — Protected White-Box DSE for Open-Source EDA]({{ '/publications/' | relative_url }}#zheng2026reviewdse)
