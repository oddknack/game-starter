---
name: game-feel
description: Tune input response, motion and feedback without changing outcomes. 调整操作响应、动效与反馈。
---

# Feedback pass · 手感检查

1. Make input acknowledgement immediate. Separate press feedback, accepted action, invalid move and exceptional reward. Reserve the largest motion for rare events.
   立即回应输入。区分按下、操作成功、非法操作和稀有奖励，最大幅度反馈留给罕见事件。

2. Start with 80–120 ms press feedback and 160–240 ms selection transitions. Measure on target devices. Keep rule timing independent of animation completion.
   按下反馈可从 80–120 毫秒起测，选中切换从 160–240 毫秒起测。按设备调整，规则推进独立于动画完成。

3. Cancel stale effects on undo, retry or scene change. Route reduced motion to short fades or static affordances and keep important cues visible when muted.
   撤销、重试、切场景时取消旧特效。减弱动效时采用淡入或静态标记，静音时仍能读懂关键反馈。

4. Compare the same replay with effects on and off. Assert identical outcomes, no input backlog and no overlapping reward callbacks.
   对照开启和关闭特效的同一回放，确认结果一致、无输入积压和重复奖励回调。
