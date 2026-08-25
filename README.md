# WebCard-AI

将网页内容快速生成精美分享卡片的 Chrome 浏览器扩展。支持选中文本生成、右键菜单生成、AI 摘要、多种模板，以及 PNG/JPG/WEBP/PDF 导出。

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Manifest V3](https://img.shields.io/badge/Chrome-Manifest%20V3-4285F4.svg)](manifest.json)

## 功能

- 选中文本后通过浮动按钮生成卡片
- 通过右键菜单生成选中文本或当前页面卡片
- 使用 OpenAI、DeepSeek 或自定义 OpenAI 兼容接口生成摘要
- 简约、复古、现代等卡片模板
- 自定义字体、颜色、纯色/渐变/图片背景
- 导出 PNG、JPG、WEBP、PDF，或复制卡片图片/文本
- 自动展示网站图标、时间和页面二维码
- 数据默认保存在浏览器本地，不上传卡片内容到项目服务器

## 安装

1. 下载或克隆本仓库：`git clone https://github.com/moyuan10086/WebCard-AI.git`
2. 打开 Chrome 的 `chrome://extensions/`，开启“开发者模式”。
3. 点击“加载已解压的扩展程序”，选择项目根目录。

## 配置 AI

点击扩展图标进入设置页，选择供应商并填写 API Key、Base URL 和模型名称。

| 供应商 | 默认 Base URL | 示例模型 |
| --- | --- | --- |
| OpenAI | `https://api.openai.com` | `gpt-4o-mini` |
| DeepSeek | `https://api.deepseek.com` | `deepseek-chat` |
| 自定义 | 按服务商填写 | OpenAI 兼容模型 |

自定义服务商默认请求路径为 `/v1/chat/completions`，也可以在设置中修改。API Key 仅保存在 Chrome 同步存储中，并直接发送到你配置的服务商。

## 使用

选中文本后点击浮动按钮，或右键选择“生成分享卡片”。未选中文本时会提取当前页面主要内容并调用 AI 生成摘要。在卡片生成器中调整模板和样式，然后导出图片/PDF，或复制卡片图片和文本。

## 开发

项目无需构建即可作为解压扩展加载。生成资源时运行：

```bash
npm install
npm run build:assets
```

技术栈：Chrome Extension Manifest V3、原生 JavaScript/CSS、html2canvas、jsPDF 和 QRCode。

## 注意事项

- AI 摘要需要自行提供 API Key，并承担对应服务费用。
- 某些网页禁止脚本注入，可能无法使用自动提取功能。
- 导出高清图片或 PDF 会占用较多内存。
- 项目不提供代理服务，也不会代替你管理第三方 API 账户。

## 贡献与协议

欢迎提交 [Issue](https://github.com/moyuan10086/WebCard-AI/issues) 或 Pull Request。项目基于 [MIT License](LICENSE) 开源。

## 致谢

- [html2canvas](https://html2canvas.hertzen.com/)
- [jsPDF](https://github.com/parallax/jsPDF)
- [QRCode](https://github.com/soldair/node-qrcode)
