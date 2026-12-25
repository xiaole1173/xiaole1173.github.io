# DESIGN.md — MIDNIGHT SIGNAL / 午夜信号

> xiaole1173 个人主页的视觉规范。实现见 `index.html` · `styles.css` · `app.js`。
> 一句话：雨夜蓝调里的哑光黑蓝作品集——人物与文字都在低照度暗部，靠字阶、留白与材质区分层次，不靠荧光。
>
> **最终生效版本：2026-12-25 晚「去荧光 / 哑光黑蓝」修订（§14）。** 影反馈不喜欢网页荧光效果，并希望用他的 GitHub 头像替代意味不明的信号图标。§1–§13 记录设计演进与仍有效的布局/结构；凡涉及大面积光晕、标题流光、按钮扫光/发光、卡片 Spotlight、蓝色外发光的旧描述，均以 §14 为准（相关旧规则已被 §14 覆盖）。作品区最终布局为 **两列两行大卡 + 真实界面整图**（§15：KeyFlow / 课表小岛 / Shadow Launcher / Silicon Civilization 四张卡，桌面一行两张、共两行；不加假窗口标题栏，真实截图整图显示）。
> **2026-12-25 深夜 §16：去微型装饰字**——hero 的英文 kicker / 竖排 rail / 底部小字行、About 与 Work 的眉标、页脚 END / FIND ME 小字、卡片编号与英文副标全部移除；About 两栏用大字「关于我」「工作原则」，作品区用大字「作品」+ 副句；卡片说明字提升到 12–13px。

---

## 1. Visual Theme & Atmosphere

- **气质关键词**：雨夜、电影海报、冷蓝信号、克制的技术编辑感。
- **氛围锚点**：`assets/bg.jpg`（雨夜霓虹城市 + 黑发少年，也是 Shadow Launcher 启动页同款壁纸）。首屏是一张被精心调色的电影海报，不是「深色底 + 字 + 卡片」。
- **母题（已收敛）**：广播信号母题已退场——导航品牌标与页脚 CTA 换成影的 GitHub 头像（`assets/avatar.png`），跳动信号条、发光方块句读与扫描线全部移除；只保留等宽索引标签等克制的技术编辑元素。
- **构图节奏**：`100svh 电影 Hero → 关键词跑马灯 → 编辑式对开 About → 两列两行大卡作品区（桌面一行两张）→ 大字号收尾 Footer`。
- **明暗比例**：约 95% 玄黑到深蓝的暗部，5% 哑光皇家蓝 / 钢蓝强调；真实产品截图与壁纸保留原始语义色，只做冷调降饱和与统一深蓝窗框，不篡改产品真实观感。

## 2. Color Palette & Roles

所有 authored 颜色都收在 `styles.css` 的 `:root` 中；半透明层使用 `--c-*` RGB 通道配合 `rgba(var(--c-*), α)`。

### 2.1 基础色阶

| Token | 值 | 角色 |
|---|---|---|
| `--ink-950` | `#02050c` | 页面底色 / 玄黑蓝 |
| `--ink-900` | `#03070f` | 次级底色 |
| `--ink-850` | `#040b17` | 深部表面 |
| `--ink-800` | `#071223` | 抬升表面 |
| `--ink-700` | `#0a1b33` | 高光表面 |
| `--blue-800` | `#12327a` | 团队标签底 / 最深蓝 |
| `--blue-600` | `#2864e6` | 深电光蓝 |
| `--blue-500` | `#3a80ff` | **主强调色 · 电光蓝** |
| `--blue-300` | `#86c6ff` | 冰蓝高光 / 边线亮面 |
| `--blue-200` | `#b2e0ff` | 焦点轮廓 / 标题冰蓝 |
| `--ice-100` | `#d9efff` | 玻璃按钮文字 / 团队标签字 |
| `--white-50` | `#f0f7ff` | 最强冷白 |

### 2.2 RGB 辅助通道

`--c-void: 2,5,12` · `--c-ink: 3,7,15` · `--c-deep: 4,11,23` · `--c-blue: 58,126,255` · `--c-blue-deep: 29,78,196` · `--c-ice: 157,219,255` · `--c-white: 240,247,255` · `--c-black: 0,0,0`

### 2.3 文字角色（均已在深底上核对对比度）

