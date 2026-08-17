# EVA-01 桌宠音效调研与合成参数表（T1 交付）

作者：`sfx`（团队 eva-pet-v3） · 目标文件：本文件唯一产出，**本任务未改动 `lib/client.js`**（artist 正在并行改同一文件）。
代码落地是 T4。

本文所有结论按两类标注：

- **【来源】** — 有本次实际抓取到的网页原文支撑，附 URL 与引文。
- **【推断】** — 我的声学 / 合成设计推断，无外部来源，责任在我。
- **【未取到】** — 尝试过但没抓到，明写在第 2 节，不做任何补写。

---

## 0. 一句话结论

在现有 24 个 kind 之外新增 **12 个纯 Web Audio 合成音效**（`prog` `jaw` `battery` `umbilical` `unplug` `s2` `atburst` `lcl` `pulse` `lifeless` `magi` `sync`），
全部落在现有 `["t", …]` / `["n", …]` 层格式内，**峰值增益 ≤ 0.12（`GAIN_CAP`）**，
并已用真实 `playSfx` + 假 AudioContext 跑过 **732 条断言全绿**（见第 6 节）。不引入任何音频资源文件。

---

## 1. 调研方法与网络可达性实录（如实记录）

`web_search` 工具本机无 API key，未使用。全部联网走 `run_node` 里的 `fetch()`。

**实测可达（HTTP 200，本次真实抓取）**

| 域名 | 结果 |
| --- | --- |
| `wiki.evageeks.org`（EvaWiki / EvaGeeks） | 200，正文与 `action=raw` wikitext 均可取 —— 本次 EVA 设定来源全部出自此站 |
| `developer.mozilla.org`（MDN） | 200 |
| `webaudio.github.io/web-audio-api/`（W3C Web Audio API 规范） | 200，3.04 MB 全文 |
| `www.bing.com` / `cn.bing.com` | 200，但见下方「检索退化」 |
| `www.evangelion.jp` | 200，仅 5 KB 落地页，无音响制作信息 |

**实测不可达（`UND_ERR_CONNECT_TIMEOUT`，约 10 s 超时）**

`en.wikipedia.org` / `zh.wikipedia.org` / `ja.wikipedia.org` / `www.wikipedia.org` /
`evangelion.fandom.com` / `duckduckgo.com` / `html.duckduckgo.com` / `search.brave.com` /
`mojeek.com` / `r.jina.ai` / `web.archive.org` / `dic.pixiv.net` / `w.atwiki.jp`

维基百科额外尝试过经本机代理 `127.0.0.1:7897` 手写 `CONNECT` 隧道 + `node:tls`：
代理回 `HTTP/1.1 200 Connection established`，但 TLS 握手在 ~5 s 后无数据静默断开，`raw len 0`。**判定：维基百科与 Fandom 本次不可用。**

**403 / 反爬拦截**：`baike.baidu.com`（403）、`tvtropes.org`（403）、`anibase.net`（403 Cloudflare 挑战）、`imdb.com/fullcredits`（202 空壳）。均未取到内容，不引用。

**检索退化（重要）**：`www.bing.com` / `cn.bing.com` 返回 200，但对
`evangelion sound effects "音響効果" NGE staff`、
`"Neon Genesis Evangelion" sound effects analog synthesizer sound design`、
`evangelion eva unit 01 roar sound origin sound effect library`
三个完全不同的 query 返回**几乎同一套泛化结果**（同为 baidu/zhihu/douban/fandom 首页，且 "About 37,500 results" 数字相同），第二个 query 甚至把 "Neon" 理解成了 Neon Postgres / ARM NEON。
**判定：本次没有可用的通用搜索引擎，无法用于定位制作侧一手资料。**

---

## 2. 【未取到】明确清单（不得由后续环节当成已知）

1. **NGE 的音响效果（音響効果）担当者姓名、SFX 制作手法**。尝试：EvaWiki 站内 API 搜索 `sound effect` / `sound design` / `audio` / `sound` / `seiyuu` 全部**返回 0 条**；`staff` 只有 "Statements by Evangelion Staff 1/2"（访谈汇编，非音响条目）；`Sagisu` 只命中作曲家 Shiro Sagisu（配乐，非音效）。IMDb full credits 被反爬挡住。**未取到。**
2. **初号机咆哮音的实际素材来源**（是否处理过的动物叫声 / 人声 / 合成器）。搜索引擎退化，无一手来源。**未取到。** 本文 `jaw` / `roar` 相关的声学描述一律标【推断】。
3. **剧中电池倒计时提示音的确切频率 / 节拍**。EvaWiki 只有截图说明存在倒计时器（见 3.3），没有音频规格。**未取到**，节拍取值为【推断】。
4. **`reference.png` 侧的音频规格**：已 grep `E:\DSH\pet-ref\REFERENCE-SPEC.md`，全文**无任何** `音`/`sound`/`sfx`/`Audio` 命中 —— 该规格是纯视觉规格，对音效无约束。这条是本地事实，非推断。

---

## 3. 【来源】EVA 设定侧一手引文（全部出自 EvaWiki，本次实抓）

