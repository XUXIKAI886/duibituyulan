# 图片对比工具

一个简单易用的图片对比工具，支持上传原图和设计图进行对比，并可以下载对比结果。

## 功能特性

- 📸 支持拖拽和点击上传图片
- 🔄 左右对比显示原图和设计图
- 📝 图片顶部显示文字标识
- 💾 一键下载对比图
- 📱 响应式设计，支持移动端
- 🎨 美观的现代UI界面

## 技术栈

- **框架**: Next.js 14 (App Router)
- **语言**: TypeScript
- **样式**: Tailwind CSS
- **UI组件**: shadcn/ui
- **图标**: Lucide React
- **部署**: GitHub Pages

## 开始使用

### 安装依赖

```bash
npm install
```

### 开发环境运行

```bash
npm run dev
```

打开 [http://localhost:3000](http://localhost:3000) 查看项目。

### 构建项目

```bash
npm run build
```

## GitHub 仓库

项目已托管在 GitHub：[https://github.com/XUXIKAI886/duibituyulan.git](https://github.com/XUXIKAI886/duibituyulan.git)

## 部署到 GitHub Pages

1. ✅ 项目已推送到 GitHub 仓库
2. 在仓库设置中启用 GitHub Pages：
   - 进入仓库 → Settings → Pages
   - Source 选择 "GitHub Actions"
   - 代码推送后会自动部署

部署后访问地址：`https://xuxikai886.github.io/duibituyulan/`

## 使用说明

1. **上传原图**: 在左侧区域拖拽或点击上传原始图片
2. **上传设计图**: 在右侧区域拖拽或点击上传设计后的图片
3. **查看对比**: 上传完成后会自动显示对比效果
4. **下载结果**: 点击"下载对比图"按钮保存结果

## 支持的文件格式

- JPG/JPEG
- PNG
- GIF
- 最大文件大小: 10MB

## 项目结构

```
src/
├── app/                 # Next.js App Router
│   ├── globals.css     # 全局样式
│   ├── layout.tsx      # 根布局
│   └── page.tsx        # 首页
├── components/         # React组件
│   ├── ui/            # shadcn/ui基础组件
│   ├── ImageUpload.tsx # 图片上传组件
│   └── ImageComparison.tsx # 图片对比主组件
├── hooks/             # 自定义Hooks
│   └── use-toast.ts   # Toast通知Hook
└── lib/               # 工具函数
    └── utils.ts       # 通用工具函数
```

## License

MIT
