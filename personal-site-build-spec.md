# Personal Site Build Spec for VS Code Codex

> 目标：把本文件直接交给 VS Code 中的 Codex / AI coding agent，用于**生成一个可本地运行、可部署到阿里云 ECS、可绑定域名的个人网站项目**。  
> 输出应为一个**完整可运行**的 Nuxt 3 / Vue 3 / TypeScript 项目。  
> 本文档同时定义：技术栈、文件结构、页面规划、代码规范、视觉规范、部署规范、交付标准。

---

## 1. 项目目标

请生成一个现代化的个人网站，满足以下目标：

1. 用于个人品牌展示、求职展示、项目作品展示。
2. 技术栈以 **Vue 3 生态** 为主，便于从 Vue 2 升级学习。
3. 第一版必须可以：
   - 本地运行
   - 构建成功
   - 适配桌面端与移动端
   - 具备清晰页面结构
   - 可部署到阿里云 ECS
4. 代码必须整洁、模块化、可维护、可扩展。
5. 允许后续加入博客、联系表单、API、数据库、AI demo。

---

## 2. 指定技术栈

请严格按以下技术栈生成：

- **Framework**: Nuxt 3
- **Frontend**: Vue 3
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Pinia
- **Icons**: Lucide Icons 或 Iconify（二选一，优先 Lucide）
- **Animation**: 轻量 CSS 动画，不引入复杂动画库
- **Package Manager**: npm
- **Deployment Target**: Alibaba Cloud ECS (Ubuntu + Nginx)
- **Process Mode**:
  - 第一版支持 `npm run dev`
  - 生产环境支持 `npm run build`
  - 输出结果可用于 Node 服务部署
- **Content Source**:
  - 第一版使用本地 `json` 或 `ts` 数据文件
  - 不接数据库
  - 不依赖 CMS

### 技术原则

1. 不要使用 Vue 2 风格写法。
2. 统一使用 Vue 3 Composition API。
3. 统一使用 `<script setup lang="ts">`。
4. 不要写过度复杂的状态管理。
5. 不要引入重量级 UI 库。
6. 尽量保持项目轻量。

---

## 3. 网站定位与风格

### 网站定位

这是一个个人网站，目标用户包括：

- 招聘方
- 合作方
- 同行开发者
- 对项目和技术能力感兴趣的人

### 风格要求

整体风格为：

- **极简专业**
- **轻科技感**
- 干净留白
- 信息结构清晰
- 注重内容展示而非炫技

### 视觉关键词

- minimal
- modern
- clean
- professional
- subtle tech feeling

### 设计规则

1. 页面留白充分
2. 卡片圆角统一
3. 阴影轻微，不厚重
4. 动效轻量，不夸张
5. 强调内容层级
6. 配色克制

---

## 4. 页面规划

项目必须包含以下页面：

### 4.1 首页 `/`
必须包含以下区块：

1. **Hero Section**
   - 姓名
   - 一句话个人定位
   - 简短介绍
   - CTA 按钮：
     - 查看项目
     - 联系我

2. **核心能力 Section**
   - 前端开发
   - Python / 数据处理
   - 数据库 / 后端基础
   - 产品 / 业务分析理解

3. **精选项目 Section**
   - 展示 3~4 个重点项目卡片
   - 每张卡片应包含：标题、简介、技术栈、链接按钮

4. **个人简介摘要 Section**
   - 简短介绍背景和方向

5. **Footer**
   - GitHub
   - Email
   - 版权信息

---

### 4.2 关于我 `/about`

必须包含：

1. 自我介绍
2. 教育背景
3. 技术栈
4. 能力标签
5. 个人优势
6. 未来方向

---

### 4.3 项目页 `/projects`

必须包含：

1. 项目列表
2. 项目筛选标签（可选）
3. 项目卡片
4. 每个项目包含：
   - 项目名称
   - 项目简介
   - 技术栈
   - 我的职责
   - 亮点
   - 外部链接（GitHub / Demo，可为空）

建议至少预置 4 个 mock 项目。

---

### 4.4 简历页 `/resume`

必须包含：

1. 个人摘要
2. 教育经历
3. 工作 / 实习经历
4. 技能清单
5. 项目亮点
6. 下载简历按钮（链接到 `/resume.pdf`）

---

### 4.5 博客页 `/blog`

第一版不需要完整博客系统，但需要：

1. 页面结构完整
2. 展示静态文章列表
3. 使用本地 mock 数据
4. 每篇文章包含：
   - 标题
   - 日期
   - 摘要
   - 标签

可以先不做文章详情页，但需要留好后续扩展空间。

---

### 4.6 联系页 `/contact`

必须包含：

1. 联系方式展示
2. Email
3. GitHub
4. LinkedIn（可先占位）
5. 一个联系表单 UI
   - name
   - email
   - message

第一版表单只需要前端展示和基础校验，不要求真实发送。

---

## 5. 路由要求

使用 Nuxt 文件路由。必须自动生成以下路由：

- `/`
- `/about`
- `/projects`
- `/resume`
- `/blog`
- `/contact`

