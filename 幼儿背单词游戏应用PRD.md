# 幼儿背单词游戏应用 - 产品需求文档 (PRD)

## 1. 项目概述

### 1.1 项目背景
幼儿英语学习过程中，传统的背单词方式枯燥乏味，容易让孩子失去学习兴趣。本项目旨在通过游戏化的方式，让幼儿在轻松愉快的环境中接触和学习英语单词，培养英语学习的兴趣和信心。

### 1.2 项目目标
- **趣味性**: 将背单词过程转化为有趣的游戏体验
- **教育性**: 确保学习效果，建立正确的发音和拼写认知
- **激励性**: 通过奖励机制保持孩子的学习动力
- **适应性**: 根据孩子的学习进度动态调整难度

### 1.3 目标用户
- **主要用户**: 3-8岁幼儿
- **次要用户**: 家长（查看学习进度、设置学习内容）

## 2. 核心设计原则

### 2.1 儿童友好设计
- **视觉设计**: 鲜艳的色彩、可爱的卡通形象、简洁的界面
- **交互设计**: 大按钮、简单手势、语音引导
- **内容设计**: 贴近幼儿生活的词汇主题

### 2.2 游戏化学习
- **即时反馈**: 每次操作都有视觉和听觉反馈
- **渐进挑战**: 从简单到复杂的难度梯度
- **成就系统**: 徽章、星星、等级等奖励机制

### 2.3 情感关怀
- **鼓励式反馈**: 错误时给予鼓励，成功时大力表扬
- **无压力学习**: 允许重试，不设置惩罚机制
- **个性化进度**: 根据孩子能力调整学习节奏

## 3. 功能需求

### 3.1 学习模块

#### 3.1.1 主题词汇库（前端存储）
```javascript
// 词汇数据存储在本地
const vocabularyData = {
  animals: [
    { word: "cat", image: "cat.png", audio: "cat.mp3", translation: "猫" },
    { word: "dog", image: "dog.png", audio: "dog.mp3", translation: "狗" },
    // ...更多动物单词
  ],
  fruits: [
    { word: "apple", image: "apple.png", audio: "apple.mp3", translation: "苹果" },
    { word: "banana", image: "banana.png", audio: "banana.mp3", translation: "香蕉" },
    // ...更多水果单词
  ],
  // ...更多主题
}
```

#### 3.1.2 单词学习流程
1. **单词展示**: 图片 + 单词 + 发音
2. **跟读练习**: 录音对比标准发音（使用Web Audio API）
3. **拼写游戏**: 拖拽字母组成单词
4. **记忆测试**: 图片选择对应单词

### 3.2 游戏模块

#### 3.2.1 单词泡泡龙
- 泡泡中包含字母，点击组成目标单词
- 时间限制内完成获得星星奖励
- 失败可重试，降低时间压力

#### 3.2.2 记忆翻翻卡
- 配对单词和图片的翻牌游戏
- 逐步增加卡片数量
- 记录最佳完成时间

#### 3.2.3 单词拼图
- 将打乱的字母拖到正确位置
- 提供字母发音提示
- 完成拼图展示动画奖励

#### 3.2.4 单词寻宝
- 在场景中寻找隐藏的单词物品
- 点击物品学习对应单词
- 收集所有物品解锁新场景

### 3.3 测试与评估

#### 3.3.1 温和测试机制
- **无惩罚测试**: 错误不会扣分，只记录正确率
- **渐进难度**: 根据学习进度调整测试难度
- **鼓励重试**: 测试失败可立即重试

#### 3.3.2 测试类型
- **听力测试**: 听发音选择正确图片
- **拼写测试**: 看图片拼写单词
- **理解测试**: 句子填空选择正确单词

### 3.4 奖励系统

#### 3.4.1 即时奖励
- **星星收集**: 每完成一个任务获得星星
- **进度条**: 可视化学习进度
- **音效反馈**: 成功时的欢呼声

#### 3.4.2 成就系统
- **学习徽章**: 完成特定主题获得徽章
- **等级提升**: 积累经验值升级
- **解锁内容**: 高等级解锁新游戏和主题

#### 3.4.3 虚拟宠物
- 陪伴学习的卡通宠物
- 喂食星星让宠物成长
- 宠物表情反映学习状态

