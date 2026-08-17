# EVA-01 音效正典来源（T15，首次真实联网检索）

前几轮 README 里反复标注的「本轮无联网来源」终于可以撤销了。本轮的检索路径与结论如下，
每条结论都给出可点击来源；凡是来自粉丝社区讨论而非官方揭露的，明确标注为「社区共识」。

## 0. 为什么之前搜不了（根因，已定位到端口）

dsh 进程自身带着 `HTTP_PROXY/HTTPS_PROXY=http://127.0.0.1:7897`，而该端口已死：

| 目标 | 走 7897 | 走 33210 | 直连 |
| --- | --- | --- | --- |
| pypi.org | rc=35 TLS | 200 / 2.40s | 200 / 1.57s |
| api.github.com | rc=7 拒连 | 200 / 0.73s | 200 / 0.51s |

所以 `web_search`（另外还缺 `DEEPSEEK_API_KEY`）与 `find_dsh_plugin`（返回空列表）都不是坏了，
是被这个死代理掐住。检索改由 `E:\DSH\tools\websearch.py` 完成：它自动探测可用路由
（33210 → 7897 → 7890 → 直连），走 DuckDuckGo HTML 端点，零 API key、零依赖。

## 1. 初号机咆哮 = 林原めぐみ的尖叫（社区共识，多源一致）

- [EvaGeeks 论坛 thread/13988 “Unit 01's Roar...”](https://forum.evageeks.org/thread/13988/Unit-01s-Roar/)：
  指出初号机的嘶吼实为绫波丽声优林原めぐみ的尖叫（该帖引 TV Tropes）。
- [r/evangelion：Unit 01's vocalizations are just Megumi Hayashibara's...](https://www.reddit.com/r/evangelion/comments/c82w7h/unit_01s_vocalizations_are_just_megumi/)
- [r/evangelion：How did Gainax make the sounds of the Evangelion roars?](https://www.reddit.com/r/evangelion/comments/s8l183/question_how_did_gainax_make_the_sounds_of_the/)：
  引 2012 年 evageeks 论坛帖，做法是录人声尖叫后放慢，使其听起来来自巨大生物。

**对合成的直接影响**：放慢人声会让基频与共振峰**一起下移**。原配方是「锯齿扫频 + 一条固定
1.8kHz 带通」，那是合成器扫频的听感；改为两条**同步下行的高 Q 带通**（760→420Hz、1250→700Hz）
叠在 300→78Hz 锯齿之上，再加一层低频呼吸尾音 —— 这才是「喉腔被放慢」的声学特征。

| 层 | 改前 | 改后 |
| --- | --- | --- |
| 基频 | 260→44Hz 锯齿 gain 0.11 | 300→78Hz 锯齿 gain 0.075 |
| 次谐 | 130→38Hz 方波 0.045 | 150→39Hz 方波 0.04 |
| 高频层 | 1400→300Hz 锯齿 0.03 | **删除** |
| 共振峰 1 | 1800Hz 带通 Q1.2 → 300Hz | **760→420Hz 带通 Q6，0.03** |
| 共振峰 2 | 无 | **1250→700Hz 带通 Q8，0.022** |
| 尾音 | 200Hz 低通 0.025 | 240Hz 低通 0.02（延迟 0.7s，呼吸收尾）|

合计峰值 0.24 → **0.187**（母线出口 0.18 → 0.14）：更像喉音，也更不刺耳。

## 2. 驾驶服/贴合声 = 一只皮质运动包（官方揭露）

- [AUTOMATON WEST：Studio Khara 揭露驾驶服音效的真实道具](https://automaton-media.com/en/news/neon-genesis-evangelions-studio-reveals-unexpected-object-used-to-create-the-sound-effect-of-the-series-iconic-plu)：
  是一只 **Madison Square Garden 皮质运动包**，靠挤压/揉捏发声（Khara 官方社媒公布实物）。

**落地**：新增音效 `plugsuit` —— 三层带限噪声（1500→700Hz 主体 + 3.8kHz 高通颗粒 +
2600→1400Hz 二次揉捏），是**皮革褶皱**而不是金属伺服。接在拖拽起手：抓起桌宠时
先响 `grab`，紧跟 `plugsuit`（服装先动，伺服后动）。

## 3. NGE 音效大量来自现成音效库（社区考据）

- [EvaGeeks 论坛 thread/13574 “Sound Design in Evangelion”](https://forum.evageeks.org/thread/13574/Sound-Design-in-Evangelion/)：
  TV 版的所谓 sound design 很大程度是 sound mixing，许多音效取自既有音效库。
- [EvaGeeks 论坛 thread/21607 “Sound Sources for NGE's entry plug and other FX?”](https://forum.evageeks.org/thread/21607/Sound-Sources-for-NGEs-entry-plug-and-other-FX/)

**含义**：不要幻想「每个音都有独门录音故事」。本插件继续走纯合成路线是合理的 —— 原作本身
就是「用手边素材凑出听感」，而不是「每个音都独家采录」。

## 4. 振动小刀：极高频振动 + 左肩甲收纳（正典设定）

- [EvaWiki：Evangelion Melee Weapons](https://wiki.evageeks.org/Evangelion_Melee_Weapons)：
  Prog Knife 收纳于 Eva 的**左肩甲**，刀身以**极高频振动**提升切割力，初号机的刀形似 Bowie Knife。

**落地**：`deploy` 的驻留双音由 2400/2412Hz 提到 **3200/3214Hz**（拍频 14Hz），从「嗡」变成「嘶」，
更贴近「极高频」。另外确认动画方向没错：Eva 面向观众时，它的左肩正是画面右侧，
而 `knifedraw` 用的就是 `eva01-pylonR` + `eva01-armR` —— 与正典一致。

## 5. 未找到权威来源的项

- A.T. 力场展开音、弹射轨道音、托盘枪射击音：只找到音效板/剪辑站（101soundboards、myinstants、
  SoundCloud 片段），**没有制作侧说明**。这三个的合成配方仍是声学推导，不得标注为引用。
- 音响监督/音效制作人的具名访谈：本轮未找到可靠一手来源。
