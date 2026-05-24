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
  // DatePicker,
  Progress,
  Skeleton,
  Spinner,
  Loading,
} from './components';
import { SAMPLE_POKEMON } from './lib/data';

// 组件分类数据
const componentCategories = [
  {
    name: '基础组件',
    components: [
      { id: 'button', name: 'Button 按钮', icon: '⚡' },
      { id: 'card', name: 'Card 卡片', icon: '📇' },
      { id: 'badge', name: 'Badge 徽章', icon: '🏷️' },
      { id: 'avatar', name: 'Avatar 头像', icon: '👤' },
      { id: 'alert', name: 'Alert 提示框', icon: '💡' },
    ],
  },
  {
    name: '表单组件',
    components: [
      { id: 'input', name: 'Input 输入框', icon: '🔤' },
      { id: 'textarea', name: 'Textarea 文本域', icon: '📝' },
      { id: 'switch', name: 'Switch 开关', icon: '🔛' },
      { id: 'radio', name: 'Radio 单选框', icon: '🔘' },
      { id: 'checkbox', name: 'Checkbox 复选框', icon: '☑️' },
      { id: 'select', name: 'Select 下拉选择', icon: '📋' },
    ],
  },
  {
    name: '交互组件',
    components: [
      { id: 'modal', name: 'Modal 模态框', icon: '🪟' },
      { id: 'drawer', name: 'Drawer 抽屉', icon: '📤' },
      { id: 'dropdown', name: 'Dropdown 下拉菜单', icon: '🔽' },
      { id: 'popover', name: 'Popover 弹出框', icon: '💬' },
      { id: 'tooltip', name: 'Tooltip 工具提示', icon: '❓' },
    ],
  },
  {
    name: '内容组件',
    components: [
      { id: 'tabs', name: 'Tabs 标签页', icon: '📑' },
      { id: 'accordion', name: 'Accordion 折叠面板', icon: '📂' },
      { id: 'carousel', name: 'Carousel 轮播图', icon: '🎠' },
      { id: 'breadcrumb', name: 'Breadcrumb 面包屑', icon: '🍞' },
    ],
  },
  {
    name: '数据组件',
    components: [
      { id: 'table', name: 'Table 表格', icon: '📊' },
      { id: 'pagination', name: 'Pagination 分页', icon: '📄' },
      // { id: 'datepicker', name: 'DatePicker 日期选择器', icon: '📅' },
    ],
  },
  {
    name: '加载组件',
    components: [
      { id: 'progress', name: 'Progress 进度条', icon: '📈' },
      { id: 'skeleton', name: 'Skeleton 骨架屏', icon: '💀' },
      { id: 'spinner', name: 'Spinner 加载动画', icon: '🌀' },
      { id: 'loading', name: 'Loading 全屏加载', icon: '⏳' },
    ],
  },
];

// 组件示例页面组件
const ButtonDemo = () => (
  <div className="space-y-8">
    <h2 className="text-3xl font-bold text-pokemon-red">Button 按钮</h2>
    <div className="space-y-4">
      <h3 className="text-xl font-bold text-pokemon-blue">变体</h3>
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
    </div>
    <div className="space-y-4">
      <h3 className="text-xl font-bold text-pokemon-blue">尺寸</h3>
      <div className="flex flex-wrap gap-3 items-center">
        <Button size="xs">XS</Button>
        <Button size="sm">SM</Button>
        <Button size="md">MD</Button>
        <Button size="lg">LG</Button>
        <Button size="xl">XL</Button>
      </div>
    </div>
    <div className="space-y-4">
      <h3 className="text-xl font-bold text-pokemon-blue">特殊状态</h3>
      <div className="flex flex-wrap gap-3">
        <Button loading>Loading</Button>
        <Button disabled>Disabled</Button>
        <Button leftIcon={<span>⚡</span>}>带前缀图标</Button>
        <Button rightIcon={<span>🔮</span>}>带后缀图标</Button>
      </div>
    </div>
  </div>
);

const CardDemo = () => (
  <div className="space-y-8">
    <h2 className="text-3xl font-bold text-pokemon-red">Card 卡片</h2>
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
  </div>
);