| Token | 值 | 用途 | 对 `--ink-950` 对比度 |
|---|---|---|---|
| `--text-strong` | `#f0f7ff` | 最强标题 | 18.89:1 |
| `--text-1` | `#dbe9fa` | 一级正文 | 16.56:1 |
| `--text-2` | `#b9cde4` | 二级正文 | 11.81:1（对卡片中段 `#050f1e`） |
| `--text-3` | `#93abc7` | 三级信息 / 边注 | 8.49:1（对 `#030812`） |
| `--text-4` | `#738ca8` | 极弱装饰性标签（不承载正文） | — |

主按钮深字 `--btn-ink: #031024` 落在冰蓝渐变中段 `#8fd2ff` 上为 **11.63:1**；团队标签冰字 `#d9efff` 落在 `#12327a` 上为 **10.06:1**。

### 2.4 表面 / 卡片 / 线

- 卡片：`--card-top #081629 → --card-mid #050f1e → --card-bottom #030812`；小岛卡 `#07182f → #040e1d → #030811`；Silicon 卡 `#061628 …`。
- 玻璃：`--glass rgba(3,8,18,.56)`（导航常态）、`--glass-deep rgba(3,7,15,.86)`（导航滚动态）。
- 线：`--line rgba(157,219,255,.12)`、`--line-soft .075`、`--line-strong .24`、`--line-bright .46`。
- 渐变：`--grad-text`（冰白 ⇄ 电光蓝 105° 流光）、`--grad-ice-btn`（`#d3f0ff → #8fd2ff → #5aa4ff`）、`--grad-about-model`。
- 课表马赛克色板 `--cell-a … --cell-s`：17 个蓝色系渐变色块，仅蓝 → 冰蓝 → 深海军蓝，绝不出现暖色或紫色。

### 2.5 禁止色

金色 / 橙色 / 粉紫 / 彩虹渐变一律不进入 authored 调色板。真实截图（如 Silicon 折线图的原生橙线）属产品语义色，保持原貌并做冷调降饱和处理。

## 3. Typography Rules

- **拉丁展示字体**：`Space Grotesk`（可变字重 300–700），自托管 `assets/fonts/space-grotesk-latin-wght-normal.woff2`（22 KB）。
- **等宽字体**：`JetBrains Mono`（可变 100–800），自托管 `assets/fonts/jetbrains-mono-latin-wght-normal.woff2`（40 KB）。
- **零第三方约束**：不走 Google Fonts CDN，统一用本地 `@font-face` + `font-display: swap` + `<link rel="preload" as="font" crossorigin>`；两份字体均为 SIL OFL 1.1，许可文本在 `assets/fonts/LICENSE-*.txt`。
- **字体栈**：
  - `--font-body: "Noto Sans SC", "PingFang SC", "Microsoft YaHei", sans-serif`
  - `--font-display: "Space Grotesk", "Noto Sans SC", "PingFang SC", "Microsoft YaHei", sans-serif`
  - `--font-mono: "JetBrains Mono", "Space Grotesk", ui-monospace, "Cascadia Mono", monospace`
- 中文不内嵌字体文件，依赖系统 Noto Sans SC / PingFang / 雅黑；正文 ≥ 15px、行高 1.8、`text-rendering: optimizeLegibility`。

| 层级 | 字号 | 说明 |
|---|---|---|
| Hero H1 | `clamp(5.2rem, 8.1vw, 7.65rem)`（1440 下约 117px） | 三行巨型中文，关键字逐字渐变流光，句末发光方块代替句号 |
| Principle H2 | `clamp(2.9rem, 5.35vw, 5.2rem)` | 对开右栏的「工作原则」宣言 |
| Section 大标题 | `clamp(3rem, 6.25vw, 5.8rem)` | 「做出来，跑起来。」 |
| 卡片标题 H3（紧凑版） | `clamp(1.5rem, 1.72vw, 1.72rem)`（矮屏 `1.45rem`） | 课表小岛 / Shadow Launcher / Silicon Civilization |
| 正文 | 16px（`1.6rem` 内文 18–20px） | 行高 1.8 |
| 辅助文字 | 12–13px 正文族，不用微型等宽大写做装饰索引（2026-12-25 §16：eyebrow / 编号角标 / 英文副标已清理） | 卡片说明、标签等必读辅助信息 |

## 4. Component Stylings