### 3.1 初号机本体 —— 「鬼（Oni）」造型 + 暴走前科
来源：<https://wiki.evageeks.org/Evangelion_Unit-01>
> "Eva-01 is also designed with a traditional "Oni" as an inspiration."
> "Eva-01 is infamous for going berserk and moving without any power supply (prior to the acquisition of the S² Engine from the Angel Zeruel)."
> "Ritsuko … the odds of Eva Unit 01 activating are "0.000000009%. "O9 System" seems like a fitting thing to call it" … "O-Nine" is a pun on "Oni", the Japanese word for "demon"."

→ 音色取向定调：**不是干净的科幻机器人，是「兽 + 机」的混合体**。全表允许锯齿/方波的粗糙谐波，而非纯正弦的塑料感。（这一步推论是【推断】）

### 3.2 暴走 —— 撕开口枷 + 吼叫
来源：<https://wiki.evageeks.org/Berserk>
> 图注："Eva 01's forcibly tearing open its wired-shut jaws"
> "Units with jaws bolted shut typically force them open and bellow wildly while berserk."
> "Nerv … is extremely concerned about keeping the Evas bound and restrained at all times."
> "Eva-03 … breaking open its jaws and bellowing"
> "…these both occur when the umbilical cable is disconnected and internal batteries fully drained."

→ 直接支撑新增 `jaw`（口枷崩断），且**暴走在剧中总是伴随断电**，支撑 `unplug` → `jaw` → `roar` 的三段式串联。

### 3.3 供电 —— 脐带电缆 / 内部电池 / 倒计时器 / 耗尽后「完全无生命」
来源：<https://wiki.evageeks.org/Evangelion_Power_Sources>
（`Internal_battery`、`Internal_Battery`、`Umbilical_Cable` 三个标题均 `#REDIRECT [[Evangelion Power Sources]]`，故引用此规范 URL）
> Ritsuko（第 02 话原台词）："Normally the Eva runs off electricity provided by an umbilical cable. In emergencies, it can switch to an internal battery, with an active life of one minute at full power, and no more than five minutes in the minimal activity gain mode."
> 图注："Internal Battery countdown timer."
> "The connectors attaching to the rear of an Evangelion are visually similar to a three-point plug. Two large holes in the connector allow a retro-rocket to slow its descent and prevent damage when it is discarded."
> "Should the Evangelions power run out, the unit becomes completely lifeless, unable to even move much less fight."

→ 支撑 `umbilical`（三点式插头就位 + 送电涌入）、`unplug`（缆断 → 切电池）、`battery`（倒计时器双响）、`lifeless`（耗尽停机）。

### 3.4 A.T. 场 —— 激活时空气扰动，碰撞时显形为同心八角
来源：<https://wiki.evageeks.org/A.T._Field>
> "The A.T. Field can create air distortion when activated as seen in Episode 03, when Evangelion Unit-01 raises its A.T. Field."
> "The field becomes visible when it violently collides with anything else, forming concentric octagonal yellow lines."

→ 现有 `atfield` 对应「张场（扰动）」；新增 `atburst` 对应**碰撞显形**这一独立事件（同心环 → 用谐波关系的两枚方波环鸣表达）。

### 3.5 S² 機関 —— 无限能源，双螺旋结构
来源：<https://wiki.evageeks.org/S2_Engine>
> "An S² (Super Solenoid) Engine … is an organ located within the core of an Angel which grants it a limitless source of energy."
> "…it is known to be double-helical in structure, much like DNA. (Regular solenoids are shaped like spirals.)"
> "A berserk Eva-01 is eventually able to obtain an S² Engine from the Angel Zeruel by physically devouring the organ…"

→ 支撑 `s2`：**无限（= 不衰减的驻留音）+ 双螺旋（= 两条相互缠绕的失谐低频，形成拍频）**。

### 3.6 Progressive Knife —— 刃体超高频振动，收于左肩 pylon
来源：<https://wiki.evageeks.org/Evangelion_Melee_Weapons>（`Progressive_Knife` 重定向至此）
> "A Progressive Knife … is a combat knife stored in the left shoulder pylon of an Evangelion which uses it… The blade of the knife vibrates at an extremely high frequency, increasing its cutting sharpness to the point that it can cleave the matter of a target object at a molecular level."

→ 支撑 `prog`：pylon 开启锁扣 + 伺服推出 + **超高频刃振**（两枚接近的高频方波 → 可听的拍频「嗡」）。

### 3.7 同步 / 起动 —— 剧中分级流程（第 01 话逐句）
来源：<https://wiki.evageeks.org/Synchronization>
> "Man A: Roger. Inserting entry plug. / Woman: Direct hydro-transmission system, connection prepared. / Man A: Plug fixed in place. / Man B: First stage connection initiated. / Maya Ibuki: Filling the entry plug. / Man A: Connecting main power. / Maya Ibuki: Commencing secondary contacts. A-10 nerve connection, normal. / Ritsuko: … All preliminary contacts established. / Maya Ibuki: Bi-directional circuits are open. Synchronization rate at 41.3%"

→ 支撑 `sync`：**分级递进的确认音**（四级音高台阶，而非一声了事）。

