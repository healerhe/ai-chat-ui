# WebxPro - AI 辅助开发指南

WebxPro 是一个基于 Stencil 和 Vue 3 的 Web 组件库集成项目，主要功能是"一句话命令式实现智能制图"。界面以 WebApp 形式架构，包含对话交互页面。

## 1. 项目概述

- **项目类型**：Vue 3 + Stencil 混合架构的 GIS 智能地图制图平台
- **核心功能**：地图可视化、Web Component 组件库、一句话命令式实现智能制图
- **技术栈**：
  - 主应用：Vue 3 + TypeScript + Vite + Pinia
  - 组件库：Stencil + Lit（Web Components）
- **AI 角色**：你是一名资深前端架构师，优先考虑代码可维护性、性能和浏览器兼容性

### 项目结构

```
webx-pro/
├── CLAUDE.md                    # 开发规范文档
├── package.json                 # 工作区根配置
│
├── stencil-components/          # Web Component 组件库
│   ├── src/
│   │   ├── components/          # 组件目录
│   │   │   ├── button/          # 按钮组件
│   │   │   ├── card/            # 卡片组件
│   │   │   ├── layout/          # 布局组件
│   │   │   └── ...
│   │   ├── theme/               # 主题变量
│   │   └── index.ts
│   ├── stencil.config.ts
│   └── package.json
│
├── lit-components/              # Lit Web Component 组件库（用于替代 stencil-components）
│   ├── src/
│   │   ├── components/          # 组件目录
│   │   │   ├── button/          # 按钮组件
│   │   │   ├── card/            # 卡片组件
│   │   │   ├── layout/          # 布局组件
│   │   │   └── ...
│   │   ├── theme.css            # 主题变量
│   │   └── index.ts
│   ├── vitest.config.ts
│   └── package.json
│
└── vue3-app/                   # Vue 3 应用
    ├── src/
    │   ├── components/          # Vue 组件
    │   ├── composables/         # 组合式函数
    │   ├── router/              # 路由
    │   ├── views/               # 页面
    │   ├── stores/              # 状态管理
    │   ├── styles/              # 样式
    │   ├── App.vue
    │   └── main.ts
    ├── tests/                   # 测试文件
    │   ├── unit/                # 单元测试
    │   └── e2e/                 # E2E 测试
    └── package.json
```

---

## 2. 代码规范

### 2.1 组件规范

#### Vue 3 组件规范

**组件模板**：

```vue
<script setup lang="ts">
// 1. imports
// 2. props/emits
// 3. composables
// 4. reactive state
// 5. computed
// 6. methods
// 7. lifecycle
// 8. expose
</script>
```

**规范要求**：
- 使用 `<script setup>` 语法
- 所有组件名必须是 `PascalCase`
- Props 使用 `defineProps<Type>()` 而非运行时声明
- Emits 必须声明类型：
  ```ts
  const emit = defineEmits<{
    (e: 'update', value: string): void
  }>()
  ```

#### Stencil 组件规范

**组件模板**：

```tsx
@Component({
  tag: "sm-wc-component",
  shadow: true,
  styleUrl: "./component.css",
})
export class MyComponent {
  // 1. @Prop() - 公共属性
  // 2. @State() - 内部状态
  // 3. @Element() - 宿主元素
  // 4. lifecycle
  // 5. @Method() - 暴露的方法
  // 6. render()
}
```

**命名规范**：
- 组件标签必须以 `sm-wc-` 为前缀
- 后缀使用简短的英文单词表示组件功能

| 组件功能 | 组件名称 | Tag |
|---------|---------|-----|
| 布局组件 | `layout` | `sm-wc-layout` |
| 按钮组件 | `button` | `sm-wc-button` |
| 卡片组件 | `card` | `sm-wc-card` |
| 菜单组件 | `menu` | `sm-wc-menu` |

**组件结构**（每个组件必须包含以下文件）：