如果需要额外页面，可新增：

- `/lab`

但不是必须。

---

## 6. 文件结构要求

请按如下结构生成项目：

```bash
personal-site/
├─ app.vue
├─ nuxt.config.ts
├─ package.json
├─ tsconfig.json
├─ tailwind.config.ts
├─ assets/
│  └─ css/
│     └─ main.css
├─ public/
│  ├─ favicon.ico
│  ├─ avatar-placeholder.png
│  └─ resume.pdf
├─ components/
│  ├─ layout/
│  │  ├─ TheHeader.vue
│  │  ├─ TheFooter.vue
│  │  └─ MobileNav.vue
│  ├─ common/
│  │  ├─ SectionTitle.vue
│  │  ├─ PrimaryButton.vue
│  │  ├─ TagBadge.vue
│  │  └─ EmptyState.vue
│  ├─ home/
│  │  ├─ HeroSection.vue
│  │  ├─ SkillsSection.vue
│  │  ├─ FeaturedProjects.vue
│  │  └─ AboutPreview.vue
│  ├─ project/
│  │  └─ ProjectCard.vue
│  └─ blog/
│     └─ BlogCard.vue
├─ composables/
│  └─ useSiteMeta.ts
├─ layouts/
│  └─ default.vue
├─ pages/
│  ├─ index.vue
│  ├─ about.vue
│  ├─ projects.vue
│  ├─ resume.vue
│  ├─ blog.vue
│  └─ contact.vue
├─ stores/
│  └─ site.ts
├─ data/
│  ├─ profile.ts
│  ├─ projects.ts
│  └─ blog.ts
├─ types/
│  ├─ project.ts
│  ├─ profile.ts
│  └─ blog.ts
├─ server/
│  └─ api/
│     └─ health.get.ts
└─ README.md
```

---

## 7. 数据结构要求

请将内容数据与页面逻辑分离。

### 7.1 `types/project.ts`

定义 `ProjectItem` 类型，包含：

- id
- title
- summary
- description
- techStack
- role
- highlights
- githubUrl
- demoUrl
- featured
- cover

### 7.2 `types/profile.ts`

定义个人信息类型，包含：

- name
- title
- intro
- location
- email
- github
- linkedin
- skills
- education
- experience
- strengths

### 7.3 `types/blog.ts`

定义文章类型，包含：

- id
- title
- date
- summary
- tags

### 7.4 `data/*.ts`

使用 mock 数据填充内容，内容需要合理、专业、可替换。

---

## 8. 组件规范

### 通用要求

1. 所有组件单一职责
2. 不要把所有 UI 写到一个页面文件里
3. props 必须声明类型
4. 避免过度抽象
5. 组件命名清晰
6. 页面和组件都要有良好的可读性

### 必做组件

#### `TheHeader.vue`
- Logo / Site Name
- 导航菜单
- 移动端菜单按钮
- 当前路由高亮

#### `TheFooter.vue`
- 社交链接
- 版权信息
- 简洁布局

#### `HeroSection.vue`
- 首页主视觉
- 两个 CTA 按钮

#### `ProjectCard.vue`
- 项目卡片
- 技术栈 tags
- 外部链接按钮

#### `BlogCard.vue`
- 博客卡片

#### `SectionTitle.vue`
- 统一 section 标题风格

---

## 9. 样式规范

### 9.1 Tailwind 使用原则

1. 优先用 Tailwind 原子类
2. 公共样式可提取到组件
3. 不要在单个元素上堆砌过多 class 到不可读
4. 必要时可用 `@apply`
5. 不使用内联 style，除非极特殊

### 9.2 配色建议

使用一套克制的配色方案，例如：

- Background: `#0b1020` 或浅色中性背景（二选一，建议浅色）
- Surface: 白色 / 浅灰
- Primary: 蓝色系或青色系
- Text Primary: 深灰 / 近黑
- Text Secondary: 中灰
- Border: 浅灰

### 9.3 字体与排版

- 字体使用系统字体栈即可
- 标题层级清晰
- 控制单行长度
- 内容模块间距统一

### 9.4 响应式要求

必须兼容：

- Desktop
- Tablet
- Mobile

至少保证：
- 导航在移动端可用
- 卡片在小屏幕不溢出
- 按钮易点击
- 文本不拥挤

---

## 10. SEO 与 Meta 规范

请实现基础 SEO：

1. 全局站点 title 模板
2. 各页面设置单独 title
3. 各页面设置 description
4. 首页设置基本 Open Graph 信息
5. 使用 Nuxt 推荐方式管理 meta

请封装一个简单 composable，例如 `useSiteMeta.ts`，便于页面复用。

---

## 11. 代码规范（给 Codex 的明确约束）

下面是必须遵守的编码规范。

### 11.1 Vue / Nuxt 规范

1. 统一使用 `<script setup lang="ts">`
2. 使用 Composition API
3. 页面逻辑清晰分层
4. 避免无意义 watcher
5. 能 `computed` 就不要乱用 `watch`
6. 避免把 mock 数据直接写死在模板里
7. 不要使用 any，除非无法避免
8. 不要写废弃语法
9. 不要引入 Vue 2 风格写法
10. 不要为了“炫技”写复杂模式