### 3.8 Entry Plug 与 LCL
来源：<https://wiki.evageeks.org/Entry_Plug>
> "During Eva activation, the pilot's entry plug is filled with the liquid LCL that provides oxygen for the pilot to breathe."
> "The LCL is then "electrolysed," becoming completely transparent though remaining a liquid…"
> "There are also systems for venting the plug's LCL in an emergency."

→ 支撑 `lcl`：**注液（宽带噪声低通下沉）+ 气泡（窄带 bandpass）+ 电解瞬间（高频爆音）**。

### 3.9 MAGI —— 三台超算，多数决
来源：<https://wiki.evageeks.org/Magi>
> "The S.C. Magi System (マギ) are a trio of supercomputers designed by Dr. Naoko Akagi…"
> "The three Magi run Nerv Headquarters and the municipal government of Tokyo-3 by majority decision."
> "Magi-1: Melchior … Magi-2: Balthasar …"

→ 支撑 `magi`：**三声递升点名（Melchior / Balthasar / Casper）+ 第四声多数决结论音**。桌宠台词里已有「MAGI 协助中」，此音效正好挂工具调用完成。

### 3.10 Evangelion 本体是「生体」机械
来源：<https://wiki.evageeks.org/Evangelion>
> "Evangelions - the Evangelion units, giant biomechanical humanoid weapons piloted by children in their early teens."

→ 支撑 `pulse`：既然是 biomechanical，idle 呼吸循环下面应该有**心搏**，不只有伺服声。

---

## 4. 【来源】Web Audio 技术依据（与本表参数直接相关）

### 4.1 `exponentialRampToValueAtTime(0)` 会抛 RangeError
来源：W3C Web Audio API 规范 <https://webaudio.github.io/web-audio-api/>
> "value … The value the parameter will exponentially ramp to at the given time. **A RangeError exception MUST be thrown if this value is equal to 0.**"

→ 这正是现有 `tone()` / `noise()` 用 `0.0001` 作为包络地板的原因。**新音效不得写 0 增益层，也不得把 `gain` 写成 0**（`tests/audio.mjs` 亦要求 `L[5] > 0`）。

### 4.2 bandpass 的 Q：MDN 与规范说法相反，以规范为准
- W3C 规范（同上，BiquadFilterType 表，`"bandpass"` 条）：
  > "Q — Controls the width of the band. **The width becomes narrower as the Q value increases.**"
- MDN <https://developer.mozilla.org/en-US/docs/Web/API/BiquadFilterNode/type> 同一位置写的是：
  > "Controls the width of the frequency band. The greater the Q value, **the larger the frequency band**."

**两者矛盾，规范（以及标准 biquad 的 BW ∝ f0/Q）为准：Q 越大，带越窄。**
→ 本表约定：金属敲击 / 电子啾声用 **bandpass Q 8–12**（窄，接近共鸣点）；气流、噪底、爆音用 **Q 3–6**（宽）。

### 4.3 lowpass / highpass 的 Q 单位是 dB（谐振峰），不是带宽
来源：MDN <https://developer.mozilla.org/en-US/docs/Web/API/BiquadFilterNode/Q>
> "For `lowpass` and `highpass`, the Q value is **interpreted to be in dB**. For these filters the value range is [-Q, Q]…"
> "For `bandpass`, `notch`, `allpass`, and `peaking`, the Q value is related to the bandwidth of the filter and should be positive…"

→ 本表约定：lowpass / highpass 一律取 **Q 0.8–1.4**（≈ 0.8–1.4 dB，几乎无谐振，只做纯粹的削峰），避免在截止点长出一个刺耳的哨音。现有表里 `thud` 用 `lowpass 380 Q1`、`spark` 用 `highpass 3500 Q0.9` 就是这个用法，新表沿用。

### 4.4 振荡器波形的谐波含量（谐波密度即「机械感」）
来源：W3C 规范 OscillatorType 枚举（同上）：`"sine"` / `"square"`（duty 0.5）/ `"sawtooth"` / `"triangle"`。

**【推断】** 由此推出的音色分工（这一步是我的声学推断，规范只给了波形名）：
- `sine` —— 无泛音：低频冲击体（`thud`/`stomp`/`pulse` 的躯干）、亚低频铺底。
- `triangle` —— 奇次谐波按 1/n² 衰减，柔：生体感、金属"闷响"、友好确认音。
- `square` —— 奇次谐波按 1/n 衰减，电子味最重：所有控制台啾声、警报、超高频刃振。
- `sawtooth` —— 全谐波按 1/n：伺服/电机/转速类（升降调最像马达），以及吼叫的基底。

---

## 5. 新增音效表（12 个）

层格式与现有 `SFX` 完全一致，可直接粘进 `SFX`：

```
["t", f0, f1, dur, wave, gain, delay, attack?]                 振荡器
["n", dur, filterType, freq, q, gain, delay, freqTo?]          带滤波白噪
```
单位：秒 / 赫兹；`gain` 为该层峰值（线性，过 bus 前），硬上限 `GAIN_CAP = 0.12`。

`THROTTLE` 表里存的是**秒**，下表同时给毫秒与代码字面量。

---