```
src/components/component/
├── component.tsx      # 组件逻辑和 JSX 模板
├── component.css      # 组件样式
├── component.spec.tsx # 组件功能测试
├── component.e2e.tsx  # 组件交互测试
└── readme.md          # 组件说明文档
```

**规范要求**：
- `@Prop()` 的复杂类型必须用 `@Prop() mutable: true` 并注明
- 使用 `shadow: true` 的组件必须通过 CSS 变量暴露样式定制点
- 禁止在 `render()` 中执行副作用操作
- 必须在 `stencil-components/src/index.html` 中添加组件示例

#### Lit 组件规范

**组件模板**：

```ts
@customElement("sm-wc-component")
export class SmWcComponent extends LitElement {
  // 1. @property() - 公共属性
  // 2. @state() - 内部状态
  // 3. static readonly styles - 样式
  // 4. lifecycle
  // 5. methods
  // 6. render()
}
```

**命名规范**：
- 组件标签必须以 `sm-wc-` 为前缀
- 组件类名使用 `SmWcXxx` 的 PascalCase 命名

**组件结构**（每个组件必须包含以下文件）：

```
src/components/component/
├── index.ts         # 组件对外出口（导出组件与类型）
├── component.ts      # 组件逻辑和模板
├── component.spec.ts # 组件功能测试
├── readme.md         # 组件说明文档
└── types.d.ts        # 组件类型定义
```

**规范要求**：
- 使用 Lit 的 `@property` 和 `@state` 管理响应式状态
- 组件样式优先使用 CSS 变量（`var(--xxx)`）
- 创建或修改 Lit 组件时，CSS 禁止硬编码颜色、阴影、渐变等主题相关样式值，必须统一抽取到 `lit-components/src/theme.css` 并通过 `lit-components/src/theme.ts` 管理
- 禁止在 `render()` 中执行副作用操作
- 如果组件需要单独的 TypeScript 类型定义，必须放到与组件同级的 `types.d.ts` 文件中，例如 `ai-chat/types.d.ts`
- 每个组件目录必须提供 `index.ts` 作为对外出口，`index.ts` 负责导出组件实现与类型定义
- `index.ts` 中导出类型时，必须使用 `export type { ... }`，避免 Vite 将类型文件当作运行时代码解析

---

### 2.2 样式规范

#### Stencil 样式规范

**样式变量规则**：
- 组件样式必须使用 `theme.css` 中已定义的主题变量
- 如需使用未定义的变量，必须先在 `src/theme/theme.css` 中添加定义
- 组件 CSS 中使用变量：`var(--xxx)`

**正确示例**：
```css
:host {
  background: var(--sm-color-bg-container);
  padding: var(--sm-padding-lg, 24px);
  border-radius: var(--sm-border-radius, 2px);
}
```

**错误示例（禁止硬编码）**：
```css
:host {
  background: #fff;     /* ❌ 硬编码 */
  padding: 24px;        /* ❌ 硬编码 */
  border-radius: 2px;    /* ❌ 硬编码 */
}
```

#### lit 样式规范

**样式变量规则**：
- 组件样式必须使用 `theme.css` 中已定义的主题变量
- 如需使用未定义的变量，必须先在 `src/theme.css` 中添加定义
- 组件 CSS 中使用变量：`var(--xxx)`

**正确示例**：
```css
:host {
  background: var(--sm-color-bg-container);
  padding: var(--sm-padding-lg, 24px);
  border-radius: var(--sm-border-radius, 2px);
}
```

**错误示例（禁止硬编码）**：
```css
:host {
  background: #fff;     /* ❌ 硬编码 */
  padding: 24px;        /* ❌ 硬编码 */
  border-radius: 2px;    /* ❌ 硬编码 */
}
```

#### Vue 3 样式规范

- 使用 `scoped` 样式避免污染全局
- 优先使用 CSS 变量而非硬编码值
- 响应式样式使用 `<style lang="scss">` 或 CSS 变量

#### Vue 3 + Web Component 交互规范