### 11.2 TypeScript 规范

1. 所有 props、数据对象、函数返回值尽量有类型
2. 公共类型放在 `types/`
3. 不使用隐式 any
4. 保持类型定义简单清晰

### 11.3 文件与命名规范

1. 组件名使用 PascalCase
2. 页面文件使用小写路由命名
3. 工具函数和 composable 使用 camelCase
4. 文件夹按职责组织
5. 不要出现随意命名文件

### 11.4 可维护性规范

1. 代码必须有合理注释，但不要注释废话
2. 保持每个文件职责明确
3. 页面代码不要过长
4. 可复用结构应适度抽离
5. 不要生成一堆没用的工具函数

### 11.5 UI 规范

1. 风格统一
2. 不使用花哨渐变背景满屏乱飞
3. 不堆砌玻璃拟态
4. 动效控制在点到为止
5. 可读性第一

---

## 12. 页面内容建议（可直接生成 mock 内容）

请基于以下角色生成站点内容：

- 具备 Vue、Python、数据库基础
- 有产品分析和业务分析能力
- 关注互联网、技术、游戏行业
- 目标是做一个专业但有成长性的个人网站

### 首页一句话定位参考

可生成类似：

> 具备前端开发、Python 与数据分析能力的复合型开发者，关注产品体验、业务分析与技术落地。

### About 页面内容方向

- 技术学习路径
- 前端 / Python / 数据 / 产品分析交叉能力
- 对现代 Web 开发的兴趣
- 对个人品牌建设的重视

### Projects mock 内容方向

至少生成 4 个项目，例如：

1. 个人网站项目
2. 数据分析仪表盘
3. Python 自动化工具
4. 游戏行业研究 / 产品分析项目

---

## 13. 功能要求

### 第一版必须实现

- 顶部导航
- 移动端导航
- 首页模块化布局
- 项目卡片列表
- 博客卡片列表
- 简历下载按钮
- 联系表单 UI + 前端校验
- 基础 SEO
- 简单 API 健康检查接口 `/api/health`

### 第一版不要求实现

- 登录
- 数据库
- 后台管理
- 真正的表单发送
- 真正博客详情系统
- 国际化
- 复杂权限系统

---

## 14. 运行要求

生成后的项目必须支持以下命令：

```bash
npm install
npm run dev
npm run build
```

并且：

1. 本地开发无阻塞报错
2. 构建成功
3. 页面可正常访问
4. 不需要额外手动修补一堆代码

---

## 15. README 要求

请生成完整 `README.md`，至少包含：

1. 项目简介
2. 技术栈
3. 启动方式
4. 构建方式
5. 项目结构说明
6. 后续可扩展方向
7. 阿里云部署说明（简版）

---

## 16. 部署规范（阿里云 ECS）

请生成的项目满足以下部署思路，并在 README 中写出说明。

### 16.1 服务器环境目标

- Ubuntu 22.04
- Node.js LTS
- Nginx
- PM2（如使用 Node 服务方式）

### 16.2 部署方式

按 **Node 服务部署** 规划即可。

要求 README 中说明以下步骤：

1. 安装 Node.js
2. 上传项目代码
3. `npm install`
4. `npm run build`
5. `npm run preview` 或生产启动方式
6. 使用 PM2 托管
7. 配置 Nginx 反向代理
8. 域名解析到 ECS 公网 IP
9. 配置 HTTPS

### 16.3 Nginx 反向代理示例

README 中请写出一个示例配置，反向代理到 Nuxt 服务端口，例如 `3000`。

---

## 17. 对 Codex 的执行指令

你现在是一个资深前端工程师，请根据本规范：

1. 直接生成完整项目文件
2. 不要只给出思路或片段
3. 要输出完整可运行代码
4. 所有页面都要完成基本 UI
5. 数据使用 mock 数据即可
6. 保证构建通过
7. 保证项目结构清晰
8. README 必须完整
9. 不要偷懒省略关键文件
10. 如果有版本差异，请优先选择稳定、主流、易运行的写法

---

## 18. 输出标准

最终生成结果必须满足：

- 是一个可运行的 Nuxt 3 项目
- 页面完整
- 组件完整
- 样式统一
- 支持本地开发
- 支持生产构建
- 适合继续扩展
- 代码风格现代化
- 对 Vue 2 使用者友好，便于学习 Vue 3 / Nuxt 3

---

## 19. 可选加分项

如果不影响主流程，可增加以下内容：

1. 暗黑模式切换（简单版）
2. 项目标签筛选
3. 页面滚动平滑体验
4. 页面切换的小动效
5. 更完善的 empty state
6. 更精致的 hover 反馈

但注意：**不要因为这些加分项影响项目的稳定可运行性。**

---

## 20. 最终一句话要求

请按照本文档，**直接生成完整工程，不要只输出解释**。  
目标是：**我把你生成的内容保存为项目后，可以直接 `npm install && npm run dev` 运行。**