### 4.1 按钮 `.btn`

- 基础：胶囊 `--pill`，`min-height: 52px`（`.btn--lg` 54px，`.btn--sm` 44px 满足触控），`font-size: 15px / 600`，`transition: transform .35s var(--ease-out), box-shadow .35s, border-color .3s, background-color .3s, color .3s`。
- **冰蓝主按钮 `.btn--ice`**：`background: var(--grad-ice-btn)`，深色文字 `--btn-ink`，外发光 `0 14px 34px -14px rgba(var(--c-blue), .75)`。
  - hover：阴影加强到 `0 18px 44px -12px rgba(var(--c-blue), .86)` + 冰蓝外描边；`::before` 斜向高光从左 −190% 扫到 +360%（`.78s`）。
  - active：按下由浏览器/触控反馈承接，`--ease-out` 回弹；磁吸按钮由 JS 写 `--tx/--ty`（±5px）。
  - focus-visible：全局 `outline: 2px solid var(--blue-200); outline-offset: 4px`，高光同样扫过。
  - disabled：页面上无禁用按钮；后续新增请用 `.btn:disabled, .btn[aria-disabled="true"] { opacity: .45; cursor: not-allowed; pointer-events: none; }`。
- **玻璃次按钮 `.btn--glass`**：`background: rgba(var(--c-ice), .055)`，冰蓝文字 `--ice-100`，边线 `rgba(var(--c-ice), .24)`；hover 底色变 `rgba(var(--c-blue), .16)`、边线 `.5`、发光 `0 14px 36px -18px rgba(var(--c-blue), .55)`。
- 图标：全部内联 SVG `currentColor`；hover / focus 时箭头右上移 `translate3d(3px,-3px,0)`，下载箭头下移 `2px`。

### 4.2 悬浮导航 `.site-header` / `.nav`

- 固定顶部玻璃胶囊：`backdrop-filter: blur(14px) saturate(1.35)`（仅此一条，≤14px，不覆盖滚动区），边线 `--line-strong`，内高光 `inset 0 1px 0 rgba(... .07)`。
- 默认：1080×58px；滚过 28px 加 `.is-scrolled` → 880×50px、底色 `--glass-deep`，边线更亮（过渡 `.4s var(--ease-out)`）。
- 链接 `.nav__link`：14px `--text-2`；hover / focus 变 `--text-strong`，下划线 `::after` 以 `scaleX(0→1)` 展开；GitHub 为独立描边胶囊（边线 `--line-strong`）。
- 顶部 2px 滚动进度条 `.scroll-progress`：蓝 → 冰蓝渐变，`transform: scaleX()` 由 rAF 写入。
- 移动端不隐藏入口、不做汉堡菜单，390px 下仍可完整容纳四项。

### 4.3 技术栈 chips `.chip-list li`

12px 等宽/正文，`padding: 5px 12px`，圆角 `--pill`，边线 `--line`，底色 `rgba(var(--c-blue), .08)`，文字 `--ice-100/@ .82`；hover 边线 `--line-strong`、底色 `.14`、文字 `#fff`。

### 4.4 紧凑项目卡 `.pc` + `.pc__spot`（作品区 `#work`）

- 2026-12-25 晚按影反馈压缩：旧版 1065px 高的大卡与 7/5 + 9/3 Bento 已弃用；`styles.css` §13 用新类名前缀 `.wk-* / .pc*` 重写，旧 §08 样式保留为历史但 HTML 不再引用。
- 外壳：深蓝渐变底、`border-radius: 22px`、`1px solid var(--line)`、内高光与默认阴影 `--shadow-card`。
- 结构：顶部视觉带 `height: 144px`（矮屏 `124px`）→ 内容区 `padding: 17px 20px 18px`：meta + 状态徽章 → 标题 H3 → 描述（14px / 1.72，默认 3 行；矮屏 12.8px / 1.6）→ 技术栈 chips（`.pc .tech-list`，10.5px，4px×8px）→ 归属/贡献信息条 `.pc__note`（11.5px，蓝色浅底圆角 9px）→ 底部操作 `.pc__footer`（`margin-top: auto`，按钮 `min-height: 44px`）。
- 徽章 `.pc__badge`：个人项目为冰蓝浅底描边；`.pc__badge--team` 为电光蓝底描边，标「团队项目」。
- hover（仅 `hover:hover + pointer:fine` 且非 reduced-motion）：卡片上浮 `-4px` + 轻微 3D 倾斜（`--rx/--ry`，JS rAF 写）；`.pc__spot` 跟随指针的径向蓝光斑（`--mx/--my`，`mix-blend-mode: screen`）；边框 `--line-bright`、外发光 `--shadow-card-hover`；窗框上浮 `-2px`、截图 `scale(1.035)`。
- 指针离开：清除 `--mx/--my/--rx/--ry` 与 `.is-live`；触摸设备不绑定这些监听。focus-within：同样显示边框光晕与 Spotlight，键盘用户有可见反馈。

