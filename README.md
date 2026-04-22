# 芜湖数字流官网

一个现代化、响应式的企业官网，采用 React + Tailwind CSS + Motion 构建。

## 功能特性

- ✨ 现代化设计风格
- 🎨 流畅的动画效果
- 📱 完全响应式布局
- ⚡ 快速加载优化
- 🎯 多页面路由结构

## 页面结构

### 主要页面

1. **首页 (`/`)** - 品牌展示、核心数据、特性介绍
2. **产品服务 (`/products`)** - 6大核心产品服务介绍
3. **解决方案 (`/solutions`)** - 6个行业解决方案
4. **产品案例（锚点） (`/products#...`)** - 成功案例展示
5. **关于我们 (`/about`)** - 公司介绍、发展历程、核心价值观
6. **联系我们 (`/contact`)** - 联系方式、咨询表单

### 核心组件

- `Navigation` - 顶部导航栏（支持响应式、滚动效果）
- `PageFooter` - 页脚（包含链接导航和公司信息）
- `ImageWithFallback` - 图片加载组件

## 技术栈

- **React 18** - UI 框架
- **React Router 7** - 路由管理
- **Tailwind CSS v4** - 样式框架
- **Motion (Framer Motion)** - 动画效果
- **Lucide React** - 图标库
- **Vite** - 构建工具

## 设计特点

### 视觉设计
- 简洁现代的界面设计
- 渐变色彩方案（蓝色-紫色-粉色）
- 卡片式布局
- 柔和的阴影和圆角

### 交互体验
- 平滑的页面滚动
- 元素进入视口时的动画
- 悬停效果和微交互
- 响应式导航菜单

### 性能优化
- 组件懒加载
- 图片优化加载
- CSS优化
- 平滑滚动

## 项目结构

```
/src
  /app
    /components
      /figma
        ImageWithFallback.tsx
      Navigation.tsx
      PageFooter.tsx
    /pages
      Home.tsx
      Products.tsx
      Solutions.tsx
      Cases.tsx
      About.tsx
      Contact.tsx
      NotFound.tsx
      Root.tsx
    App.tsx
    routes.tsx
  /styles
    index.css
    theme.css
    tailwind.css
    fonts.css
```

## 开发说明

### 安装依赖
```bash
npm install
```

### 开发模式
```bash
npm run dev
```

### 构建生产版本
```bash
npm run build
```

### 工程质量检查
```bash
npm run typecheck
npm run lint
npm run check
```

### 联系接口安全配置（可选）
- `ALLOWED_ORIGINS`: 允许调用 `/api/contact` 的来源域名（逗号分隔）。
- `CONTACT_RATE_LIMIT_WINDOW_MS`: 限流窗口（毫秒）。
- `CONTACT_RATE_LIMIT_MAX`: 窗口内最大请求次数。
- `FEISHU_TIMEOUT_MS`: 飞书 API 请求超时（毫秒）。

## 浏览器支持

- Chrome (最新版)
- Firefox (最新版)
- Safari (最新版)
- Edge (最新版)

## License

Copyright © 2026 芜湖数字流网络科技有限公司
