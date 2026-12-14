---
layout: page
title: ORFS-Research
description: OpenROAD-based flow infrastructure for integrating research tools, reproducible RTL-to-GDS experiments, and benchmark evaluation.
importance: 3
category: research
github: https://github.com/ieee-ceda-datc/ORFS-Research
---

**[ORFS-Research](https://github.com/ieee-ceda-datc/ORFS-Research)** extends OpenROAD-flow-scripts (ORFS) as a shared environment for academic physical-design research. It provides the flow infrastructure around the implementation engines: building the tools, organizing design and technology configurations, executing each design stage, and collecting experimental results.

For a new physical-design algorithm, an isolated metric improvement is often insufficient. A placement modification, for example, must also survive legalization, clocking, routing, and timing analysis. Keeping the surrounding flow consistent makes it possible to evaluate the actual downstream effect of different algorithms.

## Research infrastructure

- **Common flow and tool environment:** pin research versions of OpenROAD, synthesis tools, and technology enablements, and maintain the scripts that connect them.
- **3D and agentic flows:** the repository documents the Pin3DFlow and ORFS-Agent research components, providing infrastructure for new physical-design methods and flow-level parameter exploration.
- **Reproducible benchmarking:** maintain design configurations, stage checkpoints, and structured reports to support comparable experiments. Contributions go through regression checks and require Developer Certificate of Origin (DCO) sign-off.

{% include figure.liquid path="assets/img/projects/orfs-flow.png" alt="ORFS flow diagram with synthesis, floorplan, placement, clock-tree synthesis, routing, and finish stages, including sub-steps such as automatic partitioning, IO placement, PDN generation, resizing and buffering, and detailed placement" class="img-fluid rounded bg-white d-block mx-auto" zoomable=true caption="RTL-to-GDSII stages run by ORFS-Research: synthesis, floorplan, placement, clock-tree synthesis, routing, and finish, with automatic partitioning available in the floorplan stage (source: project documentation)." %}

The ISPD 2026 RosettaStone 2.0 work describes how this infrastructure supports comparable 2D and F2F 3D RTL-to-GDS reference flows, with stage-level logging and the METRICS2.1 convention used for quality-of-results (QoR) and runtime evaluation.

## My contributions

I contribute to integrating research tools and 3D flow scripts into ORFS-Research, including [the Yosys research tool submodule](https://github.com/ieee-ceda-datc/ORFS-Research/commit/807d9c86a) and the maintenance of OpenROAD integration, tier-aware operations, and flow compatibility. A major motivation for this work is to make 3D design experiments easier to reproduce and to allow new algorithms to be tested without rebuilding the experimental infrastructure for each project.

ORFS-Research is the **flow and evaluation layer**; [OpenROAD-Research]({{ '/projects/4_openroad-research/' | relative_url }}) provides the implementation engines and research algorithms that it executes.

## Code and related research

- [GitHub repository](https://github.com/ieee-ceda-datc/ORFS-Research)
- [Pin3DFlow](https://github.com/ieee-ceda-datc/ORFS-Research/tree/master/flow-Pin3D) · [ORFS-Agent](https://github.com/ieee-ceda-datc/ORFS-Research/tree/master/flow-Agent)
- [ISPD 2026 — RosettaStone 2.0 and reproducible physical-design benchmarking]({{ '/publications/' | relative_url }}#jiang2026benchmarking)