### 5.1 `prog` — Progressive Knife 展开 + 超高频刃振
语义来源：**【来源】3.6**（收于左肩 pylon；刃体以极高频振动）。频率取值：**【推断】**

```js
prog: [["t", 4200, 5400, 0.5, "square", 0.014, 0.12, 0.05], ["t", 4260, 5470, 0.5, "square", 0.01, 0.12, 0.05],
    ["n", 0.035, "bandpass", 3200, 9, 0.022, 0], ["t", 260, 190, 0.1, "sawtooth", 0.024, 0.03],
    ["n", 0.12, "highpass", 6500, 1.2, 0.012, 0.12]],
```

| 层 | 作用 | 设计说明 |
| --- | --- | --- |
| L3（先响） | pylon 锁扣脱开 | bandpass 3200 Hz / **Q 9 窄带** → 金属"嗒"；0.035 s 极短 |
| L4 | 伺服把刀推出 | sawtooth 260→190 Hz 下滑 0.1 s，全谐波 = 电机感 |
| L1 + L2 | **刃振本体** | 两枚 square 4200/4260 Hz 同时上扫到 5400/5470 → **失谐 60 Hz 产生约 60 Hz 拍频**，听感是"嗡—"的高频振刀，而不是单调哨声；`attack = 0.05` 让它是"起振"而非"啪"地出现 |
| L5 | 刃面切风 | highpass 6500 Hz / **Q 1.2（dB，几乎无谐振）** 的薄气声 |

高频层增益压到 0.010–0.014（远低于上限）：**【推断】** 4–5 kHz 正处人耳最敏感区（等响曲线谷底），同增益下主观响度远高于低频，必须额外压。
挂载：新动作 `slash`（拔刀突刺），建议 `pri 4`、`moods: ["active","tool","berserk"]`、`idle: 0`。
`THROTTLE`：**500 ms**（`prog: 0.5`）。峰值合计 0.060，span 0.62 s。

---

### 5.2 `jaw` — 暴走前撕开口枷
语义来源：**【来源】3.2**（强行掰开被缝住/栓死的口枷、随即吼叫；NERV 始终把 EVA 束缚着）。参数：**【推断】**

```js
jaw: [["n", 0.04, "highpass", 5200, 0.9, 0.03, 0], ["t", 270, 165, 0.42, "sawtooth", 0.03, 0.02, 0.06],
    ["n", 0.34, "lowpass", 900, 1.4, 0.032, 0.03, 200], ["t", 96, 60, 0.34, "triangle", 0.04, 0.03],
    ["n", 0.045, "bandpass", 3000, 10, 0.022, 0.44]],
```

| 层 | 作用 | 设计说明 |
| --- | --- | --- |
| L1 | 固定螺栓剪断 | highpass 5200 Hz 的 40 ms 脆裂，开头就要"崩"一下 |
| L2 | 金属被掰弯的呻吟 | sawtooth 270→165 Hz，`attack = 0.06` —— 慢起振正是"受力屈服"而非"敲击" |
| L3 | 撕裂/线缆崩开 | lowpass 900→**200 Hz 扫描**（`freqTo`），噪声亮度随撕裂过程变闷，模拟裂口张大 |
| L4 | 躯体低频受力 | triangle 96→60 Hz，柔谐波 → 生体而非纯金属 |
| L5 | 口枷落定的余响 | 延迟 0.44 s，bandpass 3000 / Q 10 |

挂载：新动作 `unbind`（暴走前置），`pri 5`、`moods: ["berserk"]`。**推荐串联**：`unplug` → `jaw` → `roar`（正是 3.2 里"断电 + 撕颚 + 吼"的原始组合）。
`THROTTLE`：**900 ms**（`jaw: 0.9`）。峰值合计 0.132，span 0.485 s。

---

### 5.3 `battery` — 内部电源倒计时
语义来源：**【来源】3.3**（存在 "Internal Battery countdown timer"；满功率 1 分钟 / 低耗最多 5 分钟）。节拍与频率：**【推断】，剧中确切音高未取到（见 2.3）**

```js
battery: [["t", 1245, 1245, 0.055, "square", 0.032, 0], ["t", 1245, 1245, 0.055, "square", 0.032, 0.3],
    ["t", 92, 88, 0.62, "sine", 0.045, 0, 0.1], ["n", 0.02, "bandpass", 2400, 12, 0.012, 0.3]],
```

| 层 | 作用 | 设计说明 |
| --- | --- | --- |
| L1 + L2 | 双响倒计时 | 同频 1245 Hz（≈ D♯6），间隔 0.3 s。**同频不滑音**是关键：倒计时器必须机械、无表情 |
| L3 | 低频警告底噪 | sine 92→88 Hz 微降，`attack = 0.1` 缓起 → "电压在掉"的不安感 |
| L4 | 第二响的电子毛刺 | bandpass 2400 / Q 12 极窄，20 ms |

挂载：**状态型**。`mood === "alert"`（或后续加入的低电量/错误持续态）时周期播放；也可作为新动作 `lowpower` 的音。
`THROTTLE`：**1000 ms**（`battery: 1`）—— 剧中倒计时约每秒一响，同时防止刷屏。峰值合计 0.089，span 0.62 s。

---

