# xiaole1173 · 个人主页

> MIDNIGHT SIGNAL / 午夜信号 —— 手写纯静态 HTML / CSS / 原生 JS 的单页作品集，通过 GitHub Pages 发布。

- 线上地址：<https://xiaole1173.github.io/>
- 视觉规范：[DESIGN.md](DESIGN.md)
- 本地预览：在仓库根目录运行 `python -m http.server 8000`，打开 <http://localhost:8000/>。
  （不要直接双击 `file://` 打开：Chromium 会因 CORS 拦截本地 woff2 字体，HTTP 下零报错。）
- 文件构成：
  - `index.html` — 语义化页面结构 + 内联 SVG 图标
  - `styles.css` — 设计 token、全部版式与动效（`@media prefers-reduced-motion` 有完整降级）
  - `app.js` — Hero 雨丝 Canvas、滚动 reveal、导航滚动态、进度条、卡片轻倾斜 / CTA 磁吸
  - `assets/` — `avatar.png`（影的 GitHub 头像，导航品牌标 / 页脚 CTA / favicon）、`bg.jpg`（作者自备壁纸，1920×1080）、`shadow-launcher.webp`、`silicon-civilization.webp`、`fonts/`（Space Grotesk、JetBrains Mono 及 OFL 许可）、`grain.png`
  - `preview.jpg` — 首屏预览图（1440×900）
  - `DESIGN.md` — 9 节设计规范（色板、字阶、组件、动效、响应式）

## 内容约定

- 只以昵称 **xiaole1173** 署名：页面里不出现真名、学号、邮箱、联系方式、本机路径、真实课表或私有仓库内容。
- 作品区为「**两个个人项目，两个团队项目**」，最后同步于 2026-12-25（晚）：
  - **KeyFlow 键流**（个人项目 · 网页应用 · 在线可玩）：源码 <https://github.com/xiaole1173/keyflow>，在线试玩 <https://xiaole1173.github.io/keyflow/>。英文 WPM / 准确率 / 12 课键位进阶 / 节奏训练 / 自适应难度 / 弱点复盘 / 徽章；另含独立中文练习（汉字/分钟）。零构建、零依赖、零网络请求；作者署名 **影之风**，中文素材为作者原创小说节选（© 2026 影之风）。
  - **课表小岛**（个人项目 · GBU 专用 · Android）：<https://github.com/xiaole1173/gbu-kebiao-island>，APK 下载指向 Release `v9`（v0.3.6）。
  - **Shadow Launcher**（团队项目 · 开源团队 `ShadowLauncher-Dev-Team`）：我的角色是「项目负责人兼主开发」。源码指向当前活跃主仓库 `Shadow-Launcher-UI-Next`，下载指向 Release `v1.0.1`，另有官网 <https://shadowlauncher.cn>。不再把已归档的旧仓库当主链接。
  - **Silicon Civilization / 硅基文明**（团队项目 · `vibe coding五里香` · GBU GEC019F 课程项目）：共享仓库 <https://github.com/xiaole1173/silicon-civilization>；页面标明我的贡献：组长 · 框架总搭建与问题修复 · 人工干预实验补充 · 研究报告正文整理（口径与团队宣传册/研究报告一致）。
- **KeyFlow 提供在线试玩**（真实可用，不是假 demo 按钮）；其余三个不是网页应用，不给在线演示：课表小岛与 Shadow Launcher 给源码 + 发行版下载，Silicon Civilization 给源码并注明需本地部署。
- 零第三方请求：不加载任何外部脚本、字体 CDN、图片、统计或埋点；拉丁字体自托管（Space Grotesk、JetBrains Mono，均为 SIL OFL 1.1，许可文本在 `assets/fonts/`），中文使用系统 Noto Sans SC / PingFang SC / 微软雅黑回退栈。图标全部是内联 SVG，不使用 emoji。
- 截图均为对应项目真实界面：Shadow Launcher 取自活跃主仓库 README 的 `screenshots/ui-next.png`；Silicon Civilization 取自团队报告配图的「研究回放台」深色界面。课表小岛没有放真实课表截图，卡片里是纯 CSS 画的抽象课程色块 + 手机外框，并明确是装饰图形，不伪造产品界面。

## 视觉与动效

- 哑光黑蓝色调（2026-12-25 晚去荧光）：玄黑蓝底（`#02050c`）+ 哑光皇家蓝 `#4a74c4` / 钢蓝 `#9db5da` / 冷白 `#f2f6fb`，全部颜色走 `:root` CSS 变量；无金、橙、粉紫，**无大面积光晕、标题流光、按钮扫光、卡片 Spotlight 光斑或蓝色外发光**。
- 首屏：`bg.jpg` 冷调降饱和压暗 + 暗角 + 轻噪点 + 轻量 Canvas 雨丝；巨型中文标题逐字入场，前两行冷白、第二行哑光冰蓝平涂（无渐变流光、无发光方块，句末改为普通句号）；实心哑光蓝主按钮 + 线框次按钮；悬浮玻璃胶囊导航滚动收缩（品牌标换成 GitHub 头像）；顶部滚动进度条。
- 其余：关键词跑马灯（去发光描边）；About 巨型「工作原则」（白 + 哑光冰蓝平涂）；**两列两行大卡作品区**（2026-12-25 深夜按反馈：四卡同排太小、截图看不清 → 桌面 ≥1250px 一行两张、共两行，卡宽约 628px，视觉带 280px、截图窗框宽 536px，正文 14.5px，截图里的界面细节可辨；整区约 1473px，需向下滚动看完第二行；<1250px 单列堆叠）；卡片只保留轻微 3D 倾斜 / 上浮与边框提亮（无光斑、无蓝光）；CTA 轻度磁吸；滚动 reveal（IntersectionObserver）。
- 图标去歧义：去掉「信号弧」品牌标、跳动的信号条、发光方块与旧信号 favicon，导航与页脚 CTA 统一使用 GitHub 头像；保留的 GitHub / 下载 / 右上箭头 / 向下箭头都是通用明确图标，其余无装饰性图标。
- 作品区四个项目卡保留全部关键事实：KeyFlow 键流（个人项目 · 在线试玩 + 源码，署名 © 2026 影之风）、课表小岛（个人项目 · 源码 + APK v0.3.6 下载）、Shadow Launcher（团队项目 · `ShadowLauncher-Dev-Team`，角色「项目负责人兼主开发」，源码 + v1.0.1 下载 + 官网）、Silicon Civilization（团队项目 · `vibe coding五里香`，贡献「组长 · 框架总搭建与问题修复 · 人工干预实验补充 · 研究报告正文整理」，源码）；顶部「全部源码」指向 GitHub 主页。
- 性能与降级：无 WebGL / 无重库；无移动元素的 `filter: blur()`；唯一 `backdrop-filter` 是导航（10px）；指针/滚动写操作走 rAF；Canvas 离屏即停并清空；`prefers-reduced-motion: reduce` 下全部动画与过渡关闭且内容直接可见；无 JS 时内容同样可读。

## 发布方式

仓库 `xiaole1173.github.io`（必须 **Public**）→ Settings → Pages → Source 选 *Deploy from a branch* → 分支 `main`、目录 `/(root)`。
推送后约 1 分钟生效，首次访问可能还要再等一会儿。
