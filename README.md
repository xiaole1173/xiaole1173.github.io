# xiaole1173 · 个人主页

个人作品集，使用静态 HTML、CSS 和少量原生 JavaScript，部署在 GitHub Pages。

- 线上地址：<https://xiaole1173.github.io/>
- 本地预览：在仓库根目录运行 `python -m http.server 8000`，访问 <http://localhost:8000/>。
- 视觉与响应式规范：[DESIGN.md](DESIGN.md)

## 作品

| 项目 | 类型 | 源码 | 展示 |
| --- | --- | --- | --- |
| KeyFlow 键流 | 个人网页项目 | [GitHub](https://github.com/xiaole1173/keyflow) | [在线试玩](https://xiaole1173.github.io/keyflow/) |
| 硅基文明 | 课程团队期末研究 | [团队仓库](https://github.com/GBU-GEC019F/silicon-civilization) | [公开研究报告 PDF](https://github.com/GBU-GEC019F/silicon-civilization/blob/main/docs/research-report.pdf) |
| 奶蛙乐园：午夜奶片 | 额外课程团队项目 | [团队仓库](https://github.com/GBU-GEC019F/milk-frog-park) | [在线试玩](https://gbu-gec019f.github.io/milk-frog-park/) |
| Shadow Launcher | 开源团队桌面项目 | [GitHub](https://github.com/ShadowLauncher-Dev-Team/Shadow-Launcher-UI-Next) | [官网](https://shadowlauncher.cn) |
| 课表小岛 | 个人 Android 项目 | [GitHub](https://github.com/xiaole1173/gbu-kebiao-island) | — |

页面记录了团队项目中的实际个人贡献。硅基文明的在线展示采用获教师同意的脱敏研究报告，源码可用于本地复现。

## 文件与素材

- `index.html`：页面结构、项目详情与链接、截图查看器。
- `styles.css`：黑蓝色调、沉浸式首屏、滚动作品展示与响应式布局。
- `app.js`：首屏入场、滚动揭示、项目截图切换、截图放大、导航与进度状态。
- `assets/bg.jpg`：作者原有壁纸。项目截图采用原图色彩和比例，奶蛙乐园截图来自本组公开发布的游戏仓库。
- `assets/avatar.png`：作者原有头像。
- `assets/fonts/`：自托管 Space Grotesk、JetBrains Mono 字体及 SIL OFL 许可文本。
- `preview.jpg`：桌面首屏实机预览。

页面以 GitHub 昵称署名，使用本地图片和字体，浏览过程无需第三方脚本或统计服务。KeyFlow 中文练习中的原创小说节选署名 © 2026 影之风。

## 发布

仓库为 GitHub Pages 用户主页仓库。Pages 发布源采用 `main` 分支的根目录。更新页面前先通过本地 HTTP 服务检查电脑与窄屏布局、全部项目链接以及图片加载状态。