### 5.4 `umbilical` — 脐带电缆接续（三点式插头就位 + 送电）
语义来源：**【来源】3.3**（连接器形似三点式插头；市内多处供电楼可换缆）。参数：**【推断】**

```js
umbilical: [["n", 0.16, "highpass", 1800, 1.1, 0.03, 0, 600], ["t", 135, 58, 0.16, "sine", 0.055, 0.14],
    ["n", 0.05, "bandpass", 2600, 8, 0.02, 0.14], ["t", 68, 190, 0.55, "sawtooth", 0.028, 0.18, 0.22],
    ["t", 1568, 1568, 0.05, "square", 0.022, 0.72]],
```

| 层 | 作用 | 设计说明 |
| --- | --- | --- |
| L1 | 气动释放"嗤" | highpass 1800→**600 Hz 下扫**：泄压声的亮度随压力下降，靠 `freqTo` 一层就做出来了 |
| L2 | 插头坐实 | sine 135→58 Hz 沉底，0.14 s 处 —— 让"嗤"结束后才"咚" |
| L3 | 卡榫锁定 | bandpass 2600 / Q 8 |
| L4 | **送电涌入** | sawtooth 68→190 Hz **升调**，`attack = 0.22` 长起振 = 电流建立而非开关啪嗒 |
| L5 | 控制台确认 | square 1568 Hz（G6）单响，收在 0.72 s |

挂载：**事件型**。从 `alert` / `berserk` 恢复到 `idle`（= 重新接上外部电源）；或新动作 `plugin`。
`THROTTLE`：**800 ms**（`umbilical: 0.8`）。峰值合计 0.105，span 0.77 s。

---

### 5.5 `unplug` — 电缆断开 → 切内部电源
语义来源：**【来源】3.3**（第 03 话与第 25' 话电缆被切断，切内部电池）+ **3.2**（暴走都发生在断电时）。参数：**【推断】**

```js
unplug: [["n", 0.03, "highpass", 5000, 0.8, 0.032, 0], ["t", 900, 190, 0.34, "sawtooth", 0.03, 0.01],
    ["t", 125, 46, 0.22, "sine", 0.05, 0.02], ["n", 0.1, "lowpass", 420, 1, 0.03, 0.02],
    ["t", 1046, 880, 0.09, "square", 0.026, 0.42]],
```

| 层 | 作用 | 设计说明 |
| --- | --- | --- |
| L1 | 缆体崩断 | highpass 5000 Hz，30 ms，最尖 |
| L2 | 外部供电"降转" | sawtooth 900→190 Hz 大幅下滑 0.34 s = 掉电的经典 pitch-down |
| L3 + L4 | 接头砸落 | sine 125→46 Hz + lowpass 420 Hz 噪声，做出重量 |
| L5 | 切电池模式提示 | square 1046→880 Hz **下行**两音（C6→A5）—— 下行 = 降级，与 `umbilical` L5 的单响上行确认成对比 |

挂载：**事件型**。进入 `alert`，或 `berserk` 序列的第一声（接 `jaw`）。
`THROTTLE`：**900 ms**（`unplug: 0.9`）。峰值合计 0.142，span 0.51 s。

---

### 5.6 `s2` — S² 機関 驻留音（无限能源 / 双螺旋）
语义来源：**【来源】3.5**（无限能源；双螺旋结构，"much like DNA"）。映射方式：**【推断】**

```js
s2: [["t", 55, 55, 1.5, "sine", 0.035, 0, 0.45], ["t", 56.5, 56.5, 1.5, "sine", 0.03, 0, 0.45],
    ["t", 220, 331, 1.4, "triangle", 0.016, 0.1, 0.5], ["n", 1.3, "bandpass", 320, 4, 0.026, 0.1, 2600],
    ["t", 1760, 2637, 0.3, "square", 0.014, 1.35]],
```

| 层 | 作用 | 设计说明 |
| --- | --- | --- |
| L1 + L2 | **双螺旋** | 两枚 sine 55 Hz 与 56.5 Hz，**差 1.5 Hz → 1.5 Hz 拍频**，听感是缓慢盘绕、永不静止的两条线。这是本表里唯一刻意用拍频表达"结构"的地方 |
| L3 | 上方泛音 | triangle 220→331 Hz（≈ 纯五度上行），`attack 0.5` 极慢 |
| L4 | 能量场展开 | bandpass 320→**2600 Hz 上扫**，Q 4（宽）→ 明亮度持续爬升 = "无上限" |
| L5 | 临界啾声 | square 1760→2637 Hz，收在 1.35 s 处 |

挂载：**状态型**。`berserk` 持续期的驻留层（可替代 `hum`），或 `charge` 完成后的接续。
`THROTTLE`：**6000 ms**（`s2: 6`）—— 驻留音必须稀疏。峰值合计 0.121，span 1.65 s。
⚠️ 落地约束：`tests/audio.mjs` 的 `SPAN_CAP = 2`，**单个 recipe 不得超过 2 s**。想要更长的驻留感只能靠 throttle 周期性重触发，不能把 `dur` 拉长。

---

### 5.7 `atburst` — A.T. 场碰撞显形（同心八角）
语义来源：**【来源】3.4**（激烈碰撞时显形为同心八角黄线）。与现有 `atfield`（张场扰动）分工，参数：**【推断】**