const BadgeDemo = () => (
  <div className="space-y-8">
    <h2 className="text-3xl font-bold text-pokemon-red">Badge 徽章</h2>
    <div className="space-y-6">
      <h3 className="text-xl font-bold text-pokemon-blue">常规变体</h3>
      <div className="flex flex-wrap gap-3">
        <Badge variant="default">Default</Badge>
        <Badge variant="primary">Primary</Badge>
        <Badge variant="success">Success</Badge>
        <Badge variant="warning">Warning</Badge>
        <Badge variant="danger">Danger</Badge>
        <Badge variant="info">Info</Badge>
      </div>
    </div>
    <div className="space-y-6">
      <h3 className="text-xl font-bold text-pokemon-blue">属性徽章</h3>
      <div className="flex flex-wrap gap-2">
        <Badge type="fire">Fire 火</Badge>
        <Badge type="water">Water 水</Badge>
        <Badge type="grass">Grass 草</Badge>
        <Badge type="electric">Electric 电</Badge>
        <Badge type="psychic">Psychic 超能力</Badge>
        <Badge type="fighting">Fighting 格斗</Badge>
        <Badge type="poison">Poison 毒</Badge>
        <Badge type="ground">Ground 地面</Badge>
        <Badge type="flying">Flying 飞行</Badge>
        <Badge type="bug">Bug 虫</Badge>
        <Badge type="rock">Rock 岩石</Badge>
        <Badge type="ghost">Ghost 幽灵</Badge>
        <Badge type="dragon">Dragon 龙</Badge>
        <Badge type="dark">Dark 恶</Badge>
        <Badge type="steel">Steel 钢</Badge>
        <Badge type="fairy">Fairy 妖精</Badge>
        <Badge type="ice">Ice 冰</Badge>
        <Badge type="normal">Normal 普通</Badge>
      </div>
    </div>
  </div>
);

const AvatarDemo = () => (
  <div className="space-y-8">
    <h2 className="text-3xl font-bold text-pokemon-red">Avatar 头像</h2>
    <div className="space-y-6">
      <h3 className="text-xl font-bold text-pokemon-blue">尺寸</h3>
      <div className="flex items-end gap-4">
        <Avatar size="xs" fallback="A" />
        <Avatar size="sm" fallback="Pi" />
        <Avatar size="md" fallback="Ch" />
        <Avatar size="lg" fallback="As" />
        <Avatar size="xl" fallback="Sk" type="fire" />
      </div>
    </div>
    <div className="space-y-6">
      <h3 className="text-xl font-bold text-pokemon-blue">属性头像</h3>
      <div className="flex items-end gap-4">
        <Avatar size="lg" fallback="火" type="fire" />
        <Avatar size="lg" fallback="水" type="water" />
        <Avatar size="lg" fallback="草" type="grass" />
        <Avatar size="lg" fallback="电" type="electric" />
        <Avatar size="lg" fallback="超" type="psychic" />
      </div>
    </div>
  </div>
);

const AlertDemo = () => (
  <div className="space-y-8">
    <h2 className="text-3xl font-bold text-pokemon-red">Alert 提示框</h2>
    <div className="space-y-4">
      <Alert variant="success" title="成功！">
        恭喜你，操作成功完成！
      </Alert>
      <Alert variant="warning" title="警告">
        请注意检查输入内容是否正确。
      </Alert>
      <Alert variant="danger" title="错误">
        发生了一个错误，请重试。
      </Alert>
      <Alert variant="info" title="信息">
        这是一条提示信息。
      </Alert>
    </div>
  </div>
);

const InputDemo = () => (
  <div className="space-y-8">
    <h2 className="text-3xl font-bold text-pokemon-red">Input 输入框</h2>
    <div className="space-y-4 max-w-md">
      <Input placeholder="默认输入框" />
      <Input placeholder="带前缀图标" prefix={<span>🔍</span>} />
      <Input placeholder="带后缀图标" suffix={<span>✨</span>} />
      <Input placeholder="错误状态" error />
      <Input placeholder="禁用状态" disabled />
    </div>
  </div>
);

const TextareaDemo = () => (
  <div className="space-y-8">
    <h2 className="text-3xl font-bold text-pokemon-red">Textarea 文本域</h2>
    <div className="space-y-4 max-w-md">
      <Textarea placeholder="请输入内容..." rows={4} />
      <Textarea placeholder="错误状态" rows={3} error />
      <Textarea placeholder="禁用状态" rows={3} disabled />
    </div>
  </div>
);

const SwitchDemo = () => {
  const [value, setValue] = useState(false);
  return (
    <div className="space-y-8">
      <h2 className="text-3xl font-bold text-pokemon-red">Switch 开关</h2>
      <div className="space-y-4">
        <Switch checked={value} onChange={setValue} label="精灵球开关" />
        <Switch label="小号开关" size="sm" />
        <Switch label="大号开关" size="lg" />
        <Switch label="禁用状态" disabled />
      </div>
    </div>
  );
};