### 4.5 视觉带 `.pc__visual` / 真实界面整图 `.pc__shot`

- 2026-12-25 深夜影反馈：Shadow Launcher 没显示完整主界面，主界面上方再叠一条「圆点 + 窗口名」的假标题栏画蛇添足，其他卡同理 → §13 的 `.pc-win / .pc-win__bar / .pc-phone / .pc-island__*` 等装饰结构全部从作品区 HTML 移除（旧 CSS 规则保留在 §13，未被引用），视觉带改为直接放真实截图 `<img class="pc__shot">`。
- 视觉带位于卡片顶部、与文字区用 `1px solid var(--line)` 分隔；桌面 ≥1250px 统一高 `420px`、底色 `#050a14`，图片 `object-fit: contain`，**不裁切任何一边**（KeyFlow 16:10、Shadow 1375×900、Silicon 16:10 均完整显示）。
- **课表小岛**（`--island`）：深蓝径向渐变底上放真实周课表实拍 `.pc__shot--phone`（源 `week.png` 1080×2280 → 裁取 1080×1374 核心区 → `assets/kebiao-island.webp`），桌面端实显约 305×387，圆角 16px + 细边 + 深色投影；用户已明确授权使用真实周课表，图内只含课程名 / 教室 / 时间，**不含教师姓名**。手机/平板单列时定高 `clamp(252px, 34vw, 360px)` 居中。
- **KeyFlow 键流**：真实应用整屏 1600×1000（`assets/keyflow.webp`），指标行、打字区、右侧面板、虚拟键盘入口。
- **Shadow Launcher**：活跃主仓库整张主界面截图 `screenshots/ui-next.png`（1375×900 → `assets/shadow-launcher.webp`），侧栏、雨夜主视觉、Launch game / Versions / Settings、窗口控制与底部版本号全部保留。
- **Silicon Civilization**：研究回放台导入内置样例后的真实整屏 1600×1000（`assets/silicon-civilization.webp`），指标卡、获救进度图、事件时间线入口。
- 手机 / 平板单列（`<1250px`）：横图 `width: 100%; height: auto` 按原始比例铺满卡宽（1024 宽实显约 931×582）；不再使用旧版固定 144/176px 高的裁切窗框。

### 4.6 其他

- `.wk__all`：「全部源码 ↗」胶囊入口（`min-height: 44px`，等宽 11px，蓝色浅底描边，hover 提亮 + 箭头位移），替代旧版占一整块卡片的 GitHub 小砖。
- `.pc__site`：Shadow Launcher「官网 ↗」文字链接（触控高度 44px）；`.pc__license`：Silicon Civilization 底部的 `MIT · 本地部署` 微标签。
- `.skip-link`：默认屏外，focus 时左上出现冰蓝底胶囊；`main:focus-visible` 不显示描边。
- `::selection`：电光蓝底 + 冷白字。
- 滚动条：深蓝轨道与蓝灰滑块（`scrollbar-color`），保持暗色统一。

## 5. Layout Principles