```js
atburst: [["t", 240, 62, 0.24, "sine", 0.075, 0], ["n", 0.26, "bandpass", 900, 5, 0.03, 0, 4400],
    ["t", 1320, 660, 0.3, "square", 0.02, 0.02], ["t", 1979, 990, 0.3, "square", 0.014, 0.05],
    ["t", 49, 49, 0.4, "sine", 0.035, 0, 0.12]],
```

| 层 | 作用 | 设计说明 |
| --- | --- | --- |
| L1 | 撞击体 | sine 240→62 Hz 0.24 s，本表最大单层增益 0.075 |
| L2 | 壳层碎裂上扬 | bandpass 900→**4400 Hz 上扫**（与 `unplug` 的下扫相反）= 能量向外炸开 |
| L3 + L4 | **同心环鸣** | 1320→660 与 1979→990 两枚 square，**互为 3:2（纯五度）**且同步下行八度 —— 两圈同心、同源、不同半径的听觉类比 |
| L5 | 亚低频绽开 | sine 49 Hz 定频 0.4 s，`attack 0.12` |

挂载：新动作 `guard`（张场硬挡），`pri 4`、`moods: null`（任何情绪都能挨打）。
`THROTTLE`：**400 ms**（`atburst: 0.4`）—— 连击要能听出连击。峰值合计 0.174（本组最响，仍低于 `roar` 的 0.24），span 0.4 s。

---

### 5.8 `lcl` — Entry Plug 注入 LCL + 电解
语义来源：**【来源】3.8**（注满 LCL 供氧；随后被"电解"变透明；有紧急排出系统）+ **3.7**（"Filling the entry plug"）。参数：**【推断】**

```js
lcl: [["n", 0.62, "lowpass", 1300, 1.2, 0.038, 0, 260], ["t", 72, 116, 0.6, "sine", 0.04, 0.02, 0.2],
    ["n", 0.4, "bandpass", 700, 11, 0.022, 0.16], ["t", 2400, 1200, 0.06, "square", 0.018, 0.66],
    ["t", 1318, 1760, 0.09, "triangle", 0.02, 0.74]],
```

| 层 | 作用 | 设计说明 |
| --- | --- | --- |
| L1 | 液体涌入 | lowpass 1300→**260 Hz 下扫**：液面上升 → 高频被水吞掉，这是"淹没"的声学核心 |
| L2 | 舱体充盈 | sine 72→116 Hz **升调**（腔体共振随液位升高而升），`attack 0.2` |
| L3 | 气泡 | bandpass 700 / **Q 11 极窄** → 单个"咕"的音高感 |
| L4 | 电解瞬间 | square 2400→1200 Hz，60 ms 爆音，落在液声将尽的 0.66 s |
| L5 | 接触正常 | triangle 1318→1760 Hz 上行（E6→A6），柔和收尾 |

挂载：启动序列。插件挂载后**首次用户手势拿到 AudioContext 时**播一次，或新动作 `boot`。
`THROTTLE`：**3000 ms**（`lcl: 3`）。峰值合计 0.100，span 0.83 s。

---

### 5.9 `pulse` — 生体心搏
语义来源：**【来源】3.10**（EVA 是 biomechanical / 活体兵器）+ **3.1**（初号机内有 Yui 的魂）。参数：**【推断】**

```js
pulse: [["t", 64, 38, 0.15, "sine", 0.055, 0], ["n", 0.06, "lowpass", 210, 1.1, 0.026, 0],
    ["t", 58, 34, 0.12, "sine", 0.04, 0.23], ["n", 0.04, "lowpass", 190, 1.1, 0.018, 0.23]],
```

| 层 | 作用 | 设计说明 |
| --- | --- | --- |
| L1 + L2 | 第一心音 S1 | sine 64→38 Hz + lowpass 210 Hz 噪声，"咚" |
| L3 + L4 | 第二心音 S2 | 稍低、稍短、稍轻（58→34 Hz，0.12 s，0.04），延迟 0.23 s → **S1/S2 强弱不等**才像心跳，等强会变成脚步 |

挂载：**状态型**。给 idle 的 `breathe` 循环加低频重音（例如每 3–4 个呼吸周期一次）；`berserk` 时把 throttle 压到 700 ms 制造心率飙升。
`THROTTLE`：**1400 ms**（`pulse: 1.4`，≈ 43 bpm 的静息感）。峰值合计 0.081，span 0.35 s。

---

### 5.10 `lifeless` — 电源耗尽停机
语义来源：**【来源】3.3**（"the unit becomes completely lifeless, unable to even move"）。参数：**【推断】**

```js
lifeless: [["t", 430, 62, 0.8, "sawtooth", 0.03, 0], ["t", 112, 44, 0.9, "triangle", 0.042, 0],
    ["n", 0.55, "bandpass", 3600, 3, 0.018, 0, 420], ["n", 0.06, "lowpass", 300, 1.2, 0.032, 0.9],
    ["t", 240, 240, 0.05, "square", 0.016, 0.96]],
```

