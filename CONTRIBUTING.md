# 贡献指南

感谢你有兴趣为 PokeMonUI 做贡献！

## 📋 行为准则

### 我们的承诺

为了营造开放和友好的环境，我们承诺：
- 尊重不同的观点和经验
- 优雅地接受建设性批评
- 关注对社区最有利的事情
- 对其他社区成员表示友善

## 🚀 开始之前

### 技术栈

- React 18
- TypeScript
- Tailwind CSS
- Vite
- Vitest（测试）

### 开发设置

1. Fork 并克隆仓库

```bash
git clone https://github.com/your-username/poke-mon-ui.git
cd poke-mon-ui
```

2. 安装依赖

```bash
npm install
```

3. 启动开发服务器

```bash
npm run dev
```

4. 运行测试

```bash
npm run test
```

## 📝 贡献类型

### 1. Bug 修复

发现 Bug？请先检查 [Issues](../../issues) 是否已经报告。
如果没有，创建一个新的 Issue 并包含：
- 清晰的标题
- 复现步骤
- 预期行为
- 实际行为
- 环境信息（浏览器、Node版本等）

### 2. 新功能

想要添加新组件或功能？
- 先创建 Issue 讨论你的想法
- 等待维护者反馈
- 然后开始实现

### 3. 文档改进

- 修复拼写错误
- 改进示例
- 添加教程
- 翻译文档

## 🏗️ 代码规范

### 组件结构

每个组件应该有：

```
src/components/YourComponent/
├── YourComponent.tsx  # 组件实现
├── index.ts          # 导出
└── YourComponent.test.tsx  # 测试（可选但推荐）
```

### 代码风格

- 使用 TypeScript
- 遵循现有的 ESLint 规则
- 组件使用 `forwardRef`
- 使用 `cn()` 工具函数合并类名
- 提供完整的类型定义

### 提交规范

我们使用 Conventional Commits：

```
<type>(<scope>): <subject>

<description>
```

类型（type）：
- `feat`: 新功能
- `fix`: 修复
- `docs`: 文档
- `style`: 格式
- `refactor`: 重构
- `test`: 测试
- `chore`: 构建/工具

示例：
```
feat(button): add loading state
fix(card): fix hover effect on mobile
docs(readme): update installation guide
```

## 🎨 设计规范

### 口袋妖怪主题

- 使用 `tailwind.config.js` 中定义的颜色
- 属性徽章使用对应的属性颜色
- 动画要有趣但不干扰
- 保持可爱但专业的风格

### 可访问性

- 添加必要的 ARIA 属性
- 支持键盘导航
- 确保足够的对比度
- 添加 `data-testid` 用于测试

## 📄 Pull Request 流程

1. 创建一个新分支
   ```bash
   git checkout -b feat/your-feature
   ```

2. 提交你的更改
   ```bash
   git add .
   git commit -m "feat: your amazing feature"
   ```

3. 推送到你的 Fork
   ```bash
   git push origin feat/your-feature
   ```

4. 创建 Pull Request
   - 清晰的标题和描述
   - 关联相关 Issue
   - 添加截图（如果有UI变化）

## 🙋 需要帮助？

- 有问题？创建 Issue
- 想讨论？开启 Discussion

---

再次感谢你的贡献！💖
