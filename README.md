# xiaole1173 · 个人主页

用纯静态 HTML / CSS 手写的单页个人主页，通过 GitHub Pages 发布。

- 线上地址：<https://xiaole1173.github.io/>
- 本地预览：直接双击 `index.html` 打开即可，不需要服务器，也不需要安装任何东西
- 文件构成：`index.html`（页面 + 一小段滚动联动脚本）、`styles.css`（样式）、`bg.jpg`（背景，作者自备壁纸，已裁成 1920×1080）、`favicon.svg`（站点图标，X 字标）、`preview.jpg`（截图预览）

## 内容约定

- 只以昵称 **xiaole1173** 署名：页面里不出现真名、学号、联系方式、私有作业或私有仓库内容。
- 三张项目卡片只链到 GitHub 上的公开仓库（`gbu-kebiao-island`、`shadow-launcher`、`silicon-civilization`），内容取自各仓库 README，最后同步于 2026-10-24。
- 不加载任何第三方脚本、字体或统计代码，断网也能完整显示；图标全部是内联 SVG，不使用 emoji。
- 深色单页设计：已适配窄屏（手机单列）、键盘焦点样式与 `prefers-reduced-motion`；背景图只铺在主视觉区并渐隐到页面底色，左侧叠一层压暗保证正文对比度。
- 背景动效：页面在顶部时背景完全清晰；向下滚动时交叉淡入到模糊版本，随后整体淡出。实现上只切换两层的 opacity 与位移，不逐帧重算模糊半径（滚动更稳），并在 `prefers-reduced-motion` 下自动关闭。

## 发布方式

仓库 `xiaole1173.github.io`（必须 **Public**）→ Settings → Pages → Source 选 *Deploy from a branch* → 分支 `main`、目录 `/(root)`。
推送后约 1 分钟生效，首次访问可能还要再等一会儿。
