<br />
<p align="center">
  <img src="assets/icons/icon128.png" alt="WebCard-AI" width="128" height="128">
  <h1 align="center">WebCard-AI</h1>
  <p align="center">
    <a href="https://github.com/moyuan10086/WebCard-AI/stargazers"><img src="https://img.shields.io/github/stars/moyuan10086/WebCard-AI?style=flat-square" alt="GitHub stars"></a>
    <a href="https://github.com/moyuan10086/WebCard-AI/commits/main"><img src="https://img.shields.io/github/commit-activity/m/moyuan10086/WebCard-AI?style=flat-square" alt="Commit activity"></a>
    <a href="https://github.com/moyuan10086/WebCard-AI/blob/main/LICENSE"><img src="https://img.shields.io/github/license/moyuan10086/WebCard-AI?style=flat-square" alt="License"></a>
    <a href="manifest.json"><img src="https://img.shields.io/badge/Chrome-Manifest%20V3-4285F4?style=flat-square" alt="Manifest V3"></a>
  </p>
  <p align="center">
    一键把网页内容变成精美、可分享的卡片
    <br />
    <a href="https://github.com/moyuan10086/WebCard-AI"><strong>🌎 GitHub 仓库</strong></a>&nbsp;&nbsp;|&nbsp;&nbsp;
    <a href="https://github.com/moyuan10086/WebCard-AI/issues"><strong>💬 提交反馈</strong></a>&nbsp;&nbsp;|&nbsp;&nbsp;
    <a href="#安装"><strong>📦 安装扩展</strong></a>
  </p>
</p>

<p align="center">
  <img src="README/image-20250213081942652.png" alt="卡片生成器预览" width="92%">
</p>

## ❤️ 项目简介

WebCard-AI 是一个基于 Chrome Manifest V3 的网页卡片生成器。选中网页文字、点击浮动按钮或使用右键菜单，即可生成适合社交平台分享的内容卡片。

它支持调用 OpenAI、DeepSeek 或其他 OpenAI 兼容接口，对当前页面内容进行摘要，也支持手动编辑卡片样式并导出图片和 PDF。

## ✨ 特性

- ✅ 选中文本后快速生成分享卡片
- 🖱️ 支持右键菜单生成选中文本或当前页面卡片
- 🤖 支持 OpenAI、DeepSeek 和自定义 OpenAI 兼容 API
- 🎨 简约、复古、现代等多种卡片模板
- 🌈 支持纯色、渐变和自定义图片背景
- 🔤 支持字体、颜色和文本对齐方式调整
- 📤 支持 PNG、JPG、WEBP、PDF 导出
- 📋 支持复制卡片图片和纯文本
- 🔗 自动展示网站图标、时间戳和页面二维码
- 🔒 卡片数据保存在浏览器本地，不经过项目服务器

## 📢 Todo List

- [x] 基础网页内容提取
- [x] AI 摘要和多供应商配置
- [x] 多模板卡片预览
- [x] 图片、PDF 导出
- [x] 复制图片到剪贴板
- [ ] 增加更多卡片模板
- [ ] 支持卡片尺寸预设
- [ ] 增加本地历史卡片管理

## 📦 安装

1. 下载或克隆本仓库：

   ```bash
   git clone https://github.com/moyuan10086/WebCard-AI.git
   ```

2. 打开 Chrome，访问 `chrome://extensions/`。
3. 开启右上角的“开发者模式”。
4. 点击“加载已解压的扩展程序”，选择 `WebCard-AI` 项目目录。

## ⚙️ 配置 AI

点击扩展图标，打开“扩展设置”，选择供应商并填写 API Key、Base URL 和模型名称。

| 供应商 | 默认 Base URL | 示例模型 |
| --- | --- | --- |
| OpenAI | `https://api.openai.com` | `gpt-4o-mini` |
| DeepSeek | `https://api.deepseek.com` | `deepseek-chat` |
| 自定义 | 按服务商填写 | OpenAI 兼容模型 |

自定义供应商默认使用 `/v1/chat/completions`，也可以在设置页修改请求路径。API Key 仅保存在 Chrome 存储中，并直接发送到你配置的服务商。

## 🚀 使用方法

### 方式一：选中文本

在网页中选中需要分享的文字，点击出现的浮动按钮，即可打开卡片生成器。

### 方式二：右键菜单

选中文本后右键选择“生成分享卡片”。如果没有选中文本，扩展会提取当前页面主要内容，并调用 AI 生成摘要。

### 方式三：扩展弹窗

点击浏览器工具栏中的 WebCard-AI 图标，点击“生成 AI 总结分享卡片”。

## 🖼️ 使用截图

### 扩展弹窗

![扩展弹窗](README/image-20250214001349841.png)

### 卡片生成器

![卡片生成器](README/image-20250213081942652.png)

### 背景与字体设置

![背景与字体设置](README/image-20250213082032776.png)

### 更多预览

![卡片预览](README/image-20250213082006560.png)

![卡片示例](README/image-20250213081926379.png)

## 🛠️ 开发

项目无需构建即可作为解压扩展加载。开发资源脚本需要 Node.js 14 或更高版本：

```bash
npm install
npm run build:assets
```

核心技术栈：Chrome Extension Manifest V3、原生 JavaScript/CSS、html2canvas、jsPDF 和 QRCode。

## ⚠️ 注意事项

- AI 摘要需要自行提供 API Key，并承担第三方服务费用。
- 某些网页禁止脚本注入，可能无法自动提取内容。
- 导出高清图片或 PDF 会占用较多内存。
- 请遵守目标网站、AI 服务商和当地法律法规的使用条款。

## 🤝 贡献

欢迎提交 [Issue](https://github.com/moyuan10086/WebCard-AI/issues) 或 Pull Request。提交前请确认扩展可以通过 `chrome://extensions/` 正常加载，并附上复现步骤和截图。

## 📜 开源协议

本项目基于 [MIT License](LICENSE) 开源。

## ⭐ 支持项目

如果 WebCard-AI 对你有帮助，欢迎点一个 Star：

[![GitHub stars](https://img.shields.io/github/stars/moyuan10086/WebCard-AI.svg?style=social&label=Star)](https://github.com/moyuan10086/WebCard-AI)

## 🙏 致谢

- [html2canvas](https://html2canvas.hertzen.com/)
- [jsPDF](https://github.com/parallax/jsPDF)
- [QRCode](https://github.com/soldair/node-qrcode)
