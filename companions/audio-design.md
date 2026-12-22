---
name: audio-design
description: Mix music and effects and handle interruptions. 设计音乐、音效、混音与中断恢复。
---

# Audio pass · 声音检查

Search local assets first. Keep every source with its .asset.json and use the project asset reuse rules.
先检索本地素材。保留每个原文件和对应的 .asset.json，按项目规则复用。

1. Unlock audio on a user gesture. Route music and effects through separate gains into master. Persist preferences independently of temporary interruption state.
   用用户手势解锁音频。音乐和音效分路进总线，持久偏好与临时中断状态分开保存。

2. Map each cue to one gameplay event. Cap simultaneous voices, avoid immediate repeats and duck music briefly for important cues. Test the loudest chain for clipping.
   每个提示音绑定单一游戏事件，限制并发、避免连续重复，重要提示短暂压低音乐。检查最响连锁是否削波。

3. Pause on interruption. Resume only if previously playing and permitted by current preferences. Track overlapping mute reasons separately.
   中断时暂停，仅在此前播放且当前偏好允许时恢复。分别记录多个静音原因。

4. Listen through two loop boundaries. Record headset, speaker, silent mode and background tests separately. Mark untested routes explicitly.
   连续试听两个循环接缝，耳机、外放、静音和前后台分别记录，未测项明确标注。
