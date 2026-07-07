# presentation-html 工作区规则

## 用途

本目录用于生成 VFC 演讲的 HTML 渲染版 PPT。HTML 是视觉源文件，PPTX 是演讲交付文件。

## 文件结构

- `index.html`：唯一的演示源文件，所有页面、样式和浏览器演示逻辑都在这里。
- `screenshots/`：由渲染脚本生成的每页 PNG。不要手工编辑。
- `rendered-pptx/`：由 PNG 合成的最终 PPTX。
- `scripts/`：渲染、合成、预览相关脚本。

## 修改规则

- 修改文案和版式时，先改 `index.html`，再运行渲染脚本重新生成 PNG 和 PPTX。
- 不直接修改 `screenshots/` 内的图片。
- 不直接把最终 PPTX 当作唯一源文件；PPTX 只用于上台播放。
- 新增真实 demo 截图或视频关键帧时，先放在 `assets/` 目录，再在 `index.html` 引用。

## 视觉规则

- 使用 VFC 暗紫背景作为统一舞台底图。
- 每页只承担一个表达任务。
- demo 页是证据位，不是功能列表。
- 亮色文字要保证投影可读；小字只用于辅助，不承载关键观点。
