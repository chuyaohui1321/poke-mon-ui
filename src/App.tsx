import React, { useState } from 'react';
import {
  Button,
  Card,
  Badge,
  Avatar,
  Alert,
  Input,
  Textarea,
  Switch,
  Radio,
  RadioGroup,
  Checkbox,
  CheckboxGroup,
  Select,
  Modal,
  Drawer,
  Dropdown,
  Popover,
  Tooltip,
  Tabs,
  TabList,
  Tab,
  TabPanel,
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
  Carousel,
  Breadcrumb,
  BreadcrumbItem,
  Table,
  Pagination,
  DatePicker,
  Progress,
  Skeleton,
  Spinner,
  Loading,
} from './components';
import { SAMPLE_POKEMON } from './lib/data';

const App: React.FC = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [switchValue, setSwitchValue] = useState(false);
  const [radioValue, setRadioValue] = useState('fire');
  const [checkboxValue, setCheckboxValue] = useState<string[]>(['grass']);
  const [selectValue, setSelectValue] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState('components');
  const [currentPage, setCurrentPage] = useState(1);
  const [date, setDate] = useState<Date | null>(null);
  const [loading, setLoading] = useState(false);

  const tableColumns = [
    { key: 'id', label: '#', sortable: true },
    { key: 'name', label: '名称', sortable: true },
    { key: 'types', label: '属性' },
    { key: 'actions', label: '操作' },
  ];

  const tableData = SAMPLE_POKEMON.map(pokemon => ({
    id: pokemon.id,
    name: pokemon.name,
    types: (
      <div className="flex gap-1">
        {pokemon.types.map(type => (
          <Badge key={type} type={type as any} size="sm">
            {type}
          </Badge>
        ))}
      </div>
    ),
    actions: (
      <div className="flex gap-2">
        <Button size="sm" variant="outline">查看</Button>
        <Button size="sm" variant="ghost">编辑</Button>
      </div>
    ),
  }));

  const carouselImages = [
    'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/1.png',
    'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/4.png',
    'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/7.png',
    'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/25.png',
  ];

  return (
    <div className="min-h-screen p-8">
      {/* Header */}
      <div className="max-w-7xl mx-auto mb-8">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-16 h-16 bg-gradient-to-br from-pokemon-red to-pokemon-darkRed rounded-full flex items-center justify-center animate-bounce-pokemon">
            <span className="text-white text-2xl font-bold">P</span>
          </div>
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-pokemon-red to-pokemon-blue bg-clip-text text-transparent">
              PokeMonUI - 完整组件库
            </h1>
            <p className="text-gray-600 mt-1">包含 24+ 个组件的口袋妖怪主题 React 组件库</p>
          </div>
        </div>
        <Breadcrumb className="mb-6">
          <BreadcrumbItem>首页</BreadcrumbItem>
          <BreadcrumbItem>组件</BreadcrumbItem>
          <BreadcrumbItem active>演示</BreadcrumbItem>
        </Breadcrumb>
      </div>

      <div className="max-w-7xl mx-auto">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabList className="mb-8">
            <Tab value="components">基础组件</Tab>
            <Tab value="forms">表单组件</Tab>
            <Tab value="interactive">交互组件</Tab>
            <Tab value="content">内容组件</Tab>
            <Tab value="data">数据组件</Tab>
            <Tab value="loading">加载组件</Tab>
          </TabList>

          {/* 基础组件 */}
          <TabPanel value="components">
            <div className="space-y-8">
              {/* Alerts */}
              <section>
                <h2 className="text-2xl font-bold mb-4 text-pokemon-blue">提示框 (Alert)</h2>
                <div className="space-y-4">
                  <Alert variant="success" title="成功！">
                    操作完成，一切正常！
                  </Alert>
                  <Alert variant="warning" title="警告">
                    请注意检查输入内容。
                  </Alert>
                  <Alert variant="danger" title="错误">
                    发生了错误，请重试。
                  </Alert>
                  <Alert variant="info" title="信息">
                    这是一条信息提示。
                  </Alert>
                </div>
              </section>

              {/* Buttons */}
              <section>
                <h2 className="text-2xl font-bold mb-4 text-pokemon-blue">按钮 (Button)</h2>
                <div className="space-y-4">
                  <div className="flex flex-wrap gap-3">
                    <Button variant="primary">Primary</Button>
                    <Button variant="secondary">Secondary</Button>
                    <Button variant="outline">Outline</Button>
                    <Button variant="ghost">Ghost</Button>
                    <Button variant="danger">Danger</Button>
                    <Button variant="success">Success</Button>
                    <Button variant="warning">Warning</Button>
                    <Button variant="info">Info</Button>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <Button size="xs">XS</Button>
                    <Button size="sm">SM</Button>
                    <Button size="md">MD</Button>
                    <Button size="lg">LG</Button>
                    <Button size="xl">XL</Button>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <Button loading>Loading</Button>
                    <Button disabled>Disabled</Button>
                    <Button leftIcon={<span>⚡</span>}>With Icon</Button>
                    <Button rightIcon={<span>🔮</span>}>With Icon</Button>
                  </div>
                </div>
              </section>

              {/* Badges & Avatars */}
              <div className="grid md:grid-cols-2 gap-8">
                <section>
                  <h2 className="text-2xl font-bold mb-4 text-pokemon-blue">徽章 (Badge)</h2>
                  <div className="flex flex-wrap gap-3">
                    <Badge variant="default">Default</Badge>
                    <Badge variant="primary">Primary</Badge>
                    <Badge variant="success">Success</Badge>
                    <Badge variant="warning">Warning</Badge>
                    <Badge variant="danger">Danger</Badge>
                    <Badge variant="info">Info</Badge>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <Badge type="fire">Fire</Badge>
                    <Badge type="water">Water</Badge>
                    <Badge type="grass">Grass</Badge>
                    <Badge type="electric">Electric</Badge>
                    <Badge type="psychic">Psychic</Badge>
                  </div>
                </section>

                <section>
                  <h2 className="text-2xl font-bold mb-4 text-pokemon-blue">头像 (Avatar)</h2>
                  <div className="flex items-end gap-4">
                    <Avatar size="xs" fallback="A" />
                    <Avatar size="sm" fallback="Pi" />
                    <Avatar size="md" fallback="Ch" />
                    <Avatar size="lg" fallback="As" />
                    <Avatar size="xl" fallback="Sk" type="fire" />
                  </div>
                </section>
              </div>

              {/* Cards */}
              <section>
                <h2 className="text-2xl font-bold mb-4 text-pokemon-blue">卡片 (Card)</h2>
                <div className="grid md:grid-cols-3 gap-6">
                  <Card variant="default">
                    <Card.Header>
                      <h3 className="font-bold text-lg">默认卡片</h3>
                    </Card.Header>
                    <Card.Body>
                      <p className="text-gray-600">这是一个默认风格的卡片组件。</p>
                    </Card.Body>
                    <Card.Footer>
                      <Button size="sm" variant="outline">操作</Button>
                    </Card.Footer>
                  </Card>
                  <Card variant="hoverable">
                    <Card.Header>
                      <h3 className="font-bold text-lg">可悬停卡片</h3>
                    </Card.Header>
                    <Card.Body>
                      <p className="text-gray-600">鼠标悬停会有特效！</p>
                    </Card.Body>
                  </Card>
                  <Card variant="outlined">
                    <Card.Header>
                      <h3 className="font-bold text-lg">边框卡片</h3>
                    </Card.Header>
                    <Card.Body>
                      <p className="text-gray-600">带有宝可梦风格边框的卡片。</p>
                    </Card.Body>
                  </Card>
                </div>
              </section>
            </div>
          </TabPanel>

          {/* 表单组件 */}
          <TabPanel value="forms">
            <div className="space-y-8">
              {/* Input & Textarea */}
              <div className="grid md:grid-cols-2 gap-8">
                <section>
                  <h2 className="text-2xl font-bold mb-4 text-pokemon-blue">输入框 (Input)</h2>
                  <div className="space-y-4">
                    <Input placeholder="默认输入框" />
                    <Input placeholder="带前缀" prefix={<span>🔍</span>} />
                    <Input placeholder="带后缀" suffix={<span>✨</span>} />
                    <Input placeholder="错误状态" error />
                    <Input placeholder="禁用状态" disabled />
                  </div>
                </section>
                <section>
                  <h2 className="text-2xl font-bold mb-4 text-pokemon-blue">文本域 (Textarea)</h2>
                  <div className="space-y-4">
                    <Textarea placeholder="请输入内容..." rows={3} />
                    <Textarea placeholder="错误状态" rows={2} error />
                    <Textarea placeholder="禁用状态" rows={2} disabled />
                  </div>
                </section>
              </div>

              {/* Switch, Radio, Checkbox */}
              <div className="grid md:grid-cols-3 gap-8">
                <section>
                  <h2 className="text-2xl font-bold mb-4 text-pokemon-blue">开关 (Switch)</h2>
                  <div className="space-y-4">
                    <Switch checked={switchValue} onChange={setSwitchValue} label="启用通知" />
                    <Switch label="小号开关" size="sm" />
                    <Switch label="大号开关" size="lg" />
                    <Switch label="禁用" disabled />
                  </div>
                </section>
                <section>
                  <h2 className="text-2xl font-bold mb-4 text-pokemon-blue">单选框 (Radio)</h2>
                  <RadioGroup value={radioValue} onValueChange={setRadioValue}>
                    <Radio value="fire" label="火系" />
                    <Radio value="water" label="水系" />
                    <Radio value="grass" label="草系" />
                    <Radio value="electric" label="电系" disabled />
                  </RadioGroup>
                </section>
                <section>
                  <h2 className="text-2xl font-bold mb-4 text-pokemon-blue">复选框 (Checkbox)</h2>
                  <CheckboxGroup value={checkboxValue} onValueChange={setCheckboxValue}>
                    <Checkbox value="grass" label="草系" />
                    <Checkbox value="poison" label="毒系" />
                    <Checkbox value="fire" label="火系" />
                    <Checkbox value="water" label="水系" disabled />
                  </CheckboxGroup>
                </section>
              </div>

              {/* Select */}
              <section>
                <h2 className="text-2xl font-bold mb-4 text-pokemon-blue">下拉选择 (Select)</h2>
                <div className="max-w-xs">
                  <Select
                    options={[
                      { value: '1', label: '妙蛙种子' },
                      { value: '4', label: '小火龙' },
                      { value: '7', label: '杰尼龟' },
                      { value: '25', label: '皮卡丘' },
                    ]}
                    placeholder="选择你的初始宝可梦"
                    value={selectValue}
                    onChange={setSelectValue}
                  />
                </div>
              </section>
            </div>
          </TabPanel>

          {/* 交互组件 */}
          <TabPanel value="interactive">
            <div className="space-y-8">
              {/* Modal & Drawer */}
              <div className="flex flex-wrap gap-4">
                <Button onClick={() => setModalOpen(true)}>打开模态框</Button>
                <Button variant="outline" onClick={() => setDrawerOpen(true)}>打开抽屉</Button>
              </div>

              <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="欢迎使用 PokeMonUI">
                <p className="text-gray-600 mb-4">这是一个完整的口袋妖怪主题组件库！</p>
                <p className="text-gray-600">包含 24+ 个高质量组件。</p>
              </Modal>

              <Drawer open={drawerOpen} onClose={() => setDrawerOpen(false)} title="宝可梦设置" position="right">
                <div className="space-y-4">
                  <p className="text-gray-600">这里可以放置各种设置选项。</p>
                  <Switch label="启用音效" />
                  <Switch label="显示动画" defaultChecked />
                </div>
              </Drawer>

              {/* Dropdown, Popover, Tooltip */}
              <div className="flex flex-wrap gap-6">
                <Dropdown
                  trigger={<Button variant="outline">下拉菜单</Button>}
                  items={[
                    { label: '查看详情', onClick: () => console.log('查看') },
                    { label: '编辑', onClick: () => console.log('编辑') },
                    { label: '删除', onClick: () => console.log('删除'), danger: true },
                  ]}
                />
                <Popover
                  trigger={<Button variant="outline">弹出框</Button>}
                  content={
                    <div className="p-2">
                      <p className="font-bold">宝可梦图鉴</p>
                      <p className="text-sm text-gray-600">收录了1000+种宝可梦</p>
                    </div>
                  }
                />
                <Tooltip content="这是一个工具提示！">
                  <Button variant="outline">鼠标悬停</Button>
                </Tooltip>
              </div>
            </div>
          </TabPanel>

          {/* 内容组件 */}
          <TabPanel value="content">
            <div className="space-y-8">
              {/* Carousel */}
              <section>
                <h2 className="text-2xl font-bold mb-4 text-pokemon-blue">轮播图 (Carousel)</h2>
                <div className="max-w-2xl mx-auto">
                  <Carousel images={carouselImages} autoplay={3000} />
                </div>
              </section>

              {/* Accordion */}
              <section>
                <h2 className="text-2xl font-bold mb-4 text-pokemon-blue">折叠面板 (Accordion)</h2>
                <div className="max-w-2xl">
                  <Accordion type="single">
                    <AccordionItem value="1">
                      <AccordionTrigger>什么是口袋妖怪？</AccordionTrigger>
                      <AccordionContent>
                        口袋妖怪是一款由Game Freak开发的角色扮演游戏，玩家作为宝可梦训练家，收集并培养各种宝可梦。
                      </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="2">
                      <AccordionTrigger>有多少种属性？</AccordionTrigger>
                      <AccordionContent>
                        目前共有18种宝可梦属性，包括普通、火、水、电、草、冰、格斗、毒、地面、飞行、超能力、虫、岩石、幽灵、龙、恶、钢、妖精。
                      </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="3">
                      <AccordionTrigger>如何选择初始宝可梦？</AccordionTrigger>
                      <AccordionContent>
                        通常在每个地区，训练家可以从草系、火系、水系三种宝可梦之中选择一个作为初始伙伴。
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                </div>
              </section>
            </div>
          </TabPanel>

          {/* 数据组件 */}
          <TabPanel value="data">
            <div className="space-y-8">
              {/* Table */}
              <section>
                <h2 className="text-2xl font-bold mb-4 text-pokemon-blue">表格 (Table)</h2>
                <Card>
                  <Card.Body>
                    <Table
                      columns={tableColumns}
                      data={tableData}
                      pagination={{
                        currentPage,
                        totalPages: 5,
                        onPageChange: setCurrentPage,
                      }}
                    />
                  </Card.Body>
                </Card>
              </section>

              {/* Date Picker & Pagination */}
              <div className="grid md:grid-cols-2 gap-8">
                <section>
                  <h2 className="text-2xl font-bold mb-4 text-pokemon-blue">日期选择器 (DatePicker)</h2>
                  <Card>
                    <Card.Body>
                      <DatePicker value={date} onChange={setDate} placeholder="选择日期" />
                      {date && <p className="mt-4 text-gray-600">选中: {date.toLocaleDateString()}</p>}
                    </Card.Body>
                  </Card>
                </section>
                <section>
                  <h2 className="text-2xl font-bold mb-4 text-pokemon-blue">分页 (Pagination)</h2>
                  <Card>
                    <Card.Body>
                      <Pagination
                        currentPage={currentPage}
                        totalPages={10}
                        onPageChange={setCurrentPage}
                      />
                    </Card.Body>
                  </Card>
                </section>
              </div>
            </div>
          </TabPanel>

          {/* 加载组件 */}
          <TabPanel value="loading">
            <div className="space-y-8">
              {/* Progress */}
              <section>
                <h2 className="text-2xl font-bold mb-4 text-pokemon-blue">进度条 (Progress)</h2>
                <div className="space-y-4 max-w-lg">
                  <Progress value={25} variant="primary" showLabel />
                  <Progress value={50} variant="success" type="grass" showLabel />
                  <Progress value={75} variant="warning" type="fire" showLabel />
                  <Progress value={100} variant="danger" type="water" showLabel />
                </div>
              </section>

              {/* Spinner & Skeleton */}
              <div className="grid md:grid-cols-2 gap-8">
                <section>
                  <h2 className="text-2xl font-bold mb-4 text-pokemon-blue">加载动画 (Spinner)</h2>
                  <div className="flex items-center gap-6">
                    <Spinner size="sm" />
                    <Spinner size="md" />
                    <Spinner size="lg" />
                    <Spinner size="xl" variant="pokemon" type="fire" />
                  </div>
                </section>
                <section>
                  <h2 className="text-2xl font-bold mb-4 text-pokemon-blue">骨架屏 (Skeleton)</h2>
                  <div className="space-y-3">
                    <Skeleton variant="text" width="80%" />
                    <Skeleton variant="text" width="100%" />
                    <Skeleton variant="rectangle" height="120px" />
                    <div className="flex gap-3">
                      <Skeleton variant="circle" width={48} height={48} />
                      <div className="flex-1 space-y-2">
                        <Skeleton variant="text" width="60%" />
                        <Skeleton variant="text" width="40%" />
                      </div>
                    </div>
                  </div>
                </section>
              </div>

              {/* Full Loading */}
              <section>
                <h2 className="text-2xl font-bold mb-4 text-pokemon-blue">全屏加载 (Loading)</h2>
                <div className="space-y-4">
                  <Button
                    onClick={() => {
                      setLoading(true);
                      setTimeout(() => setLoading(false), 2000);
                    }}
                  >
                    模拟加载
                  </Button>
                  {loading && <Loading text="正在加载宝可梦数据..." />}
                </div>
              </section>
            </div>
          </TabPanel>
        </Tabs>
      </div>

      {/* Footer */}
      <footer className="max-w-7xl mx-auto mt-16 pt-8 border-t border-gray-200 text-center text-gray-500">
        <p>© 2024 PokeMonUI - 口袋妖怪主题组件库</p>
        <p className="text-sm mt-2">使用 React + TypeScript + Tailwind CSS 构建</p>
      </footer>
    </div>
  );
};

export default App;
