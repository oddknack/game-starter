---
name: puzzle
description: Verify grid puzzle solvability, replay and undo. 验证格子谜题可解性、回放和撤销。
---

# Solver contract · 求解契约

1. Use the same pure legalActions and step functions as gameplay. Key all future-relevant state including inventory, switches, turn and RNG. Ignore animations and cosmetic IDs.
   复用游戏的合法操作和纯规则函数。状态键包含库存、机关、回合和随机种子等影响未来的字段，排除动画和装饰编号。

2. Use BFS for unit costs, Dijkstra for nonnegative weighted costs. Bound expansions and distinguish exhausted search from cutoff. Preserve predecessors to replay the winning sequence.
   等权选 BFS，非负变权选 Dijkstra。设展开上限，分清搜索耗尽与超限未知，保留前驱重放胜利序列。

3. For uniqueness define whether equivalent move orders count. A visited set alone hides alternative paths. Count distinct solutions up to two under that definition.
   验证唯一解前先定义等价操作顺序。仅用访问集合会合并不同路径，按定义计数到两个即可停止。

4. Assert undo(step(s,a)) restores every reversible field without replaying rewards. Test illegal actions, undo to initial state, retry after failure, replay after loading.
   断言撤销恢复所有可逆字段且不重复发奖。覆盖非法操作、撤回初态、失败重试与读档回放。
