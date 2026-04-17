
# Weather Avatar Generator | 天气头像生成器

一款支持真实天气数据的双语头像生成器。

## 功能特性

- 🌤️ 接入 Open-Meteo 真实天气 API，支持全球城市实时天气查询
- 🎨 三种头像风格：写实风、扁平风、玻璃风
- 🔤 8种中文字体 + 24种英文字体
- 🌈 完整的颜色选择器（HSV/RGB/HEX）
- 🌙 深色/浅色主题切换
- 🌍 中英双语界面

## 文件结构


project/
├── index.html      # 主页面
├── css/
│   └── styles.css  # 样式文件
├── js/
│   ├── config.js   # 配置数据（字体、天气主题）
│   └── app.js      # 主逻辑代码
└── README.md       # 说明文档

## 使用说明

1. 直接打开 `index.html` 即可使用
2. 输入城市名称查询实时天气
3. 自定义名字、风格、颜色和字体
4. 点击下载按钮保存头像

## 技术栈

- HTML5 + CSS3 + 原生 JavaScript
- Open-Meteo API（免费天气数据）
- Cloudflare Workers（下载计数）

## 版本信息

- 版本：v5.2
- 日期：2026.4.17
- 作者：AI & Pibo