### 3.5 数据存储（纯前端）

#### 3.5.1 本地存储结构
```javascript
// 使用localStorage存储用户数据
const userData = {
  profile: {
    name: "小朋友",
    level: 1,
    totalStars: 150,
    currentPet: "panda"
  },
  progress: {
    completedThemes: ["animals", "fruits"],
    wordMastery: {
      "cat": { attempts: 5, correct: 4, lastPracticed: "2025-11-24" },
      "dog": { attempts: 3, correct: 2, lastPracticed: "2025-11-23" }
    },
    gameScores: {
      "bubbleGame": { bestScore: 85, playCount: 10 },
      "memoryGame": { bestTime: 45, playCount: 8 }
    }
  },
  achievements: {
    badges: ["animalExpert", "fruitMaster"],
    unlockedGames: ["bubbleGame", "memoryGame", "puzzleGame"]
  },
  settings: {
    soundEnabled: true,
    voiceGuidance: true,
    difficulty: "medium",
    dailyLimit: 30 // 分钟
  }
}
```

#### 3.5.2 数据持久化
- **localStorage**: 存储用户进度和设置
- **IndexedDB**: 存储词汇库和资源文件
- **缓存策略**: Service Worker缓存关键资源

### 3.6 家长功能

#### 3.6.1 学习监控
- **进度报告**: 学习统计和成就展示
- **能力分析**: 单词掌握情况可视化
- **时间统计**: 学习时长统计

#### 3.6.2 个性化设置
- **难度调整**: 手动调整游戏难度
- **主题选择**: 选择学习主题
- **时间限制**: 设置每日学习时间

#### 3.6.3 安全设置
- **无广告环境**: 纯净的学习环境
- **隐私保护**: 所有数据本地存储
- **离线模式**: 完全支持离线学习

## 4. 技术架构

### 4.1 纯前端架构
```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   用户界面      │───▶│  游戏引擎      │───▶│  本地存储      │
│ (React组件)     │    │ (游戏逻辑)     │    │ (localStorage)  │
└─────────────────┘    └─────────────────┘    └─────────────────┘
         │                        │                        │
         ▼                        ▼                        ▼
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│  语音处理       │    │  动画系统      │    │  资源管理      │
│ (Web Audio API) │    │ (CSS/Canvas)    │    │ (IndexedDB)     │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

### 4.2 技术栈选择

#### 4.2.1 前端技术
- **框架**: React + TypeScript
- **状态管理**: Zustand (轻量级状态管理)
- **样式**: Styled Components + CSS动画
- **路由**: React Router (单页面应用)
- **音频**: Web Audio API + Web Speech API
- **存储**: localStorage + IndexedDB
- **部署**: PWA (渐进式网页应用)

#### 4.2.2 游戏开发
- **Canvas游戏**: 使用Canvas API开发游戏
- **物理引擎**: 简单的2D物理效果
- **动画系统**: CSS动画 + requestAnimationFrame

#### 4.2.3 移动端适配
- **响应式设计**: 适配平板和手机
- **触摸优化**: 针对触摸屏优化交互
- **PWA特性**: 添加到主屏幕、离线使用

## 5. 核心功能实现

### 5.1 游戏引擎架构

#### 5.1.1 单词泡泡龙游戏
```javascript
class BubbleGame {
  constructor() {
    this.canvas = null;
    this.ctx = null;
    this.bubbles = [];
    this.targetWord = '';
    this.selectedLetters = [];
  }

  // 生成字母泡泡
  generateBubbles(word, difficulty) {
    const letters = word.split('');
    const distractors = this.generateDistractors(letters, difficulty);
    this.bubbles = [...letters, ...distractors]
      .sort(() => Math.random() - 0.5)
      .map((letter, index) => ({
        letter,
        x: this.randomPosition().x,
        y: this.randomPosition().y,
        radius: 30,
        isTarget: letters.includes(letter)
      }));
  }

  // 检查完成状态
  checkCompletion() {
    const userWord = this.selectedLetters.join('');
    return userWord === this.targetWord;
  }
}
```

#### 5.1.2 记忆翻翻卡游戏
```javascript
class MemoryGame {
  constructor() {
    this.cards = [];
    this.flippedCards = [];
    this.matchedPairs = 0;
  }