const RadioDemo = () => {
  const [selectedType, setSelectedType] = useState<string>('fire');
  const [selectedSize, setSelectedSize] = useState<string>('md');
  const [gender, setGender] = useState<string>('male');

  return (
    <div className="space-y-8">
      <h2 className="text-3xl font-bold text-pokemon-red">Radio 单选框</h2>
      
      <div className="grid gap-8">
        <div>
          <h3 className="text-xl font-bold text-pokemon-blue mb-4">基本使用（垂直布局）</h3>
          <div className="space-y-4">
            <RadioGroup value={selectedType} onValueChange={setSelectedType}>
              <Radio value="fire" label="火系" />
              <Radio value="water" label="水系" />
              <Radio value="grass" label="草系" />
              <Radio value="electric" label="电系" />
              <Radio value="psychic" label="超能力系" disabled />
            </RadioGroup>
            <p className="text-sm text-gray-500">已选择: {selectedType || '无'}</p>
          </div>
        </div>

        <div>
          <h3 className="text-xl font-bold text-pokemon-blue mb-4">水平布局</h3>
          <div className="space-y-4">
            <RadioGroup value={gender} onValueChange={setGender} direction="horizontal">
              <Radio value="male" label="男生" />
              <Radio value="female" label="女生" />
              <Radio value="other" label="其他" />
            </RadioGroup>
            <p className="text-sm text-gray-500">已选择: {gender || '无'}</p>
          </div>
        </div>

        <div>
          <h3 className="text-xl font-bold text-pokemon-blue mb-4">不同大小</h3>
          <div className="space-y-6">
            <div>
              <p className="text-sm font-medium text-gray-600 mb-2">小尺寸</p>
              <RadioGroup size="sm" direction="horizontal" value={selectedSize} onValueChange={setSelectedSize}>
                <Radio value="sm1" label="选项1" />
                <Radio value="sm2" label="选项2" />
              </RadioGroup>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600 mb-2">中尺寸（默认）</p>
              <RadioGroup size="md" direction="horizontal" value={selectedSize} onValueChange={setSelectedSize}>
                <Radio value="md1" label="选项1" />
                <Radio value="md2" label="选项2" />
              </RadioGroup>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600 mb-2">大尺寸</p>
              <RadioGroup size="lg" direction="horizontal" value={selectedSize} onValueChange={setSelectedSize}>
                <Radio value="lg1" label="选项1" />
                <Radio value="lg2" label="选项2" />
              </RadioGroup>
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-xl font-bold text-pokemon-blue mb-4">在卡片中使用</h3>
          <Card>
            <Card.Header>
              <h3 className="font-bold">选择初始宝可梦</h3>
            </Card.Header>
            <Card.Body>
              <RadioGroup value={selectedType} onValueChange={setSelectedType}>
                <div className="flex items-center justify-between p-4 border rounded-lg mb-2 hover:bg-gray-50 transition-colors">
                  <div className="flex items-center gap-3">
                    <img src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/1.png" alt="妙蛙种子" className="w-12 h-12" />
                    <div>
                      <p className="font-medium">妙蛙种子</p>
                      <Badge type="grass" size="sm">草系</Badge>
                    </div>
                  </div>
                  <Radio value="grass" />
                </div>
                <div className="flex items-center justify-between p-4 border rounded-lg mb-2 hover:bg-gray-50 transition-colors">
                  <div className="flex items-center gap-3">
                    <img src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/4.png" alt="小火龙" className="w-12 h-12" />
                    <div>
                      <p className="font-medium">小火龙</p>
                      <Badge type="fire" size="sm">火系</Badge>
                    </div>
                  </div>
                  <Radio value="fire" />
                </div>
                <div className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="flex items-center gap-3">
                    <img src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/7.png" alt="杰尼龟" className="w-12 h-12" />
                    <div>
                      <p className="font-medium">杰尼龟</p>
                      <Badge type="water" size="sm">水系</Badge>
                    </div>
                  </div>
                  <Radio value="water" />
                </div>
              </RadioGroup>
            </Card.Body>
          </Card>
        </div>

        <div>
          <h3 className="text-xl font-bold text-pokemon-blue mb-4">禁用状态</h3>
          <div className="space-y-4">
            <RadioGroup defaultValue="1">
              <Radio value="1" label="正常选项" />
              <Radio value="2" label="禁用未选中" disabled />
              <Radio value="3" label="禁用已选中" disabled />
            </RadioGroup>
          </div>
        </div>
      </div>
    </div>
  );
};