- 容器：`--container: 1280px`，左右留白 `--gutter: clamp(20px, 4.44vw, 64px)`；区块纵向 `--section-y: clamp(88px, 9.8vw, 144px)`。
- 间距基数 4px；常用 8 / 12 / 16 / 24 / 32 / 48 / 64。
- **Hero**：满幅背景 + 左对齐文案；三行标题占左侧约 0–45%，人物固定在右侧；底部三栏状态行（滚动提示 / 当前状态 / 版本号）。
- **About**：左右对开，中轴 1px 发丝线（`rgba(...)`），左栏人设 + 技术栈，右栏巨型原则宣言（01/02 边注 + 规则说明 + 坐标式边注）。
- **Work（两列两行大卡 + 真实界面整图，`#work` / `.wk`）**：2026-12-25 四卡同排后影反馈「太小了，图片都看不清」→ 改两列两行；再反馈「假窗口标题栏画蛇添足、Shadow 没显示完整主界面」→ 去掉全部假窗框，直接放真实界面整图。整区约 1753px（卡片高 750px），不再追求一屏。
  - 区块头 `.wk__head`：左侧大标题「作品」（`.wk__title-main`，`clamp(2.4rem, 4.1vw, 3.6rem)`）+ 副句「做出来，跑起来。」（20.8px 可读字号），不再有微型英文眉标；右侧导语 + 「全部源码」胶囊；底部 1px 发丝线；`padding-bottom: 14px`。
  - 网格 `.wk__grid`：`≥1250px` 为**两列等宽** `repeat(2, minmax(0, 1fr))`、两行，`gap: 22px 24px`，`margin-top: 20px`；卡宽约 628px（1440 / 1852 视口，容器 1280）；`<1250px` 单列堆叠（`gap: 16px`）。
  - 桌面 §15 大卡排版：视觉带统一 420px（矮屏同样 420px），`.pc__shot` 以 `object-fit: contain` 完整显示整张截图，无假窗框；课表小岛竖屏实拍 305×387 居中；正文内边距 22/26/24px，标题 1.72rem、描述 14.5px、chips 11px、说明条 12.5px、按钮 44px。
  - 实测整区高度：1440×900 / 1852×871 为 1753px（卡片高 750px）；1366×768 为 1673px；1280×800 为 1695px（第二行卡片 775px）；1534×713 为 1673px；一行两张、共两行。
  - 矮屏桌面的全局收紧规则（`max-height: 860px`）仍作用于标题区；作品区内部由 §15 的后置声明覆盖，视觉带保持 420px。
- **Footer**：整幅深蓝过渡，右下同心信号环 SVG 低透明度；左下巨型收尾句 + 右下 GitHub CTA；底栏三列。
- 视觉重心铁律：每个区块先有可读的主标题与主内容，装饰永不遮挡文字。

## 6. Depth & Elevation

| Token | 值 | 使用 |
|---|---|---|
| `--shadow-card` | `0 36px 80px -44px rgba(0,0,0,.9), inset 0 1px 0 rgba(240,247,255,.055)` | 项目卡默认 |
| `--shadow-card-hover` | `0 42px 94px -38px rgba(0,0,0,.94), 0 0 58px -18px rgba(58,126,255,.4), inset 0 1px 0 rgba(240,247,255,.1)` | 卡片悬停外发光 |
| `--shadow-nav` | `0 18px 44px -22px rgba(0,0,0,.7), inset 0 1px 0 rgba(240,247,255,.07)` | 导航胶囊 |
| 按钮发光 | `0 14px 34px -14px rgba(58,126,255,.75)` → hover `.86` | 冰蓝主按钮 |

环境层（不进层级堆叠）：`hero__aura` 径向蓝光呼吸、`hero__grain` 细噪点（overlay，`assets/grain.png`）、`hero__scan` 极细扫描线（mask 渐隐）、`about__ambient` 右上/左下径向蓝雾、`wk__ambient` 顶部右侧蓝色光晕与底部左侧蓝雾。全部 `pointer-events: none`、`aria-hidden`。

## 7. Animation & Interaction

**档位：L2+（流畅交互，无重库、无 WebGL）**。所有非必要动画只写在 `@media (prefers-reduced-motion: no-preference)` 下，reduced 时另有硬关闭。

