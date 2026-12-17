---
name: game-design
description: Design a playable loop, onboarding and failure feedback. 设计核心循环、教学与失败反馈。
---

# First playable · 首个可玩版本

1. Write one sentence naming the input, state change, constraint and win condition. Put a valid input sequence and a losing sequence beside the first level.
   用一句话写清输入、状态变化、限制和胜利条件。给首关附一条通关序列与一条失败序列。

2. Show the goal before the first commitment. Let the first safe action teach the consequence through the board. Trigger a hint after observed confusion and clear it on progress.
   第一次不可逆操作前展示目标。让玩家通过一次安全操作看到后果，遇阻时再提示，有进展就收起。

3. Replay with input spam, a background interruption and a restart. Count rewards and terminal transitions. Both must occur at most once per attempt.
   复测连点、切后台和重开。按局统计奖励与结算次数，两者均不得超过一次。

4. Record time to first intentional action, where players hesitate and one proposed change. Retest the same level before adding mechanics.
   记录首次主动操作耗时、犹豫位置和一项改进，用同一关复测后再加机制。
