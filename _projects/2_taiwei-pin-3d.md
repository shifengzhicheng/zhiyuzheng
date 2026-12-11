---
layout: page
title: TaiWei-Pin-3D
description: An end-to-end face-to-face 3D physical-design evaluation flow using OpenROAD-Research or Cadence tools.
importance: 2
category: research
github: https://github.com/CODA-Team/TaiWei-Pin-3D
---

**[TaiWei-Pin-3D](https://github.com/CODA-Team/TaiWei-Pin-3D)** (also called Taiwei-3D-Eval) provides a reproducible RTL-to-GDS evaluation flow for two-tier face-to-face (F2F) 3D ICs. Its purpose is to let researchers integrate and evaluate new 3D algorithms in a complete physical-design flow, rather than measure only an isolated placement or routing stage.

The flow builds on the Pin-3D methodology. It represents the two dies using an extended routing-layer stack and tier-specific library views, allowing mature 2D engines to operate on a 3D design. The repository provides both an OpenROAD-based flow and a Cadence-based flow using Genus and Innovus.

## Technology enablement

- **Hybrid bonding:** hybrid bonding terminals (HBTs) are represented by a dedicated via/cut layer linking the tier-local metal stacks.
- **Tier-specific physical libraries:** corresponding upper-tier and bottom-tier cell masters describe the physical geometry on their own die. COVER views allow an inactive tier to be excluded from local physical optimization while maintaining logical connectivity.
- **Homogeneous and heterogeneous stacks:** public research enablements are derived from ASAP7 and Nangate45, including same-technology stacks and a mixed-technology stack with independent tier-level power delivery.

{% include figure.liquid path="assets/img/projects/pin3d-stack.png" alt="ASAP7 face-to-face metal stack, separate power networks, and tier-local LEF views" class="img-fluid rounded bg-white d-block mx-auto" avoid_scaling=true zoomable=true caption="Technology enablement for two face-to-face tiers, illustrating the hybrid-bonding layer and tier-specific library abstractions (source: project README)." %}

## Physical-design flow

The flow constructs a tier-aware floorplan and power network from a synthesized and partitioned design. It then alternates placement and legalization between the two tiers, constructs and refines the clock tree across tiers, routes signals through the combined metal stack, and performs extraction and timing evaluation.

One important detail is the distinction between a physical cross-tier net and a net with sinks on both tiers. Splitting mixed-fanout nets into more localized fanout branches can simplify subsequent optimization without eliminating the physical connection required between the dies. The flow records these quantities separately.

{% include figure.liquid path="assets/img/projects/pin3d-flow.png" alt="Pin-3D reference flow showing synthesis, tier partitioning, placement, clock-tree synthesis, routing, and RC extraction" class="img-fluid rounded bg-white d-block mx-auto" avoid_scaling=true zoomable=true caption="The Pin-3D reference flow and its use of existing implementation engines (source: project README)." %}

## Evaluation and my contributions

The public release contains representative designs such as GCD, AES, Ibex, JPEG, PicoRV32, TPU, and the Swerv wrapper, with the available technology/design combinations documented in the repository. Individual stages can be rerun from recorded handoffs, and final timing, wirelength, power, design-rule, and cross-tier metrics can be collected for comparisons.

I work on both the open-source and commercial flow adapters, including tier partition reuse, tier-view and netlist handling, staged clocking, and final evaluation. My public implementation work also includes [structured metric export](https://github.com/CODA-Team/TaiWei-Pin-3D/commit/1985cb352) and [RC calibration for the Nangate45 3D enablement](https://github.com/CODA-Team/TaiWei-Pin-3D/commit/92420e388).

{% include figure.liquid path="assets/img/projects/pin3d-final.png" alt="Final routed layout of a GCD case from the public TaiWei-Pin-3D example" class="img-fluid rounded d-block mx-auto" max-width="620px" avoid_scaling=true zoomable=true caption="An example final routed 3D layout from the repository's GCD demonstration." %}

## Code and documentation

- [GitHub repository](https://github.com/CODA-Team/TaiWei-Pin-3D)
- [Running and evaluating experiments](https://github.com/CODA-Team/TaiWei-Pin-3D/blob/main/test/README.md)
- [OpenROAD flow strategy](https://github.com/CODA-Team/TaiWei-Pin-3D/blob/main/DOC/openroad_3d_cooptimization_strategy.md) · [Cadence flow strategy](https://github.com/CODA-Team/TaiWei-Pin-3D/blob/main/DOC/cadence_3d_cooptimization_strategy.md)
- [ISPD 2026 — Toward Sustainable and Transparent Benchmarking for Academic Physical Design Research]({{ '/publications/' | relative_url }}#jiang2026benchmarking)
