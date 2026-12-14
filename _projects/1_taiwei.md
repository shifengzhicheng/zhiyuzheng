---
layout: page
title: TaiWei
description: A 3D IC research platform connecting system-technology co-optimization, physical implementation, and intelligent design automation.
importance: 1
category: research
github: https://github.com/CODA-Team/TaiWei
---

**[TaiWei (太维)](https://github.com/CODA-Team/TaiWei)** is a collaborative research platform for the physical implementation of three-dimensional integrated circuits (3D ICs). The project investigates how system-technology co-optimization (STCO) can connect technology enablement, physical-design algorithms, and design-flow optimization.

In a face-to-face (F2F) stacked IC, tier assignment affects the available cell libraries, placement regions, interconnect delay, and routing resources. Decisions that appear beneficial at one design stage can have adverse consequences later in the flow. TaiWei provides a shared implementation environment in which new 3D-aware algorithms can be evaluated against realistic downstream stages.

## Platform architecture

The platform is organized around three research directions:

- **Technology enablement and STCO:** providing tier-specific technology and cell-library abstractions, hybrid-bonding interconnect models, and design foundations that account for physical implementation constraints.
- **Physical-design engines:** integrating synthesis, tier partitioning, placement, clock-tree synthesis, routing, and extraction, with a path toward native 3D optimization.
- **Intelligent flow control:** using design reports and structured metrics as feedback for agent-assisted analysis, parameter exploration, and optimization.

{% include figure.liquid path="assets/img/projects/taiwei-architecture.png" alt="TaiWei research platform architecture connecting technology enablement, 3D implementation, and intelligent control" class="img-fluid rounded bg-white d-block mx-auto" zoomable=true caption="The TaiWei platform architecture, from the public project README. The three parts represent the broader research program and its integration goals." %}

## Public implementation

The TaiWei repository brings together several complementary projects:

- [TaiWei-Pin-3D]({{ '/projects/2_taiwei-pin-3d/' | relative_url }}): an end-to-end F2F evaluation flow that adapts existing 2D physical-design engines to three-dimensional designs.
- [ORFS-Research]({{ '/projects/3_orfs-research/' | relative_url }}) and [OpenROAD-Research]({{ '/projects/4_openroad-research/' | relative_url }}): the flow and algorithm development infrastructure.
- [TaiWei-flow-Agent](https://github.com/CODA-Team/TaiWei-flow-Agent): the optional agent-based flow optimization component.

The current public integration branch (`integration/2610`) also brings coarse-grained 3D synthesis, true-3D detailed placement, and true-3D clock-tree synthesis into the integration effort. These stages use pinned research tool versions and opt-in flow targets; the 3D-Syn synthesis path additionally requires Cadence Genus.

## My contributions

My work on TaiWei focuses on the 3D backend, including tier-aware flow integration, stage interfaces, tool compatibility, evaluation, and the connection between research algorithms and complete implementation runs.

## Code and related research

- [GitHub repository](https://github.com/CODA-Team/TaiWei) · [Quick-start guide](https://github.com/CODA-Team/TaiWei/blob/main/DOC/TaiWei-QuickStart.md) · [True-3D integration branch](https://github.com/CODA-Team/TaiWei/tree/integration/2610)
- [ICCAD 2026 — Toward Unified Open-source Implementation Platforms for 3D Integration Paradigms]({{ '/publications/' | relative_url }}#hammad2026unified3d)
- [ASP-DAC 2027 — 3D-Syn: 3D-aware Synthesis Flow for Heterogeneous LogicFolding 3D ICs]({{ '/publications/' | relative_url }}#yang2027threedsyn)
