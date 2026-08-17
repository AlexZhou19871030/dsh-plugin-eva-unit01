# T16 音效来源调研（联网可用之后的补做）

T14/T15 一直把三个音效标注为「声学推导，无正典来源」：A.T. 力场音、弹射音、托盘枪音。
T15 修好了检索通路（`E:\DSH\tools\websearch.py`，经 127.0.0.1:33210 代理走 DuckDuckGo HTML
端点，零 API key），本轮把这三项逐个查完，**查到什么写什么，查不到就明说查不到**。

检索如实记录：8 条查询里 4 条被 DuckDuckGo 限流返回空列表（`t16-search.json` /
`t16-fetch.json` 里保留原始结果），其中包括两条专门问弹射/射出音的查询。

## 1. 全片音效的工艺定位（新增，影响所有 kind 的自我定位）

来源：EvaGeeks 论坛 thread 13574《Sound Design in Evangelion》
<https://forum.evageeks.org/thread/13574/Sound-Design-in-Evangelion/>

三条一手论坛结论（原文摘录）：

| 摘录 | 意义 |
| --- | --- |
| "Most of what you get in the 'sound design' process of a TV series like NGE is really simply 'sound mixing,' as a lot of it is just sound effects pulled from a pre-existing sound library" | TV 版音效以**现成音效库**为主，不存在多少「专门设计的原始录音」可供追溯 |
| "There was some actual design for the Eva sounds themselves... They would record someone screaming and slow the frequency down" | **独立佐证 T15 的 `roar` 结论**（初号机嘶吼＝放慢的人声尖叫）；T15 引的是 EvaGeeks 13988 与 Reddit，这是第三个来源 |
| "the occasional Eva and Angel roars had to be dubbed into English because the originals were on the dialog track instead of the sound effects track" | 咆哮被放在**对白轨**而不是音效轨 —— 制作层面的证据：它被当成「角色发声」处理 |
| "'Audio Tanaka' did the sound production" | 音响制作方名字（可继续追的线索） |

**对本插件的意义**：原作的做法是「库音效 + 简单加工」，我们的做法是「Web Audio 现场分层合成」。
两者都不是「录一个真物」，所以本插件的音效**永远只能是声学推导**，任何时候都不该写成
「复刻正典音源」。这条定位从本轮起写死在文档里。

## 2. 托盘枪 → 有正典依据的改动（本轮唯一的实现改动）

来源：EvaWiki《Evangelion Ranged Weapons》
<https://wiki.evageeks.org/Evangelion_Ranged_Weapons>

| 事实（原文） | 落地 |
| --- | --- |
| "Pallet Gun (or 'Pallet Rifle') (パレットライフル): The standard-issue rifle... It resembles a **Steyr ACR** combat rifle" | 造型正典来源确定为 Steyr ACR |
| "Official Designation: **Type MM-99 Evangelion Large Caliber Rifle**" | 保留 90→45Hz 低频本体：「大口径」是正典 |
| "This giant **automatic** rifle is proportionately sized to match the Evas" | 三连发是**自动步枪点射**，不是火炮齐射 → 间隔 280ms → **110ms**（约 545rpm，对 40m 级机体的质量仍偏慢） |
| "the rifle uses **flechette** ammunition, which is basically steel darts instead of bullets" | 弹丸是细钢镖 → 枪口事件更短更尖：本体 0.12s → **0.09s**，且**每一发**都带自己的 5.2kHz 钢镖瞬态（原先只有第一发后一次 4.2kHz 脆响） |
| "It is not entirely clear why this weapon is called a 'Pallet' Gun. Bonus materials and production notes never explain" | 名称无解释 —— 不编造语义 |

声画对齐同步改（T14 第 3 节的规矩：命中帧必须等于音效层 delay）：

| 事件 | 动画命中帧 | 音效层 delay |
| --- | --- | --- |
| 第 1 发 | 12% × 2000ms = 240ms | 0.24 |
| 第 2 发 | 17.5% = 350ms | 0.35 |
| 第 3 发 | 23% = 460ms | 0.46 |

`eva01-gunFlash`（枪口焰）、`eva01-gunBody`（后座）、`eva01-gunArmR`（举枪沉肩）三组关键帧一并
retime；首尾仍是 identity，class 摘掉不跳变。

**边界**：Steyr ACR 与 MM-99 是**武器设计**来源，不是录音来源。从「flechette 自动步枪」推到
「短促、密、带钢镖脆响」仍是声学推导，只是这次推导有正典约束，不是凭空。

## 3. A.T. 力场音（T16 前半已落地，此处补记来源）

来源：EvaGeeks 论坛 thread 13974（力场音的听感描述："really soothing, sounds kinda similar to
binaural beats"）<https://forum.evageeks.org/viewtopic.php?t=13974>

落地：`atfield` 增加 220Hz / 226Hz 一对正弦（**6Hz 拍频**，正是 binaural beats 所指的 theta 区间）。
标注为**社区听感**，不是制作来源 —— 论坛里没有任何人能指出这条音效的真实音源。

## 4. 仍然没有来源的项（本轮明确认输）

| kind | 状态 |
| --- | --- |
| `launch` 弹射/射出 | 两条专门查询都被限流返回空；EvaWiki 没有射出音的音源说明。**继续标注为声学推导** |
| `punch` 重拳 | 未找到任何制作侧描述；保持推导 |
| `atfield` 的**制作**来源 | 只有听感描述（见上），制作来源仍未知 |

下一轮若要继续追：`Audio Tanaka`（音响制作方）与 EvaGeeks thread 21607（专门追音源的帖子，
本轮抓到的页面正文只有提问、没有答复）是两条还没走完的线。