- 传递到自定义元素的字符串型属性可以使用 kebab-case attribute，例如 `conversation-id`
- 传递布尔值、对象、数组到自定义元素时，优先使用 `.prop` 绑定到 camelCase 属性，例如 `:showResult.prop="true"`
- 不要用布尔 attribute 的“存在即 true”语义来表达 `false`，尤其不要把 `show-result="false"` 当作假值

---

### 2.3 API 规范 TODO

#### Props 命名

| 类型 | 规范 | 示例 |
|-----|------|-----|
| Boolean | 使用 `is`、`has`、`can` 前缀 | `isLoading`, `hasError`, `canEdit` |
| Event Handler | 使用 `on` 前缀 | `onClick`, `onChange`, `onUpdate` |
| Callback | 使用 `handle` 前缀 | `handleSubmit`, `handleClose` |
| 尺寸 | 使用标准值 | `small`, `medium`, `large` |
| 颜色 | 使用主题变量或标准色名 | `primary`, `danger`, `success` |

#### 事件规范

| 框架 | 事件写法 |
|-----|---------|
| Vue 3 | `@update:value`, `@click` |
| Stencil | 使用 `@Event()` 装饰器 |

---

### 2.4 TypeScript 规范

**通用要求**：
- 禁止使用 `any`，除非有明确注释说明
- 所有函数必须声明参数和返回值类型
- 使用 `interface` 定义对象结构，`type` 定义联合类型
- 类型定义放在 `src/types/` 或组件同级的 `types.ts`

**命名规则**：
- 变量/函数：`camelCase`
- 类型/接口：`PascalCase`
- 常量：`UPPER_SNAKE_CASE`

---

### 2.5 测试规范

#### Vue 3 测试规范

**命名规则**：
- 单元测试：`xxx.spec.ts`
- E2E 测试：`xxx.e2e.ts`

**目录结构**：
```
tests/unit/
├── composables/
│   └── useCounter.spec.ts
└── views/
    └── ComponentsView.spec.ts

tests/e2e/
└── app.e2e.ts
```

**测试框架**：Vitest + @vue/test-utils

#### Stencil 测试规范

**文件位置**：测试文件位于组件目录下

- `component.spec.tsx` - Spec Tests（组件功能测试）
- `component.e2e.tsx` - E2E Tests（交互行为测试）

**测试框架**：Vitest + @stencil/vitest

**API 说明**：

| API | 说明 |
|-----|------|
| `render()` | 异步渲染 Stencil 组件，返回 `{ root, waitForChanges }` |
| `waitForChanges()` | 等待组件内部状态变化和 DOM 更新完成 |
| `spyOnEvent()` | 监听组件发出的自定义事件 |
| `toEqualHtml()` | 对比 HTML 结构（slot 内容渲染在 shadow-root 外部） |
| `toHaveClass()` | 验证 CSS 类名 |
| `toHaveReceivedEvent()` | 验证事件是否触发 |
| `shadowRoot.querySelector()` | 查询 shadow DOM 内的元素 |

**Spec Tests 示例**：
```tsx
import { render, h, describe, it, expect } from "@stencil/vitest";

describe("sm-wc-button", () => {
  it("renders with default props", async () => {
    const { root } = await render(<sm-wc-button>Click</sm-wc-button>);
    await expect(root).toEqualHtml(`
      <sm-wc-button class="hydrated">
        <mock:shadow-root>
          <button class="btn btn-default btn-medium">
            <span class="btn-content"><slot></slot></span>
          </button>
        </mock:shadow-root>
        Click
      </sm-wc-button>
    `);
  });
});
```

**E2E Tests 示例**：
```tsx
import { render, describe, it, expect } from "@stencil/vitest";

describe("my-component e2e", () => {
  it("handles click", async () => {
    const { root, spyOnEvent, waitForChanges } = await render(<my-component />);
    const spy = spyOnEvent("myEvent");
    const button = root.shadowRoot?.querySelector("button");
    button?.click();
    await waitForChanges();
    expect(spy).toHaveReceivedEvent();
  });
});
```

