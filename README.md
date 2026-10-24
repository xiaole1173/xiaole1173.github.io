# xiaole · 个人主页

用纯静态 HTML / CSS 手写的单页个人主页，通过 GitHub Pages 发布。

- 线上地址：<https://xiaole1173.github.io/>
- 本地预览：直接双击 `index.html` 打开即可，不需要服务器，也不需要安装任何东西
- 文件构成：`index.html`（页面）、`styles.css`（样式）、`bg.jpg`（背景，作者自备壁纸，已压到 1920×1080 并做模糊压暗）、`favicon.svg`（站点图标）、`preview.jpg`（截图预览）

## 内容约定

- 只以昵称 **xiaole** 署名：页面里不出现真名、学号、联系方式、私有作业或私有仓库内容。
- 项目只链到 GitHub 上的公开仓库；未公开的（Silicon Civilization）只描述方向，不给链接。
- 不加载任何第三方脚本、字体或统计代码，断网也能完整显示；图标全部是内联 SVG，不使用 emoji。
- 深色单页设计：已适配窄屏（手机单列）、键盘焦点样式与 `prefers-reduced-motion`；背景图仅用于主视觉区并渐隐到页面底色，保证正文对比度。

## 发布方式

仓库 `xiaole1173.github.io`（必须 **Public**）→ Settings → Pages → Source 选 *Deploy from a branch* → 分支 `main`、目录 `/(root)`。
推送后约 1 分钟生效，首次访问可能还要再等一会儿。
