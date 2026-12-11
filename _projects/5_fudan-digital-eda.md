---
layout: page
title: Fudan_Digital_EDA
description: A C++ high-level synthesis course project translating a restricted intermediate representation into Verilog RTL.
importance: 6
category: coursework
github: https://github.com/shifengzhicheng/Fudan_Digital_EDA
---

**[Fudan_Digital_EDA](https://github.com/shifengzhicheng/Fudan_Digital_EDA)** is a team project from my undergraduate digital EDA course at Fudan University. We implemented a small high-level synthesis (HLS) tool in C++ that translates a restricted intermediate representation (IR), based on static single assignment (SSA), into RTL. The supported language includes integer arithmetic, branches, phi operations, and array memory accesses.

## Implementation

The tool makes the principal steps of high-level synthesis explicit:

1. Parse the input IR and construct control-flow graphs (CFGs) and data-flow graphs (DFGs).
2. Schedule operations within each basic block using ASAP (as soon as possible), ALAP (as late as possible), and resource-constrained list scheduling.
3. Allocate registers using variable lifetimes and the left-edge algorithm, and bind arithmetic operations to shared hardware resources using matching.
4. Synthesize the control logic and finite-state machine, then emit Verilog modules with memory interfaces for array inputs.

My contributions were the top-level HLS architecture and shared interfaces, CFG and DFG construction, and the portions of RTL generation corresponding to module structure and state-machine transitions. I also prepared test cases used to check the generated hardware. The original parser was provided as part of the course; this project is not a general-purpose LLVM or C frontend.

## Example

The repository contains IR inputs, generated Verilog, and testbenches for dot-product, GCD, and summation examples. We used RTL simulation to check functional results and compared behavior against Vivado HLS, while recognizing that two implementations may have different cycle schedules.

{% include figure.liquid path="assets/img/projects/digital-hls-gcd-waveform.png" alt="GCD RTL simulation with inputs 24 and 56, returning 8, and internal register and state-machine signals" class="img-fluid rounded bg-white d-block mx-auto" avoid_scaling=true zoomable=true caption="RTL simulation of the generated GCD circuit: inputs 24 and 56 produce the expected result 8 (source: project documentation)." %}

**Code and examples:** [GitHub repository](https://github.com/shifengzhicheng/Fudan_Digital_EDA) · [Testbench and generated RTL files](https://github.com/shifengzhicheng/Fudan_Digital_EDA/tree/main/testfile)