const CheckboxDemo = () => {
  const [types, setTypes] = useState<string[]>(['grass']);
  const [selected, setSelected] = useState<boolean>(true);
  const [indeterminate, setIndeterminate] = useState<boolean>(false);

  return (
    <div className="space-y-8">
      <h2 className="text-3xl font-bold text-pokemon-red">Checkbox 复选框</h2>
      
      <div className="grid gap-8">
        <div>
          <h3 className="text-xl font-bold text-pokemon-blue mb-4">基本使用（垂直布局）</h3>
          <div className="space-y-4">
            <CheckboxGroup value={types} onValueChange={setTypes}>
              <Checkbox value="grass" label="草系" />
              <Checkbox value="poison" label="毒系" />
              <Checkbox value="fire" label="火系" />
              <Checkbox value="water" label="水系" />
              <Checkbox value="electric" label="电系" disabled />
            </CheckboxGroup>
            <p className="text-sm text-gray-500">已选择: {types.join(', ') || '无'}</p>
          </div>
        </div>

        <div>
          <h3 className="text-xl font-bold text-pokemon-blue mb-4">水平布局</h3>
          <div className="space-y-4">
            <CheckboxGroup value={types} onValueChange={setTypes} direction="horizontal">
              <Checkbox value="grass" label="草系" />
              <Checkbox value="poison" label="毒系" />
              <Checkbox value="fire" label="火系" />
              <Checkbox value="water" label="水系" />
            </CheckboxGroup>
          </div>
        </div>

        <div>
          <h3 className="text-xl font-bold text-pokemon-blue mb-4">不同大小</h3>
          <div className="space-y-4">
            <CheckboxGroup size="sm" direction="horizontal">
              <Checkbox value="sm" label="小尺寸" />
            </CheckboxGroup>
            <CheckboxGroup size="md" direction="horizontal">
              <Checkbox value="md" label="中尺寸（默认）" />
            </CheckboxGroup>
            <CheckboxGroup size="lg" direction="horizontal">
              <Checkbox value="lg" label="大尺寸" />
            </CheckboxGroup>
          </div>
        </div>

        <div>
          <h3 className="text-xl font-bold text-pokemon-blue mb-4">独立使用</h3>
          <div className="space-y-4">
            <Checkbox 
              checked={selected} 
              onChange={(checked) => setSelected(checked)} 
              label="接受用户协议" 
            />
            <Checkbox 
              indeterminate={indeterminate} 
              checked={indeterminate ? false : selected} 
              onChange={(checked) => {
                if (indeterminate) {
                  setIndeterminate(false);
                  setSelected(true);
                } else {
                  setSelected(checked);
                }
              }} 
              label="半选状态示例" 
            />
            <Button size="sm" variant="outline" onClick={() => setIndeterminate(!indeterminate)}>
              切换半选状态
            </Button>
          </div>
        </div>

        <div>
          <h3 className="text-xl font-bold text-pokemon-blue mb-4">禁用状态</h3>
          <div className="space-y-4">
            <Checkbox disabled label="禁用未选中" />
            <Checkbox checked disabled label="禁用已选中" />
            <Checkbox indeterminate disabled label="禁用半选" />
          </div>
        </div>
      </div>
    </div>
  );
};

const SelectDemo = () => {
  const [value, setValue] = useState<string | null>(null);
  return (
    <div className="space-y-8">
      <h2 className="text-3xl font-bold text-pokemon-red">Select 下拉选择</h2>
      <div className="max-w-md">
        <Select
          options={[
            { value: '1', label: '妙蛙种子' },
            { value: '4', label: '小火龙' },
            { value: '7', label: '杰尼龟' },
            { value: '25', label: '皮卡丘' },
          ]}
          placeholder="选择你的初始宝可梦"
          value={value}
          onChange={setValue}
        />
      </div>
    </div>
  );
};

const ModalDemo = () => {
  const [open, setOpen] = useState(false);
  return (
    <div className="space-y-8">
      <h2 className="text-3xl font-bold text-pokemon-red">Modal 模态框</h2>
      <div className="flex flex-wrap gap-3">
        <Button onClick={() => setOpen(true)}>打开模态框</Button>
      </div>
      <Modal open={open} onClose={() => setOpen(false)} title="欢迎使用 PokeMonUI">
        <p className="text-gray-600 mb-4">这是一个宝可梦风格的模态框组件！</p>
        <p className="text-gray-600">你可以点击 ESC 或者点击外部关闭。</p>
      </Modal>
    </div>
  );
};