| 层 | 作用 | 设计说明 |
| --- | --- | --- |
| L1 | 转速降到底 | sawtooth 430→62 Hz，0.8 s 长下滑 |
| L2 | 生体嗡鸣死去 | triangle 112→44 Hz 0.9 s，本层最响（0.042），是"心停"的主体 |
| L3 | 气压泄尽 | bandpass 3600→420 Hz 下扫，Q 3（宽） |
| L4 | 继电器断开 | lowpass 300 Hz 的闷响，落在一切都停之后的 0.9 s |
| L5 | 控制台最后一 tick | square 240 Hz 单响，0.96 s —— **故意用低而钝的 240 Hz**，与所有"正常"确认音（1046+ Hz）区分：这是死掉的声音 |

挂载：新动作 `shutdown`；也适合作为**点 `♪` 关音效前的最后一声**（关静音本身就是"停机"）与面板收起。
`THROTTLE`：**2000 ms**（`lifeless: 2`）。峰值合计 0.090，span 1.01 s。

---

### 5.11 `magi` — MAGI 三体多数决
语义来源：**【来源】3.9**（三台超算 Melchior / Balthasar / Casper，多数决运作）。参数：**【推断】**

```js
magi: [["t", 1046, 1046, 0.045, "square", 0.026, 0], ["t", 1244, 1244, 0.045, "square", 0.026, 0.11],
    ["t", 1568, 1568, 0.045, "square", 0.026, 0.22], ["t", 2093, 2093, 0.07, "triangle", 0.022, 0.34],
    ["n", 0.02, "bandpass", 5200, 12, 0.01, 0.34]],
```

| 层 | 作用 | 设计说明 |
| --- | --- | --- |
| L1 / L2 / L3 | **三机依次表决** | 1046 / 1244 / 1568 Hz = C6 / D♯6 / G6（小三 + 大三，构成 C 小三和弦的琶音），**等增益 0.026、等时距 0.11 s** —— 三台地位相同 |
| L4 | 多数决结论 | triangle 2093 Hz = C7，高八度回到主音 → "一致通过" |
| L5 | 结论毛刺 | bandpass 5200 / Q 12，20 ms |

四层完全串行不重叠，因此峰值只有 **0.032**，是全表最轻的一个 —— 它会被频繁触发，必须最不打扰。
挂载：**事件型**。工具调用完成（tool result landed）；或 `pending → active` 的转场确认。
`THROTTLE`：**700 ms**（`magi: 0.7`）。span 0.41 s。

---

### 5.12 `sync` — 同步率建立（分级确认）
语义来源：**【来源】3.7**（第 01 话逐级流程：first stage → filling → main power → secondary contacts → bi-directional circuits open → 同步率 41.3%）。参数：**【推断】**

```js
sync: [["t", 660, 660, 0.05, "triangle", 0.024, 0], ["t", 880, 880, 0.05, "triangle", 0.024, 0.14],
    ["t", 1108, 1108, 0.05, "triangle", 0.024, 0.28], ["t", 1320, 1568, 0.16, "triangle", 0.026, 0.42],
    ["n", 0.3, "bandpass", 1400, 6, 0.014, 0.42, 3200]],
```

| 层 | 作用 | 设计说明 |
| --- | --- | --- |
| L1 / L2 / L3 | 一级/二级/A-10 接续 | 660 / 880 / 1108 Hz ≈ E5 / A5 / C♯6，**逐级上行的台阶**，对应剧中三句分级报告 |
| L4 | 双向回路开通 | 1320→1568 Hz **滑音**（唯一带滑音的一层）= 从"台阶"变成"连通" |
| L5 | 同步率爬升 | bandpass 1400→3200 Hz 上扫 0.3 s，Q 6 |

全用 triangle（柔谐波）：**【推断】** 这是"一切正常"的音，不该有 square 的电子焦虑感。
挂载：**事件型**。会话 attach / HUD 同步率数值跳变 / `idle → active`。
`THROTTLE`：**1200 ms**（`sync: 1.2`）。峰值合计 0.040，span 0.72 s。

---

## 5.13 汇总表（可直接抄进 T4）