  // 初始化卡片
  initializeCards(words, difficulty) {
    const cardPairs = words.map(word => [
      { type: 'word', content: word, id: `${word}-word` },
      { type: 'image', content: this.getImage(word), id: `${word}-image` }
    ]).flat();

    this.cards = cardPairs
      .sort(() => Math.random() - 0.5)
      .map((card, index) => ({
        ...card,
        index,
        isFlipped: false,
        isMatched: false
      }));
  }

  // 检查匹配
  checkMatch(card1, card2) {
    const baseWord = card1.id.split('-')[0];
    return card2.id.startsWith(baseWord);
  }
}
```

### 5.2 数据管理

#### 5.2.1 本地存储管理器
```javascript
class StorageManager {
  // 保存用户进度
  static saveProgress(progressData) {
    const existing = this.getProgress();
    const updated = { ...existing, ...progressData };
    localStorage.setItem('wordGameProgress', JSON.stringify(updated));
  }

  // 获取用户进度
  static getProgress() {
    const stored = localStorage.getItem('wordGameProgress');
    return stored ? JSON.parse(stored) : this.getDefaultProgress();
  }

  // 保存设置
  static saveSettings(settings) {
    localStorage.setItem('wordGameSettings', JSON.stringify(settings));
  }

  // 导出数据（家长功能）
  static exportData() {
    const progress = this.getProgress();
    const settings = this.getSettings();
    return { progress, settings, exportDate: new Date().toISOString() };
  }
}
```

### 5.3 语音功能

#### 5.3.1 语音播放和录制
```javascript
class SpeechManager {
  // 播放单词发音
  static async playWord(word) {
    const audio = new Audio(`/audio/${word}.mp3`);
    await audio.play();
  }