const DrawerDemo = () => {
  const [open, setOpen] = useState(false);
  return (
    <div className="space-y-8">
      <h2 className="text-3xl font-bold text-pokemon-red">Drawer 抽屉</h2>
      <div className="flex flex-wrap gap-3">
        <Button onClick={() => setOpen(true)}>打开抽屉</Button>
      </div>
      <Drawer open={open} onClose={() => setOpen(false)} title="宝可梦设置" position="right">
        <div className="space-y-4">
          <p className="text-gray-600">这是一个抽屉组件示例</p>
        </div>
      </Drawer>
    </div>
  );
};

const DropdownDemo = () => (
  <div className="space-y-8">
    <h2 className="text-3xl font-bold text-pokemon-red">Dropdown 下拉菜单</h2>
    <div className="flex flex-wrap gap-3">
      <Dropdown
        trigger={<Button variant="outline">选择操作</Button>}
        items={[
          { label: '查看详情', onClick: () => console.log('查看') },
          { label: '编辑', onClick: () => console.log('编辑') },
          { label: '删除', onClick: () => console.log('删除'), danger: true },
        ]}
      />
    </div>
  </div>
);

const PopoverDemo = () => (
  <div className="space-y-8">
    <h2 className="text-3xl font-bold text-pokemon-red">Popover 弹出框</h2>
    <div className="flex flex-wrap gap-3">
      <Popover
        trigger={<Button variant="outline">显示详情</Button>}
        content={
          <div className="p-2">
            <p className="font-bold text-pokemon-blue">宝可梦图鉴</p>
            <p className="text-sm text-gray-600 mt-1">收录了 1000+ 种宝可梦！</p>
          </div>
        }
      />
    </div>
  </div>
);

const TooltipDemo = () => (
  <div className="space-y-8">
    <h2 className="text-3xl font-bold text-pokemon-red">Tooltip 工具提示</h2>
    <div className="flex flex-wrap gap-4">
      <Tooltip content="这是一个工具提示！">
        <Button variant="outline">悬停看提示</Button>
      </Tooltip>
    </div>
  </div>
);

const TabsDemo = () => (
  <div className="space-y-8">
    <h2 className="text-3xl font-bold text-pokemon-red">Tabs 标签页</h2>
    <Tabs defaultValue="grass">
      <TabList>
        <Tab value="grass">草系</Tab>
        <Tab value="fire">火系</Tab>
        <Tab value="water">水系</Tab>
        <Tab value="electric">电系</Tab>
      </TabList>
      <TabPanel value="grass" className="p-4">
        <p>妙蛙种子、菊草叶、木守宫</p>
      </TabPanel>
      <TabPanel value="fire" className="p-4">
        <p>小火龙、火球鼠、火稚鸡</p>
      </TabPanel>
      <TabPanel value="water" className="p-4">
        <p>杰尼龟、小锯鳄、水跃鱼</p>
      </TabPanel>
      <TabPanel value="electric" className="p-4">
        <p>皮卡丘、电击兽、电龙</p>
      </TabPanel>
    </Tabs>
  </div>
);

const AccordionDemo = () => (
  <div className="space-y-8">
    <h2 className="text-3xl font-bold text-pokemon-red">Accordion 折叠面板</h2>
    <Accordion type="single" className="max-w-2xl">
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
);

