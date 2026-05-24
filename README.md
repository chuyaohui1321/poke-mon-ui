# PokeMonUI

一个完整的口袋妖怪主题 React 组件库，包含 24+ 个高质量组件。

## 🎮 特性

- 🎨 **口袋妖怪主题配色** - 18种属性颜色、精灵球配色
- 📦 **24+ 组件** - 从基础按钮到复杂的表格、日期选择器
- 🔧 **TypeScript 支持** - 完整的类型定义
- 🎯 **Tailwind CSS** - 原子化样式，易于定制
- ♿ **可访问性** - 支持 ARIA 属性、键盘导航
- 📚 **完整文档** - 包含演示和使用示例
- 🚀 **可扩展** - 模块化设计，易于扩展

## 📦 安装

```bash
npm install poke-mon-ui
# 或者
yarn add poke-mon-ui
# 或者
pnpm add poke-mon-ui
```

### 依赖

确保你的项目已安装以下依赖：

```bash
npm install react react-dom date-fns clsx tailwind-merge
```

## 🚀 快速开始

1. 确保你的项目配置了 Tailwind CSS

2. 导入并使用组件：

```tsx
import { Button, Card, Badge } from 'poke-mon-ui';

function App() {
  return (
    <Card>
      <Card.Header>
        <h2>Hello Pokemon!</h2>
      </Card.Header>
      <Card.Body>
        <Badge type="fire">Fire</Badge>
        <Button variant="primary">Catch!</Button>
      </Card.Body>
    </Card>
  );
}
```

## 📚 组件列表

### 基础组件

- [Button](#button) - 按钮组件（8种变体，5种尺寸）
- [Card](#card) - 卡片组件（3种变体）
- [Badge](#badge) - 徽章组件（支持属性类型）
- [Avatar](#avatar) - 头像组件
- [Alert](#alert) - 提示框组件

### 表单组件

- [Input](#input) - 输入框
- [Textarea](#textarea) - 文本域
- [Switch](#switch) - 开关（精灵球风格）
- [Radio](#radio) - 单选框
- [Checkbox](#checkbox) - 复选框
- [Select](#select) - 下拉选择

### 交互组件

- [Modal](#modal) - 模态框
- [Drawer](#drawer) - 抽屉
- [Dropdown](#dropdown) - 下拉菜单
- [Popover](#popover) - 弹出框
- [Tooltip](#tooltip) - 工具提示

### 内容组件

- [Tabs](#tabs) - 标签页
- [Accordion](#accordion) - 折叠面板
- [Carousel](#carousel) - 轮播图
- [Breadcrumb](#breadcrumb) - 面包屑

### 数据组件

- [Table](#table) - 表格
- [Pagination](#pagination) - 分页
- [DatePicker](#datepicker) - 日期选择器

### 加载组件

- [Progress](#progress) - 进度条
- [Skeleton](#skeleton) - 骨架屏
- [Spinner](#spinner) - 加载动画
- [Loading](#loading) - 全屏加载

## 🎨 主题

PokeMonUI 使用口袋妖怪风格的颜色系统：

```js
// 主题色
red: '#FF0000'      // 精灵球红
blue: '#3B4CCA'     // 精灵球蓝
yellow: '#FFDE00'   // 精灵球黄

// 属性色（18种）
normal, fire, water, electric, grass, ice,
fighting, poison, ground, flying, psychic,
bug, rock, ghost, dragon, dark, steel, fairy
```

## 📖 文档

### Button

```tsx
<Button
  variant="primary"   // primary | secondary | outline | ghost | danger | success | warning | info
  size="md"          // xs | sm | md | lg | xl
  loading={false}
  disabled={false}
  leftIcon={<Icon />}
  rightIcon={<Icon />}
>
  按钮文本
</Button>
```

### Badge

```tsx
<Badge
  variant="default"
  size="md"
  type="fire"  // 使用属性颜色
>
  Badge
</Badge>
```

### Table

```tsx
<Table
  columns={[{ key: 'name', label: '名称' }]}
  data={[]}
  pagination={{
    currentPage: 1,
    totalPages: 5,
    onPageChange: (page) => console.log(page),
  }}
/>
```

## 🛠️ 开发

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建
npm run build

# 构建组件库
npm run build:lib

# 运行测试
npm run test

# 代码检查
npm run lint
```

## 📝 项目结构

```
poke-mon-ui/
├── src/
│   ├── components/       # 所有组件
│   │   ├── Button/
│   │   ├── Card/
│   │   └── ...
│   ├── lib/             # 工具函数
│   ├── types/           # 类型定义
│   ├── test/            # 测试
│   ├── App.tsx          # 演示应用
│   └── main.tsx
├── package.json
├── vite.config.ts
├── tailwind.config.js
└── tsconfig.json
```

## 🤝 贡献

欢迎贡献！请查看 [CONTRIBUTING.md](./CONTRIBUTING.md) 了解详情。

## 📄 许可证

MIT License - 详见 [LICENSE](./LICENSE)

## 🎮 致谢

- 感谢口袋妖怪为我们带来的美好回忆
- 感谢所有开源社区的贡献者

---

Gotta catch 'em all! 🎯