| 类型 | 动效 | 实现 | 降级 |
|---|---|---|---|
| 文本 · Hero | 12 个汉字 + 信号方块逐字 `char-rise` 入场，每字 44ms stagger | CSS keyframes + `--i` | 直接全可见，无隐藏初态 |
| 文本 · Hero | 关键字渐变蓝「电流」流动 | 每字 300% 背景渐变、不同相位 `background-position` 循环 | 静态渐变 |
| 文本 · 章节 | `[data-reveal]` 标题 / 卡片 / 边注滚动入场（上移 + 淡入，`--reveal-delay` 错峰） | IntersectionObserver（threshold .08, rootMargin −6%） | JS 直接加 `.is-visible`；隐藏规则本身不匹配 |
| 组件 | 紧凑卡 `.pc` Spotlight 跟随光斑 + 轻微 3D 倾斜 + 上浮 -4px + 边框发光；窗框上浮 / 截图微放大 | `pointerenter/move/leave` + rAF 写 CSS 变量；仅精细指针 | 不挂监听，transform 强制 none；Spotlight 隐藏 |
| 组件 | CTA 磁吸（±5px）+ 斜向扫光；箭头微移 | 指针位移映射 rAF + `::before` 过渡 | 不挂监听，光泽层隐藏 |
| 背景 · Hero | Canvas 蓝色雨丝：DPR≤1.5、桌面最多 44 条、低 alpha、rAF | IntersectionObserver（threshold .02）+ `visibilitychange` 离屏即 `cancelAnimationFrame` 并清空 | `display:none`，JS 不启动 |
| 背景 · Hero | 壁纸 20s 极慢推近、aura 8s 呼吸、信号条跳动 | CSS transform / opacity | `animation: none` |
| 过渡带 | 关键词跑马灯：两组同内容 `translate3d(0 → −50%)` 34s linear 无缝循环 | CSS keyframes | `transform: none`，静态可读；另有 SR 完整领域文本 |
| 导航 | 滚动态收缩 / 进度条 | 被动 scroll + rAF，写 class 与 `scaleX` | 状态仍反馈位置，无过渡动画 |
| 装饰 | 课表小岛迷你手机 `pc-drift` 上下 ±2.5px / 7s 呼吸漂移 | CSS keyframes（仅 `prefers-reduced-motion: no-preference`） | 全部静态 |

**性能约束**：无 `filter: blur()` 移动元素；唯一 `backdrop-filter` 为导航（14px）；所有指针 / 滚动写操作走 rAF；监听 passive；图片标明 `width/height`，首屏 `fetchpriority="high"` + preload，下方截图 `loading="lazy" decoding="async"`。

**无 JS 降级**：默认内容全可见；`.js` 类只在脚本可用时加入，由它启用隐藏初态与编排。

## 8. Do's and Don'ts

**Do**
1. 先有可读内容，再有氛围：装饰层永远 `pointer-events: none` 且不遮住文字。
2. 颜色只从 `:root` token 取；新增蓝色请扩展现有色阶或 RGB 通道。
3. 动效只为引导注意力与反馈操作，一次只让 1–2 件事在动。
4. 每个可交互元素给出 hover、focus-visible、active 反馈；触控目标 ≥ 44×44px。
5. 新图片优先 WebP / 压缩 JPG，写明 `width/height` 与有意义的 `alt`（纯装饰写 `alt=""`）。
6. 新增动画时同时写 reduced-motion 分支，并考虑移动端降级。
7. 文案基于事实：不编造下载量、用户数、奖项、评价或 demo 链接。
8. 截图只放已确认可公开的真实界面；不伪造产品 UI。

**Don't**
1. 不用金色、橙色、粉紫、彩虹渐变，不退回旧版暗金调性。
2. 不用 emoji 或 Unicode 符号当图标 / 装饰；图标只用内联 SVG 或纯文字。
3. 不引用任何外网 CDN 脚本、字体、统计或图片。
4. 不引入 GSAP / Three.js / WebGL 等重库；不做滚动劫持、不做自定义光标替换。
5. 不伪造功能界面截图，不把装饰性课表色块说成「应用界面」。
6. 不把真实课表、真名、学号、邮箱、本机路径、密钥等隐私信息带上公网。
7. 不把 `backdrop-filter` 铺到大面积滚动区，不给移动元素加 `filter: blur()`。
8. 不用极低对比度做「高级灰」正文；微标签也不低于可读对比。

## 9. Responsive Behavior

