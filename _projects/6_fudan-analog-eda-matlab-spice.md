---
layout: page
title: FUDAN_ANALOG_EDA_MATLAB_SPICE
description: A MATLAB circuit-simulation course project implementing modified nodal analysis, time- and frequency-domain solvers, and periodic steady-state analysis.
importance: 7
category: coursework
github: https://github.com/shifengzhicheng/FUDAN_ANALOG_EDA_MATLAB_SPICE
---

**[FUDAN_ANALOG_EDA_MATLAB_SPICE](https://github.com/shifengzhicheng/FUDAN_ANALOG_EDA_MATLAB_SPICE)** is a team project from my undergraduate analog EDA course at Fudan University. We built a SPICE-like circuit simulator in MATLAB, beginning with a netlist and implementing the numerical steps required to obtain node voltages and device terminal currents.

## Simulation methods

The project supports resistors, capacitors, inductors, sources, and simplified MOSFET, diode, and bipolar-transistor models. It implements:

- **DC operating points and sweeps:** modified nodal analysis (MNA) with Newton–Raphson iteration for nonlinear devices and reusable matrix terms.
- **AC analysis:** small-signal linearization about the operating point and complex-valued matrix evaluation across frequency.
- **Transient analysis:** time discretization and repeated circuit solves, including implementations based on the trapezoidal rule and backward Euler.
- **Pole-zero and periodic steady-state analysis:** pole-zero computation and a shooting method for estimating periodic steady-state responses.

I implemented the netlist parser, designed the top-level simulation interfaces, contributed the MNA matrix construction, and developed the AC analysis, shooting method, and voltage/current output modules. Other members of our team worked on device modeling, DC and transient solvers, linear algebra, verification, and the MATLAB app interface.

## Validation against HSPICE

The documentation includes comparisons with HSPICE for representative amplifiers, buffers, and other test circuits. A useful example is the AC analysis of a single-transistor circuit: when differences in parasitic-device models produced different responses, we exported the simulator's linearized RC network and evaluated that same network in HSPICE. The comparison helps distinguish numerical solver behavior from differences in the underlying compact model.

<div class="row">
  <div class="col-md-6">
    {% include figure.liquid path="assets/img/projects/analog-spice-ac.png" alt="Magnitude response of node 32 computed by the MATLAB-based simulator" class="img-fluid rounded bg-white d-block mx-auto" avoid_scaling=true zoomable=true caption="Our simulator: AC magnitude at node 32." %}
  </div>
  <div class="col-md-6">
    {% include figure.liquid path="assets/img/projects/analog-spice-ac-hspice.png" alt="HSPICE magnitude response of node 32 for the corresponding linearized RC network" class="img-fluid rounded bg-white d-block mx-auto" avoid_scaling=true zoomable=true caption="HSPICE: the corresponding linearized RC circuit." %}
  </div>
</div>

The simulator is an educational implementation with a deliberately limited model set. The repository documents its numerical methods, test cases, and differences from HSPICE.

**Code and examples:** [GitHub repository](https://github.com/shifengzhicheng/FUDAN_ANALOG_EDA_MATLAB_SPICE) · [Notes on sensitivity analysis in analog circuits]({{ '/blog/2025/sensitivity-analysis-for-circuit-models/' | relative_url }})
