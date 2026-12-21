---
layout: post
title: "实验室已经没有人类了"
date: 2026-12-10 00:00:00 +0800
last_modified_at: 2026-12-21 19:10:00 +0800
description: "用 T3 Code 串联多 Agent 与跨设备工作流"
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

---

## 2026 年 12 月 21 日更新

写完这篇博客没几天，我又折腾了一下这几台电脑的互联。

说起来有点奇怪，我一直在想办法让自己不用呆在工位上，倒是恨不得在每台电脑上都安排一个 Agent 呆着。。。。

其实让 MacBook 上的 Agent 远程连到服务器上去跑实验，当然也可以。那我为什么还要在服务器上单独放一个 Agent 呢？

几台机器的硬件配置差得挺多，能干的事情自然也不太一样。我可以抱着 MacBook Air 到处逛，但总不能指望它陪我一边逛一边跑几十组实验。反过来，实验室的服务器虽然配置好得多，毕竟也不是我一个人在用。碰上大家一起赶 deadline，能登上去和能在上面痛痛快快地跑实验，完全是两回事。

不过，硬件上的区别倒还好说。更麻烦的是，连我自己在这几台机器上整理东西的习惯都不一样。MacBook 上有看论文时随手记的东西，Windows 上有改到一半还没提交的代码，服务器上则是一堆跑完了、没跑完、跑完了又发现跑错了的实验。

比如我让 Agent 拿上次那个版本再跑一遍。上次是哪次？那个版本又是哪个版本？

换个 Agent 远程连过去，光是为了跟它解释清楚这两件事，我自己就得先上去翻半天。可要是点开服务器上原来那个对话，往上翻两句，说不定就是我刚跟它说，这版效果不好，还是改回去吧。。。。

改的是哪几行代码，跑的是哪组实验，结果又被它随手扔到了哪个目录里，那个 Agent 搞不好比我还清楚。所以我还是更喜欢让每台机器上的 Agent 就地干活，我能在手机上指挥得动它们就行。

最有意思的是，这次给几台电脑组网的活儿，就是它们自己一起干的。我在 Windows 上问 Agent，能不能叫上另外两台 Mac 上的 Agent 一起来干这件事？我给了授权，它还真就把 MacBook Air 和 Mac mini 上的 Agent 都叫来了。各自配好自己的电脑，再互相试试能不能连上。

以前我得在几个对话框之间来回复制粘贴，没想到它们刚一连上，就先把我这个传话的给优化掉了。。。。

既然组网都可以这么干，那做实验呢？

{% include figure.liquid path="assets/img/t3-code-distributed-agents.png" alt="设想中的分工：我用手机上的 T3 Code 调度 MacBook Air 上的 Agent 查论文、Windows 上的 Agent 改代码，Mac mini 上的 Agent 协调实验室服务器跑对照实验，再把结果汇总给我。" caption="我设想的分布式多 Agent 架构。箭头表示任务怎么分、结果怎么传。" class="img-fluid rounded bg-white d-block mx-auto" max-width="720px" sizes="(max-width: 760px) 95vw, 720px" zoomable=true %}

比如哪天我在外面逛着逛着，突然想到一个改进布局算法的办法。我可以掏出手机，让 MacBook 上的 Agent 帮我翻翻论文，看看有没有人这么做过；让 Windows 上的 Agent 把这个想法实现一下；再通过工位上的 Mac mini，指挥实验室服务器上的 Agent 跑一组对照实验。

不过，要是我得一直举着手机，等这边改完代码，再通知那边开始跑实验，那我好像也只是把工位揣进兜里了。。。。

所以我想，能不能只在手机上把想法说一遍，就让这几个 Agent 自己去分工？

比如服务器上的 Agent 说，今天实在挤不出地方来了。那 Windows 上的 Agent 能不能先在本地挑两个小例子试试？说不定等 MacBook 上的 Agent 翻完论文，发现我这个想法人家早就做过了，连为什么不行都写得清清楚楚。那倒是正好，服务器也不用等了。。。。

要是还值得试，等服务器空下来，工位上那台一直开着的 Mac mini 再协调它们把剩下的实验跑完，把结果整理好发给我。

这大概就是我想要的分布式多 Agent 架构。我说完那句话，就可以把手机揣进兜里，接着逛了。

至于我能不能忍住，真的等到逛完了再看手机，那就是另外一回事了。。。。

---

附一份给组里同学用的《多设备 Agent 配置手册》。感兴趣的话，倒也不用像我一样凑齐这么多台电脑。可以先从两台试起，在自己的电脑上派任务，让工位上的 Agent 去连实验室的服务器，服务器上不用另外装 Agent。

[在线阅读]({{ '/assets/files/T3-Lab.html' | relative_url }}) · <a href="{{ '/assets/files/T3-Lab.html' | relative_url }}" download="T3-Lab.html">下载 T3-Lab.html</a>