- 断点（`styles.css` §11 全局 + §13 作品区）：`1240px` / `1160px` / `1100px` / `980px` / `899px` / `767px` / `560px` / `400px` / `340px`；另有 `768–900px` 竖屏平板专属裁切。作品区专属：`max-width: 1249px` 改单列；`min-width: 1250px and max-height: 860px` 启用矮屏收紧规则。
- **Hero 图像裁切**：桌面 `object-position` 默认右侧人物；768–900 竖屏 `43% 22%`；≤767 手机 `53% 22%`，保证三种画幅都看清脸部且文字不压脸；手机端文案与按钮纵向排布。
- **作品区折叠**：`≥1250px` 两列两行（桌面一行两张，整区约 1673–1753px，需滚动看完第二行）；`<1250px`（平板 / 窄笔记本）改单列堆叠，卡片宽度铺满容器、描述限宽 `62ch`，横图按原始比例铺满卡宽（如 1024 宽 931×582、768 宽 698×436），竖屏实拍定高居中；`≤767px` 手机端横图同样按比例铺满（390 宽 348×218），卡片圆角 20px、内边距 15/16px、标题 1.4rem、按钮字号 13px，按钮允许自然换行。
- **导航**：桌面悬浮胶囊；手机仍一行容纳品牌 + 关于 + 作品 + GitHub，各项命中区 ≥ 44px；不使用汉堡菜单。
- **触控**：`(hover:hover) and (pointer:fine)` 才启用 Spotlight / 倾斜 / 磁吸；触摸设备保留滚动 reveal 与静态质感。
- **实测**：1852×871 / 1440×900 / 1534×713 / 1366×768 / 1280×800 / 1024×800 / 768×1024 / 390×844 / 360×740 均无横向溢出；控制台 0 error、无 4xx。作品区 `#work`：1852×871 与 1440×900 均两列（628px×2）、卡片 750px、视觉带 420px、整区 1753px；1366×768 两列 610px、整区 1673px；1280×800 两列 571px、整区 1695px；1534×713 两列、整区 1673px；1024×800 / 768×1024 / 390×844 / 360×740 单列。作品区 HTML 内 `.pc-win / .pc-phone / .pc-island__glyph` 数量为 0。
- **reduced-motion**：`@media (prefers-reduced-motion: reduce)` 下 `animation: none`、`transition: none`、`scroll-behavior: auto`，Canvas 不绘制，卡片 transform 无，内容全部直接可见。

---

## 14. Matte Refinement — 去荧光 / GitHub 头像（2026-12-25 晚，最终生效）

影看本地预览后反馈：① 不喜欢网页荧光效果，要求去掉大荧光；② 不理解信号弧等图标，要求直接用他的 GitHub 头像。实现为 `styles.css` 末尾的 §14 覆盖层（在 §13 之后生效）。

### 14.1 最终色板（哑光黑蓝）

| Token | 最终值 | 说明 |
|---|---|---|
| `--ink-950` | `#02050c` | 页面底色（不变） |
| `--ink-900` | `#03070f` | 次级暗底（不变） |
| `--blue-500` | `#4a74c4` | 哑光皇家蓝（原电光蓝 `#3a80ff` 弃用） |
| `--blue-400` | `#6889c4` | 进度条 / 跑马灯菱形 / 次级强调 |
| `--blue-300` | `#9db5da` | 钢蓝：小标签、强调词、次级标题平涂 |
| `--blue-200` | `#c0d2ec` | 焦点轮廓、Hero 第二行平涂字色 |
| `--blue-600` | `#3a63b8` | 实心主按钮底色（白字对比 5.39:1） |
| `--ice-100` | `#e2ebf8` | 玻璃按钮 / 浅标签文字 |
| `--white-50` | `#f2f6fb` | 最强冷白标题 |
| `--text-strong / 1 / 2 / 3` | `#f2f6fb` / `#d6e0ee` / `#a8b8ce` / `#7f92ab` | 正文四级；对深底均 ≥ 6:1 |
| RGB `--c-blue / --c-ice / --c-white` | `74,116,196` / `162,184,218` / `242,246,251` | 半透明层用 |
| `--glass / --glass-deep` | `rgba(5,10,20,.86)` / `rgba(4,8,16,.94)` | 导航玻璃（blur 10px，去 saturate 与光晕） |
| `--line / soft / strong / bright` | `rgba(180,198,226,.11 / .065 / .22 / .36)` | 中性偏蓝发丝线 |
| `--shadow-card` | `0 24px 48px -34px rgba(0,0,0,.8), inset 0 1px 0 rgba(255,255,255,.04)` | 卡片只留黑色景深 + 极淡内高光 |
| `--shadow-card-hover` | `0 28px 52px -34px rgba(0,0,0,.85), inset 0 1px 0 rgba(255,255,255,.07)` | 悬停只加深黑色景深，无蓝色泛光 |

