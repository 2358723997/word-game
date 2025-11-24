# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 项目概述

这是一个专为3-8岁幼儿设计的英语单词学习游戏应用，采用游戏化方式让幼儿在轻松愉快的环境中学习英语单词。项目采用纯前端架构，支持离线使用。

## 技术架构

### 核心架构
- **纯前端应用**: React + TypeScript + PWA
- **状态管理**: Zustand（轻量级状态管理）
- **样式方案**: Styled Components + CSS动画
- **路由管理**: React Router
- **音频处理**: Web Audio API + Web Speech API
- **数据存储**: localStorage + IndexedDB
- **游戏引擎**: Canvas API + 自定义游戏逻辑

### 项目结构（规划）
```
word-game/
├── frontend/                    # 前端应用
│   ├── public/                 # 静态资源
│   │   ├── audio/             # 单词发音文件
│   │   ├── images/            # 图片资源
│   │   └── manifest.json      # PWA配置
│   ├── src/
│   │   ├── components/        # 可复用组件
│   │   │   ├── games/         # 游戏组件
│   │   │   ├── learning/      # 学习组件
│   │   │   └── ui/            # UI基础组件
│   │   ├── hooks/             # 自定义Hooks
│   │   ├── stores/            # Zustand状态管理
│   │   ├── utils/             # 工具函数
│   │   ├── types/             # TypeScript类型定义
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── package.json
│   ├── tsconfig.json
│   ├── tailwind.config.js     # shadcn/ui配置
│   └── vite.config.ts         # 构建配置
└── docs/                      # 文档
    └── 幼儿背单词游戏应用PRD.md
```

## 核心功能模块

### 学习模块
- **单词展示**: 图片 + 单词 + 发音
- **跟读练习**: 录音对比标准发音
- **拼写游戏**: 拖拽字母组成单词
- **记忆测试**: 图片选择对应单词

### 游戏模块
- **单词泡泡龙**: 点击字母泡泡组成目标单词
- **记忆翻翻卡**: 配对单词和图片的翻牌游戏
- **单词拼图**: 拖拽字母到正确位置
- **单词寻宝**: 在场景中寻找隐藏的单词物品

### 数据管理
- **本地存储**: localStorage存储用户进度和设置
- **资源存储**: IndexedDB存储词汇库和资源文件
- **缓存策略**: Service Worker缓存关键资源

## 开发环境设置

### 前端开发
```bash
# 安装依赖
npm install

# 开发服务器
npm run dev

# 构建生产版本
npm run build

# 预览生产构建
npm run preview
```

### 技术栈依赖
- **React 18+** + TypeScript
- **Vite** 作为构建工具
- **Zustand** 状态管理
- **React Router** 路由
- **Styled Components** 样式
- **Web Audio API** 音频处理

## 开发约定

### 组件设计原则
- 使用函数式组件和React Hooks
- 遵循单一职责原则
- 组件命名使用PascalCase
- 游戏组件继承自基础游戏引擎

### 状态管理
- 使用Zustand进行状态管理
- 状态按功能模块划分
- 游戏状态与UI状态分离

### 游戏开发
- 游戏逻辑与渲染分离
- 使用Canvas API进行游戏渲染
- 实现游戏状态机管理游戏流程

### 数据模型
```typescript
// 用户数据模型
interface UserData {
  profile: UserProfile;
  progress: LearningProgress;
  achievements: Achievements;
  settings: UserSettings;
}

// 单词数据模型
interface WordData {
  word: string;
  image: string;
  audio: string;
  translation: string;
  difficulty: number;
}
```

## 测试策略

### 功能测试
- 游戏逻辑测试
- 语音功能测试
- 跨设备兼容性测试

### 用户体验测试
- 儿童可用性测试
- 家长反馈收集
- 学习效果评估

## 部署方案

### 静态部署
- **GitHub Pages**: 免费静态网站托管
- **Netlify**: 自动化部署和CDN
- **Vercel**: 快速部署和全球加速

### PWA特性
- Service Worker离线支持
- App Manifest添加到主屏幕
- 推送通知学习提醒

## 注意事项

- 所有数据存储在本地，确保隐私保护
- 支持完全离线使用
- 针对触摸屏优化交互
- 使用儿童友好的视觉设计和交互方式
- 实现无惩罚学习机制，错误时给予鼓励