  // 录制用户发音
  static async recordUserSpeech() {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      const audioChunks = [];

      return new Promise((resolve) => {
        mediaRecorder.ondataavailable = (event) => {
          audioChunks.push(event.data);
        };

        mediaRecorder.onstop = () => {
          const audioBlob = new Blob(audioChunks, { type: 'audio/wav' });
          resolve(audioBlob);
        };

        mediaRecorder.start();
        setTimeout(() => mediaRecorder.stop(), 3000); // 录制3秒
      });
    } catch (error) {
      console.warn('语音录制不可用:', error);
      return null;
    }
  }
}
```

## 6. 用户体验设计

### 6.1 界面设计原则

#### 6.1.1 视觉设计
- **色彩方案**: 明亮、饱和的儿童色彩
- **字体选择**: 圆润易读的字体（如Comic Sans MS）
- **图标设计**: 简洁明了的卡通图标
- **动画效果**: 流畅有趣的交互动画

#### 6.1.2 布局设计
- **简化导航**: 最少化菜单层级
- **大目标区域**: 适合幼儿操作的大按钮
- **一致性**: 统一的交互模式
- **引导性**: 清晰的视觉引导

### 6.2 交互设计

#### 6.2.1 操作方式
- **点击/触摸**: 主要交互方式
- **拖拽**: 字母拼写游戏
- **语音**: 跟读练习
- **手势**: 简单的手势操作

#### 6.2.2 反馈机制
- **视觉反馈**: 按钮按下效果、成功动画
- **听觉反馈**: 背景音乐、音效、语音提示
- **触觉反馈**: 设备振动（如支持）

## 7. 内容设计

### 7.1 词汇分级体系

#### 7.1.1 难度等级
- **Level 1** (3-4岁): 单音节单词，常见物品
- **Level 2** (4-5岁): 双音节单词，基础概念
- **Level 3** (5-6岁): 多音节单词，抽象概念
- **Level 4** (6-8岁): 简单短语，基础句型

#### 7.1.2 主题分类
- **基础认知**: 颜色、形状、数字、字母
- **日常生活**: 家庭、食物、玩具、服装
- **自然环境**: 动物、植物、天气、季节
- **社会交往**: 问候、情感、活动、场所

### 7.2 学习路径设计

#### 7.2.1 螺旋式学习
- **重复强化**: 重要单词在不同情境中重复出现
- **渐进复杂**: 从单词到短语的渐进学习
- **情境关联**: 相关单词组成情境学习单元

#### 7.2.2 个性化路径
- **能力评估**: 初始能力测试确定起点
- **动态调整**: 根据表现调整后续内容
- **兴趣引导**: 根据选择偏好推荐内容

## 8. 游戏机制设计

### 8.1 挑战平衡机制

#### 8.1.1 难度曲线
- **平滑过渡**: 难度变化平缓自然
- **成功保证**: 确保80%的成功率维持信心
- **适度挑战**: 20%的挑战内容促进成长

#### 8.1.2 失败处理
- **无惩罚设计**: 失败不扣分、不批评
- **鼓励重试**: "再试一次"的积极引导
- **降低难度**: 连续失败时自动降低难度

### 8.2 激励循环

#### 8.2.1 短期激励
- **即时反馈**: 每步操作都有积极反馈
- **小目标**: 可快速完成的迷你任务
- **收集乐趣**: 星星、贴纸等收集元素

#### 8.2.2 长期激励
- **进度可视化**: 清晰的学习进度展示
- **成就解锁**: 里程碑式的成就奖励
- **社交元素**: 与虚拟宠物互动成长

## 9. 性能优化

### 9.1 资源管理
- **图片优化**: WebP格式、响应式图片
- **音频压缩**: 适当的音质和文件大小
- **缓存策略**: Service Worker缓存关键资源

### 9.2 加载优化
- **渐进加载**: 关键内容优先加载
- **懒加载**: 非关键资源延迟加载
- **代码分割**: React.lazy按路由分割

### 9.3 内存管理
- **资源清理**: 及时释放不用的资源
- **数据压缩**: 本地存储数据压缩
- **垃圾回收**: 主动触发GC优化内存

## 10. 测试策略

### 10.1 功能测试
- **游戏逻辑测试**: 各游戏模块功能验证
- **语音功能测试**: 录音、播放、识别测试
- **跨设备测试**: 不同设备兼容性测试

### 10.2 用户体验测试
- **儿童可用性测试**: 实际幼儿操作测试
- **家长反馈收集**: 家长使用体验调研
- **学习效果评估**: 前后单词掌握度对比

### 10.3 性能测试
- **加载速度测试**: 各页面加载时间
- **内存使用测试**: 长时间使用内存占用
- **网络适应性**: 弱网环境表现

## 11. 部署方案

### 11.1 静态网站部署
- **GitHub Pages**: 免费静态网站托管
- **Netlify**: 自动化部署和CDN
- **Vercel**: 快速部署和全球加速

### 11.2 PWA特性
- **Service Worker**: 离线功能支持
- **App Manifest**: 添加到主屏幕
- **推送通知**: 学习提醒（可选）

### 11.3 资源优化
- **CDN分发**: 静态资源全球加速
- **图片压缩**: 自动化图片优化
- **代码压缩**: 生产环境代码压缩

## 12. 项目里程碑

### 12.1 第一阶段 (4周)
- [ ] 核心游戏引擎开发
- [ ] 基础词汇库建设
- [ ] 用户界面设计
- [ ] 语音功能实现

### 12.2 第二阶段 (3周)
- [ ] 游戏模块完善
- [ ] 奖励系统开发
- [ ] 本地存储实现
- [ ] 基础测试完成

### 12.3 第三阶段 (2周)
- [ ] 用户体验优化
- [ ] 性能调优
- [ ] 用户测试
- [ ] 正式上线

## 13. 成功指标

### 13.1 用户体验指标
- **参与度**: 平均每日使用时长 > 15分钟
- **留存率**: 7日留存率 > 60%
- **完成率**: 游戏任务完成率 > 85%

### 13.2 学习效果指标
- **单词掌握**: 学习后单词识别正确率提升
- **学习兴趣**: 用户主动学习意愿增强
- **家长满意度**: 家长推荐意愿

### 13.3 技术性能指标
- **加载时间**: 首屏加载 < 2秒
- **响应时间**: 交互响应 < 100ms
- **离线可用**: 完全支持离线使用

---

**文档版本**: v1.0
**创建日期**: 2025-11-24
**最后更新**: 2025-11-24
**负责人**: 产品团队