const CarouselDemo = () => {
  const pokemonData = [
    { id: 1, name: '妙蛙种子', type: 'grass', image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/1.png' },
    { id: 4, name: '小火龙', type: 'fire', image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/4.png' },
    { id: 7, name: '杰尼龟', type: 'water', image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/7.png' },
    { id: 25, name: '皮卡丘', type: 'electric', image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/25.png' },
    { id: 133, name: '伊布', type: 'normal', image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/133.png' },
  ];

  return (
    <div className="space-y-8">
      <h2 className="text-3xl font-bold text-pokemon-red">Carousel 轮播图</h2>
      
      <div className="grid gap-8">
        <div>
          <h3 className="text-xl font-bold text-pokemon-blue mb-4">自动轮播（带箭头和圆点）</h3>
          <div className="max-w-2xl mx-auto">
            <Carousel autoplay={true} autoplayInterval={3000}>
              {pokemonData.map((pokemon) => (
                <div key={pokemon.id} className="bg-white p-8 text-center">
                  <img src={pokemon.image} alt={pokemon.name} className="w-40 h-40 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-gray-900">{pokemon.name}</h3>
                  <Badge type={pokemon.type as any} className="mt-2">{pokemon.type}</Badge>
                </div>
              ))}
            </Carousel>
          </div>
        </div>

        <div>
          <h3 className="text-xl font-bold text-pokemon-blue mb-4">无自动播放</h3>
          <div className="max-w-2xl mx-auto">
            <Carousel autoplay={false}>
              {pokemonData.map((pokemon) => (
                <div key={pokemon.id} className="bg-white p-8 text-center">
                  <img src={pokemon.image} alt={pokemon.name} className="w-40 h-40 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-gray-900">{pokemon.name}</h3>
                  <Badge type={pokemon.type as any} className="mt-2">{pokemon.type}</Badge>
                </div>
              ))}
            </Carousel>
          </div>
        </div>

        <div>
          <h3 className="text-xl font-bold text-pokemon-blue mb-4">隐藏箭头</h3>
          <div className="max-w-2xl mx-auto">
            <Carousel showArrows={false} autoplay={true} autoplayInterval={4000}>
              {pokemonData.map((pokemon) => (
                <div key={pokemon.id} className="bg-white p-8 text-center">
                  <img src={pokemon.image} alt={pokemon.name} className="w-40 h-40 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-gray-900">{pokemon.name}</h3>
                  <Badge type={pokemon.type as any} className="mt-2">{pokemon.type}</Badge>
                </div>
              ))}
            </Carousel>
          </div>
        </div>

        <div>
          <h3 className="text-xl font-bold text-pokemon-blue mb-4">隐藏圆点</h3>
          <div className="max-w-2xl mx-auto">
            <Carousel showDots={false} autoplay={true} autoplayInterval={5000}>
              {pokemonData.map((pokemon) => (
                <div key={pokemon.id} className="bg-white p-8 text-center">
                  <img src={pokemon.image} alt={pokemon.name} className="w-40 h-40 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-gray-900">{pokemon.name}</h3>
                  <Badge type={pokemon.type as any} className="mt-2">{pokemon.type}</Badge>
                </div>
              ))}
            </Carousel>
          </div>
        </div>
      </div>
    </div>
  );
};

const BreadcrumbDemo = () => (
  <div className="space-y-8">
    <h2 className="text-3xl font-bold text-pokemon-red">Breadcrumb 面包屑</h2>
    <Breadcrumb>
      <BreadcrumbItem>首页</BreadcrumbItem>
      <BreadcrumbItem>组件</BreadcrumbItem>
      <BreadcrumbItem active>演示</BreadcrumbItem>
    </Breadcrumb>
  </div>
);

const TableDemo = () => {
  const [page, setPage] = useState(1);
  const columns = [
    { key: 'id', label: '#', sortable: true },
    { key: 'name', label: '名称', sortable: true },
    { key: 'types', label: '属性' },
    { key: 'actions', label: '操作' },
  ];
  const data = SAMPLE_POKEMON.map(pokemon => ({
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

  return (
    <div className="space-y-8">
      <h2 className="text-3xl font-bold text-pokemon-red">Table 表格</h2>
      <Card>
        <Card.Body>
          <Table
            columns={columns}
            data={data}
            pagination={{
              currentPage: page,
              totalPages: 5,
              onPageChange: setPage,
            }}
          />
        </Card.Body>
      </Card>
    </div>
  );
};

const PaginationDemo = () => {
  const [page, setPage] = useState(1);
  return (
    <div className="space-y-8">
      <h2 className="text-3xl font-bold text-pokemon-red">Pagination 分页</h2>
      <Card>
        <Card.Body>
          <Pagination
            currentPage={page}
            totalPages={10}
            onPageChange={setPage}
          />
          <p className="mt-4 text-center text-gray-600">当前第 {page} 页</p>
        </Card.Body>
      </Card>
    </div>
  );
};

const ProgressDemo = () => (
  <div className="space-y-8">
    <h2 className="text-3xl font-bold text-pokemon-red">Progress 进度条</h2>
    <div className="space-y-4 max-w-lg">
      <Progress value={25} variant="primary" showLabel />
      <Progress value={50} variant="success" type="grass" showLabel />
      <Progress value={75} variant="warning" type="fire" showLabel />
      <Progress value={100} variant="danger" type="water" showLabel />
    </div>
  </div>
);

const SkeletonDemo = () => (
  <div className="space-y-8">
    <h2 className="text-3xl font-bold text-pokemon-red">Skeleton 骨架屏</h2>
    <div className="grid gap-8">
      <div>
        <h3 className="text-xl font-bold text-pokemon-blue mb-4">文本骨架</h3>
        <div className="space-y-2 max-w-md">
          <Skeleton variant="text" width="80%" />
          <Skeleton variant="text" width="100%" />
          <Skeleton variant="text" width="60%" />
        </div>
      </div>

      <div>
        <h3 className="text-xl font-bold text-pokemon-blue mb-4">多个文本行</h3>
        <div className="max-w-md">
          <Skeleton variant="text" count={3} />
        </div>
      </div>

      <div>
        <h3 className="text-xl font-bold text-pokemon-blue mb-4">圆形头像</h3>
        <div className="flex gap-4 items-center">
          <Skeleton variant="circle" width={32} height={32} />
          <Skeleton variant="circle" width={40} height={40} />
          <Skeleton variant="circle" width={56} height={56} />
        </div>
      </div>

      <div>
        <h3 className="text-xl font-bold text-pokemon-blue mb-4">矩形卡片</h3>
        <Skeleton variant="rectangle" width="100%" height="150px" className="max-w-md" />
      </div>

      <div>
        <h3 className="text-xl font-bold text-pokemon-blue mb-4">宝可梦卡片骨架</h3>
        <Card>
          <Card.Body>
            <div className="flex gap-4 items-start">
              <Skeleton variant="circle" width={80} height={80} />
              <div className="flex-1 space-y-3">
                <Skeleton variant="text" width="60%" />
                <Skeleton variant="text" width="40%" />
                <div className="flex gap-2">
                  <Skeleton variant="rectangle" width={60} height={24} className="rounded-full" />
                  <Skeleton variant="rectangle" width={60} height={24} className="rounded-full" />
                </div>
              </div>
            </div>
          </Card.Body>
        </Card>
      </div>

      <div>
        <h3 className="text-xl font-bold text-pokemon-blue mb-4">无动画效果</h3>
        <div className="space-y-2 max-w-md">
          <Skeleton variant="text" animated={false} width="80%" />
          <Skeleton variant="text" animated={false} width="100%" />
        </div>
      </div>
    </div>
  </div>
);

const SpinnerDemo = () => (
  <div className="space-y-8">
    <h2 className="text-3xl font-bold text-pokemon-red">Spinner 加载动画</h2>
    <div className="flex items-center gap-6">
      <Spinner size="sm" />
      <Spinner size="md" />
      <Spinner size="lg" />
      <Spinner size="xl" variant="pokemon" type="fire" />
    </div>
  </div>
);

const LoadingDemo = () => {
  const [loading, setLoading] = useState(false);
  return (
    <div className="space-y-8">
      <h2 className="text-3xl font-bold text-pokemon-red">Loading 全屏加载</h2>
      <div className="space-y-4">
        <Button
          onClick={() => {
            setLoading(true);
            setTimeout(() => setLoading(false), 2000);
          }}
        >
          模拟加载
        </Button>
      </div>
      {loading && <Loading text="正在加载宝可梦数据..." />}
    </div>
  );
};

// 组件路由映射
const componentPages: Record<string, React.ComponentType> = {
  button: ButtonDemo,
  card: CardDemo,
  badge: BadgeDemo,
  avatar: AvatarDemo,
  alert: AlertDemo,
  input: InputDemo,
  textarea: TextareaDemo,
  switch: SwitchDemo,
  radio: RadioDemo,
  checkbox: CheckboxDemo,
  select: SelectDemo,
  modal: ModalDemo,
  drawer: DrawerDemo,
  dropdown: DropdownDemo,
  popover: PopoverDemo,
  tooltip: TooltipDemo,
  tabs: TabsDemo,
  accordion: AccordionDemo,
  carousel: CarouselDemo,
  breadcrumb: BreadcrumbDemo,
  table: TableDemo,
  pagination: PaginationDemo,
  // datepicker: DatePickerDemo,
  progress: ProgressDemo,
  skeleton: SkeletonDemo,
  spinner: SpinnerDemo,
  loading: LoadingDemo,
};

const App: React.FC = () => {
  const [activeComponent, setActiveComponent] = useState<string | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const renderCurrentPage = () => {
    if (!activeComponent) {
      return (
        <div className="text-center py-20">
          <div className="w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce-pokemon relative overflow-hidden">
            <div className="absolute inset-0 bg-pokemon-red" />
            <div className="absolute top-1/2 left-0 right-0 h-1/2 bg-white" />
            <div className="absolute top-1/2 left-0 right-0 h-1 bg-gray-900 transform -translate-y-1/2" />
            <div className="absolute rounded-full bg-white border-4 border-gray-900 w-10 h-10 flex items-center justify-center z-10" />
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-pokemon-red to-pokemon-blue bg-clip-text text-transparent mb-4">
            PokeMonUI
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            完整的口袋妖怪主题 React 组件库
          </p>
          <div className="max-w-md mx-auto bg-yellow-50 border border-yellow-200 rounded-xl p-4 mb-6">
            <p className="text-yellow-800">
              <span className="font-bold">提示：</span>
              从左侧选择一个组件开始探索！
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {['Button', 'Card', 'Badge', 'Avatar', 'Alert', 'Input', 'Table', 'Tabs'].map((name, idx) => (
              <div key={idx} className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                <span className="text-2xl">🎯</span>
                <p className="text-sm text-gray-600 mt-2">{name}</p>
              </div>
            ))}
          </div>
        </div>
      );
    }

    const Component = componentPages[activeComponent];
    if (!Component) {
      return (
        <div className="text-center py-20">
          <div className="text-6xl mb-4">🚧</div>
          <h2 className="text-2xl font-bold text-pokemon-red mb-4">组件示例开发中</h2>
          <p className="text-gray-600 mb-6">
            {activeComponent} 组件的示例页面正在开发中，敬请期待！
          </p>
          <Button onClick={() => setActiveComponent(null)} variant="outline">
            返回首页
          </Button>
        </div>
      );
    }

    return <Component />;
  };

  return (
    <div className="min-h-screen flex">
      {/* 侧边栏 */}
      <aside
        className={`${
          sidebarOpen ? 'w-80' : 'w-16'
        } bg-white border-r border-gray-200 transition-all duration-300 flex flex-col`}
      >
        {/* Logo */}
        <div className="p-4 border-b border-gray-200 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 relative overflow-hidden">
            <div className="absolute inset-0 bg-pokemon-red" />
            <div className="absolute top-1/2 left-0 right-0 h-1/2 bg-white" />
            <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gray-900 transform -translate-y-1/2" />
            <div className="absolute rounded-full bg-white border-2 border-gray-900 w-4 h-4 flex items-center justify-center z-10" />
          </div>
          {sidebarOpen && (
            <h1 className="text-xl font-bold text-pokemon-red truncate">
              PokeMonUI
            </h1>
          )}
        </div>

        {/* 侧边栏切换按钮 */}
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-3 text-gray-500 hover:bg-gray-100 border-b border-gray-200 transition-colors"
        >
          <span className="text-xl">{sidebarOpen ? '◀️' : '▶️'}</span>
        </button>

        {/* 组件列表 */}
        <nav className="flex-1 overflow-y-auto p-4">
          {componentCategories.map((category) => (
            <div key={category.name} className="mb-6">
              {sidebarOpen && (
                <h3 className="text-sm font-bold text-gray-500 mb-2 uppercase tracking-wider">
                  {category.name}
                </h3>
              )}
              <ul className="space-y-1">
                {category.components.map((component) => (
                  <li key={component.id}>
                    <button
                      type="button"
                      onClick={() => {
                        console.log('Clicked:', component.id);
                        setActiveComponent(component.id);
                      }}
                      className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-all ${
                        activeComponent === component.id
                          ? 'bg-pokemon-red text-white shadow-md'
                          : 'text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      <span className="text-lg">{component.icon}</span>
                      {sidebarOpen && (
                        <span className="text-sm font-medium">{component.name}</span>
                      )}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </aside>

      {/* 主内容区域 */}
      <main className="flex-1 overflow-y-auto">
        <div className="max-w-5xl mx-auto p-8">
          {activeComponent && (
            <Breadcrumb className="mb-6">
              <BreadcrumbItem onClick={() => setActiveComponent(null)}>
                首页
              </BreadcrumbItem>
              <BreadcrumbItem active>
                {
                  componentCategories.flatMap(c => c.components).find(c => c.id === activeComponent)
                    ?.name || '组件'
                }
              </BreadcrumbItem>
            </Breadcrumb>
          )}

          {renderCurrentPage()}
        </div>
      </main>
    </div>
  );
};

export default App;