### 14.2 已移除的荧光 / 发光效果（覆盖规则）

- **Hero**：`.hero__aura`（大蓝光晕 + 8s 呼吸）`display: none`；`.hero__scan`（扫描线）移除；`.hero__grain` 降到 `opacity: .12`；壁纸滤镜降到 `brightness(.8) contrast(1.06) saturate(.58)`，压暗 scrim 加重；标题 `text-shadow: none`。
- **标题流光**：`.hero__line--glow .char` 去掉渐变、`background-clip: text` 与 `title-flow` 无限动画；第二行改为哑光钢蓝平涂 `--blue-200`，仍保留逐字 `char-rise` 入场；句末发光方块 `.hero__pip` 从 HTML 删除，换成普通的「。」字。
- **About / 标题强调**：`.text-grad` 去渐变去裁剪，改为平涂 `--blue-300`；`.principle__accent--code` 去 `text-shadow`；`.principle__accent--model` 由流动渐变改为平涂 `--blue-200`；`about__ambient` 透明度降到 `.4`。
- **按钮**：`.btn::before` 斜向扫光 `display: none`；`.btn--ice` 从冰蓝渐变+蓝色外发光改为实心哑光蓝 `#3a63b8` + 冷白字 + 无阴影，hover `#416cc2`（仍无发光）；`.btn--glass` 改中性浅玻璃、无蓝色阴影。
- **导航 / 进度条**：滚动进度条改平涂 `--blue-400`、去发光；导航 hover 去蓝色 `box-shadow`；导航背景去 `saturate(135%)`。
- **跑马灯**：去掉发光描边（改为 `--text-3` 平涂）与菱形 `box-shadow`。
- **卡片**：`.pc__spot` 跟随光斑 `display: none`（数据-vars 仍由 JS 写但不可见）；`.pc` hover/focus 只保留上浮 -4px、轻倾斜、边框 `--line-bright`、黑色景深；窗框 `.pc-win` hover 去掉蓝色泛光；`.pc-phone` 去掉蓝色光晕；`.pc__visual--*` 的背景从径向蓝光改为纯深蓝渐变；`.pc__note` 改中性半透明底。
- **Footer**：`.site-footer::before` 去掉 21% 蓝色径向泛光，只留深色渐变；`.github-cta` 去渐变与 hover 蓝光，改中性描边浅底。
- **保留的动效**：Hero 逐字入场 / 壁纸极慢推近 / 轻雨丝；跑马灯无缝滚动；导航滚动收缩 + 进度条；小节标题与卡片滚动 reveal；卡片轻倾斜 / 上浮 / 窗框截图微放大；CTA 磁吸（±5px）与箭头微移；课表小岛手机 7s 轻漂移。全部仍受 `prefers-reduced-motion` 管控（reduced 下 `animation: none !important`、`transition: none !important`）。

### 14.3 图标去歧义（GitHub 头像）

- **导航品牌标**：原「信号弧」`<svg class="brand__mark">` 删除，替换为 `<img class="brand__avatar" src="assets/avatar.png" width="26" height="26">`，`border-radius: 8px`；头像取自 GitHub 账号 `xiaole1173`（`avatars.githubusercontent.com/u/204368522`），218×218，已把透明背景压平成白底，避免在深色导航上黑方块不可见。
- **页脚 GitHub CTA**：原 octocat 图标换成同一头像 `32×32`（`.github-cta__avatar`，圆角 8px）；§16 起只保留 `github.com/xiaole1173`（去掉 FIND ME ON GITHUB 小字与 END / TRANSMISSION 眉标）。
- **Favicon**：`<link rel="icon" href="assets/avatar.png" type="image/png">`；旧 `assets/favicon.svg`（信号弧）已删除。
- **Hero 小标签**：§14 已去掉跳动信号条；§16（2026-12-25 深夜）进一步把英文 kicker、竖排 rail、底部「向下滚动 / 持续开发中 / MIDNIGHT SIGNAL 001」小字行全部删除，首屏只保留大标题、介绍与两个按钮。
- 其余图标均为通用含义：GitHub octocat（查看源码）、向下箭头（下载）、右上箭头（外链）、向下箭头/鼠标（向下滚动）、对勾（特性列表）；无自创意味不明图标、无 emoji。