| kind | 语义（来源节） | 层数 | 音/噪 | 峰值合计 | 出口 (×0.75) | span | 挂载点 | THROTTLE |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `prog` | 振动刀展开（3.6） | 5 | 3/2 | 0.060 | 0.045 | 0.62 s | action `slash` pri4 | 500 ms |
| `jaw` | 撕开口枷（3.2） | 5 | 2/3 | 0.132 | 0.099 | 0.485 s | action `unbind` pri5 berserk | 900 ms |
| `battery` | 电池倒计时（3.3） | 4 | 3/1 | 0.089 | 0.067 | 0.62 s | state `alert` 周期 | 1000 ms |
| `umbilical` | 电缆接续（3.3） | 5 | 3/2 | 0.105 | 0.079 | 0.77 s | 事件：恢复 idle | 800 ms |
| `unplug` | 电缆断开（3.3/3.2） | 5 | 3/2 | 0.142 | 0.107 | 0.51 s | 事件：进入 alert/berserk | 900 ms |
| `s2` | S² 機関驻留（3.5） | 5 | 4/1 | 0.121 | 0.091 | 1.65 s | state `berserk` 驻留 | 6000 ms |
| `atburst` | A.T. 场碰撞（3.4） | 5 | 4/1 | 0.174 | 0.131 | 0.4 s | action `guard` pri4 | 400 ms |
| `lcl` | Entry Plug 注液（3.8） | 5 | 3/2 | 0.100 | 0.075 | 0.83 s | 启动序列 / action `boot` | 3000 ms |
| `pulse` | 生体心搏（3.10） | 4 | 2/2 | 0.081 | 0.061 | 0.35 s | state：呼吸循环重音 | 1400 ms |
| `lifeless` | 耗尽停机（3.3） | 5 | 3/2 | 0.090 | 0.068 | 1.01 s | action `shutdown` / 关音效 | 2000 ms |
| `magi` | MAGI 多数决（3.9） | 5 | 4/1 | 0.032 | 0.024 | 0.41 s | 事件：工具完成 | 700 ms |
| `sync` | 同步率建立（3.7） | 5 | 4/1 | 0.040 | 0.030 | 0.72 s | 事件：attach / 数值跳变 | 1200 ms |

合表后 kind 总数：**24 → 36**。最响的新音 `atburst` 出口峰值 0.131，仍低于现有最响的 `roar`（0.24 × 0.75 = 0.18）。

**THROTTLE 追加片段（注意表里单位是秒）**
```js
prog: 0.5, jaw: 0.9, battery: 1, umbilical: 0.8, unplug: 0.9, s2: 6,
atburst: 0.4, lcl: 3, pulse: 1.4, lifeless: 2, magi: 0.7, sync: 1.2
```

---

## 6. 验证记录（已实跑，非声称）

### 6.1 静态参数校验（复刻 `tests/audio.mjs` region (g) + overlap 采样）
逐层校验 波形/滤波类型合法、`20 ≤ f ≤ 20000`、`0 < dur ≤ 2`、`0 < gain ≤ 0.12`、`0 < Q ≤ 24`、
`span ≤ SPAN_CAP(2)`、5 ms 步长采样的重叠峰值 `≤ OVERLAP_CAP(0.26)`、kind 名不与现有 24 个冲突。

```
ALL OK: 375 assertions over 12 new kinds
total kinds after merge: 36
```

### 6.2 端到端：真实 `playSfx` + 假 AudioContext
用 `tests/audio.mjs` 同一套 harness 加载 `lib/client.js`，取出真实 `playSfx`，
**在内存里**往 `mod.SFX` 注入这 12 个 recipe（**磁盘上的 `lib/client.js` 未被修改**），逐个播放并断言：
不抛异常、返回 `true`、osc/src/filter/gain 节点数与配方一致、波形与 `filterType@Q` 原样到达节点、
每个层增益都有 `0.0001` 地板 + 先升后降的指数包络、每个 gain 事件 `≤ GAIN_CAP`、
每层都汇入唯一 bus、只有 bus 连 `destination`、噪声源 `loop === true` 且复用同一 buffer（`buffers === 1`）、
所有 source 都 `start` 且 `stop > start`。

```
E2E OK: 732 assertions passed over 12 injected kinds (real playSfx, fake AudioContext)
```

**未验证的部分（如实声明）**：没有真实听音。`0.010–0.014` 的高频层是否仍偏刺、`s2` 的 1.5 Hz 拍频在
笔记本扬声器上是否可辨（55 Hz 基频多半会被小喇叭滚掉），这些只能在 T4 落地后由人耳确认，届时可能需要微调增益与基频。

---

## 7. 给 T4（我自己）与 T3（animator）的落地清单

1. **合并位置**：`SFX` 表尾（`count` 之后）追加 12 个 kind，并按第 5.13 节追加 `THROTTLE` 键。`SFX_ALIAS` 不需要改。
2. **动作依赖**：`prog`/`jaw`/`atburst`/`lifeless` 期待 animator 提供 `slash`/`unbind`/`guard`/`shutdown` 四个新动作。
   **若 animator 用了别的名字，改 `ACTIONS[x].sound` 的映射即可，不要改本表的 kind 名**（kind 名带语义，和动作名解耦）。
3. **硬约束提醒**（来自 `tests/audio.mjs`，T4 一定会撞）：
   - 单 recipe `span ≤ 2 s`、层 `dur ≤ 2 s`；
   - 重叠峰值 `≤ 0.26`，任何 gain `≤ 0.12` 且**必须 > 0**（第 4.1 节：规范禁止指数 ramp 到 0）；
   - bandpass/notch/peaking 的 `Q ≤ 24`；
   - 每个进 `THROTTLE` 的键必须在 `SFX` 里存在；
   - `ACTIONS` 里声明 `sound` 的条目数需 `≥ 10`（现在 11，新增只会更多，安全）。
4. **状态型三个音**（`battery` / `s2` / `pulse`）需要新的触发点，不是 `ACTIONS[x].sound` 能覆盖的：
   要在情绪/循环层加周期触发，且必须走 `playSfx` 让 `THROTTLE` 生效，不要自己另写调度。
5. 不新增任何音频资源文件，全部合成 —— 与 README 第 33 行的自述保持一致。
