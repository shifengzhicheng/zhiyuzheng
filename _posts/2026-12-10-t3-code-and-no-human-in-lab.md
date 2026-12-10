---
layout: post
title: "T3 Code and No Human In Lab"
date: 2026-12-10 00:00:00 +0800
description: "关于用 T3 Code 串联多 Agent 与跨设备工作流，以及对 No Human In Lab 的一些思考。"
tags:
  - ai-programming
  - research
  - workflow
  - reflection
published: true
---

前两个月开始引入多 Agent 工作流之后，我需要同时接入不同的 harness，还得在不同的设备上使用 AI Agent，不得不在各种端上分别登录 GPT、Claude、OpenCode、Antigravity、WorkBuddy。。。。看着都头疼。

Agent 之间的协作也一样麻烦：要么直接 call CLI，但我看不到子 Agent 会话里到底干了什么；要么跨服务器、跨软件，根本没办法指挥。我一度非常凌乱。

移动设备通信就更难管理了。我的手机连着多台设备，挂着多个 Agent，每天在不同的软件之间切来切去。四月份我还信誓旦旦地写着工位是枷锁，以为从此连做实验都没必要呆在工位了；结果真用起来才发现，手里的活全散在各个软件里，当初那个 No Human In Lab 的宏图大志，也因此一直没能实现。。。。

{% include figure.liquid loading="eager" path="assets/img/t3-code-no-human-in-lab-april.png" alt="四月关于科研工作流进展的记录截图" caption="四月份立下的 flag，当时真以为做实验已经不用呆在工位了" class="img-fluid rounded z-depth-1 d-block mx-auto" max-width="560px" zoomable=true %}

正好这个时候，我的朋友[彭则栋](https://zedongpeng.com)给我推荐了 T3 Code。它总算把这些 Agent 全都串起来了。

T3 Code 具体有哪些好处，官方介绍得比我清楚。我就直接讲讲，我是怎么用它搭起一套工位、服务器、PC 和手机互联协作的网络的。

T3 Code 很方便的一点是，设备上原本登录好的 CLI，它可以直接自动连上。我可以在同一个对话 session 里顺手切换不同的模型，也可以让 Agent 去调用其他模型的子 Agent；而且这些子 Agent 之间具体是怎么对话的，我全部都能看到。

{% include figure.liquid loading="eager" path="assets/img/t3-code-cross-model.jpg" alt="T3 Code 同一会话内的跨模型上下文交接" caption="同一个对话里可以直接跨模型交接上下文" class="img-fluid rounded z-depth-1 d-block mx-auto" max-width="520px" zoomable=true %}

不过如果只有这一点，顶多算是把不同家的模型放到了一起。更舒服的是，它把跨设备互联也做通了。我再也不用跑到手机上重新登录一遍 Codex、Antigravity、Claude。。。（又来一遍）直接通过 T3 Code 就能连回工位上的电脑，而且对话界面和调度方式，和我在工位上看到的一模一样。

{% include figure.liquid loading="eager" path="assets/img/t3-code-cross-device.jpg" alt="T3 Code 跨设备管理不同电脑上的会话" caption="在手机上统一查看和调度不同设备上的会话" class="img-fluid rounded z-depth-1 d-block mx-auto" max-width="560px" zoomable=true %}

它的 T3 Connect 功能确实太好用了，3 个 link 刚好够我用，简直恰到好处。当然，不用 T3 Connect 也可以使用 Tailscale 来给自己的设备建立起连接。

聊完工具和方法，来说说 No Human In Lab 吧。字面意思，
实验室已经没有人类了。是的，对于计算机科研来说，或许就是这样吧。

近来我时常觉得，智力本身正在迅速贬值。那些以前需要花很多年去学习和练习的能力，写代码、查文献、跑分析，AI 都能以更快更稳的方式完成。
以前总有人说，AI 淘汰的只是不会使用 AI 的人，可真把这套多 Agent 工作流搭起来之后，反而很难不问一句：即便是现在站在前面调度 AI 的我们，又真的不可替代吗？

只从效率和结果来看，AI 几乎注定无往不胜。
既然如此，我们学计算机的科研人员，或许真的应该在让 Agent 写代码、推进项目之余，多过一点日子。
那些我们原本办不到的工作，如今都已经触手可及，或许我们终于可以松一口气——不必再假装自己是一个完美高效的工具，可以把重心分更多给生活、给自己。

AI 用久了，我偶尔会有一种割裂感：论文写得越来越长，实验跑得越来越快，却好像在对真实生活的感受上越来越迟钝了。
但在一切皆可被优化的世界里，人身上最珍贵的，可能恰恰是那些不必要、不够优化的部分。
AI 能帮我把代码改好、把实验跑通，却替不了现实中触手可及的温度，也替不了那些明知没什么效率、未必有回报，却依然愿意投入其中的瞬间。

这或许是 AI 能给我们的最好的一份礼物：它承担了赢的任务，而人终于可以稍微自由一点，去经历那些不一定要赢的事。

当然，冷静下来有时候也会想，说这些大概还是有点自我安慰的成分。在一切以效率为先的逻辑背后，我们究竟是被解放的人，还是正在被优化的人，其实谁也说不好。

但至少趁现在，趁工位暂时不再是枷锁。
我想找个时间去哪里逛逛，什么也不为了，就只是逛逛，就当满足一下我从来没来过的叛逆期。