**注意事项**：
- `toEqualHtml()` 对比时，slot 内容会渲染在 `mock:shadow-root` **外部**
- class 顺序与组件定义顺序一致
- 布尔属性（disabled、loading）在 host 元素上可能被移除
- 复杂嵌套组件建议使用 `querySelector` 方式

#### Lit 测试规范

**文件位置**：测试文件位于组件目录下

- `component.spec.ts` - Unit Tests（组件功能测试）

**测试框架**：Vitest + jsdom

**最低要求**：
- 覆盖组件默认渲染
- 覆盖关键属性变化（props）
- 覆盖关键交互与事件（如 click / collapse / breakpoint）

---

## 3. 常见任务与指令

### 3.1 添加新页面

在 `vue3-app` 下操作：

1. 在 `src/views/` 创建 `.vue` 文件
2. 在 `router/index.ts` 注册路由
3. 如需要，在 `src/stores/` 添加对应的 store
4. 添加单元测试：`tests/unit/views/xxx.spec.ts`

### 3.2 添加新组件
默认使用**3.4 添加 lit 新组件**的规范去添加

### 3.3 添加 stencil新组件

在 `stencil-components` 下操作：

1. 在 `src/components/` 下按照**Stencil 组件规范**创建组件目录
2. 按照**Stencil 组件规范**创建文件：
   - `component.tsx` - 组件逻辑
   - `component.css` - 组件样式
   - `component.spec.tsx` - 功能测试
   - `component.e2e.tsx` - 交互测试
   - `readme.md` - 使用说明
3. 在 `src/index.html` 中添加示例代码

### 3.4 添加 Lit 新组件

在 `lit-components` 下操作：

1. 在 `src/components/` 下创建组件目录
2. 创建必需文件：
  - `component.ts` - 组件逻辑
  - `component.spec.ts` - 功能测试
  - `readme.md` - 使用说明
3. 在 `src/index.ts` 中导入组件，确保自动注册
4. 在 `src/demo.ts` 中添加示例代码

### 3.4 添加新功能

1. **判断是否创建组件**： 读取出所需组件，没有则需在按照**添加新组件**规范创建
2. **判断是否创建页面**：如需则按照**添加新页面**规范创建

---

## 4. 注意事项

### 开发注意事项

#### stencil 开发注意事项

- **Web Component 样式问题**：检查是否设置了 `shadow: true`，CSS 变量是否穿透
- **构建报错**：先执行 `pnpm clean` 再重新构建
- **Shadow DOM 事件**：`@Listen` 装饰器在 Shadow DOM 中无法捕获 document 级别事件，需使用原生 `addEventListener`
- **@Prop 命名冲突**：`title`、`name` 等是保留属性名，不能用作 `@Prop()` 名称

#### Mock 数据规范

- 如果功能需要 mock 数据，必须统一放在 `src/mocks/xxx.ts` 中维护，禁止在 `api`、`views`、`stores` 文件内直接内嵌大段 mock 数据
- `api` 层只负责从 `src/mocks/xxx.ts` 读取并返回 mock 结果，不负责定义 mock 数据本体

### 包管理器

- 使用 **pnpm** 作为包管理器
- 工作区命令：`pnpm --filter <package> <command>`

### 运行测试

```bash
# Stencil 组件测试
cd stencil-components
pnpm test          # 单元测试
pnpm run test.e2e # E2E 测试

# Lit 组件测试
cd lit-components
pnpm test          # 单元测试

# Vue 应用测试
cd vue3-app
pnpm test           # 单元测试
pnpm test:coverage  # 覆盖率报告
pnpm test:e2e       # E2E 测试
```

### 版本要求

| 包 | 最低版本 |
|----|---------|
| vite | ^6.0.0 |
| vitest | ^4.1.6 |
| @vitest/coverage-v8 | ^4.1.6 |
