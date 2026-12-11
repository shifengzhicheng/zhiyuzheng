---
layout: page
title: projects
permalink: /projects/
description: Research and software projects in 3D IC implementation, open-source physical design, and AI for EDA.
nav: true
nav_order: 3
horizontal: true
---

<!-- pages/projects.md -->

My current projects focus on 3D IC implementation, reproducible physical-design flows, and agentic optimization of EDA algorithms. I also keep two earlier course projects in high-level synthesis and analog circuit simulation here. The project pages describe their technical scope, my contributions, and the associated code and publications.

<div class="projects">
{% assign sorted_projects = site.projects | sort: "importance" %}
  <div class="container">
    <div class="row row-cols-1 row-cols-md-2">
    {% for project in sorted_projects %}
      {% include projects_horizontal.liquid %}
    {% endfor %}
    </div>
  </div>
</div>
