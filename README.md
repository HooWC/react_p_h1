# ModernShop - 现代化React电商项目

一个使用最新技术栈构建的现代化电商购物平台，具有完整的功能和精美的用户界面。

## 🚀 技术栈

- **React 18** - 现代化的前端框架
- **Redux Toolkit** - 状态管理（类似Vue的Pinia）
- **React Router DOM** - 客户端路由
- **Axios** - HTTP客户端
- **Vite** - 快速构建工具
- **Modern CSS** - 响应式设计与主题切换

## ✨ 主要功能

### 🛍️ 购物功能
- 产品浏览与搜索
- 商品分类筛选
- 购物车管理
- 产品详情查看
- 价格筛选

### 👤 用户系统
- 用户注册/登录
- 个人资料管理
- 订单历史
- 受保护的路由

### 🎨 用户体验
- 响应式设计
- 深色/浅色主题切换
- 加载状态
- 通知系统
- 模态框组件

### 🔧 技术特性
- Redux Toolkit状态管理
- React Router路由系统
- Axios API集成
- 组件化架构
- TypeScript支持
- 现代化CSS变量

## 📂 项目结构

```
src/
├── components/          # 可复用组件
│   ├── Layout/         # 布局组件（Header, Footer, Layout）
│   ├── UI/             # UI组件（LoadingSpinner, Notification, Modal）
│   └── Product/        # 产品相关组件
├── pages/              # 页面组件
│   ├── Home/           # 首页
│   ├── Products/       # 产品列表
│   ├── Cart/           # 购物车
│   ├── Login/          # 登录
│   ├── Register/       # 注册
│   └── About/          # 关于我们
├── store/              # Redux状态管理
│   ├── slices/         # Redux slices
│   └── index.js        # Store配置
├── services/           # API服务
│   └── api.js          # Axios配置与API
├── router/             # 路由配置
│   ├── index.jsx       # 路由定义
│   └── ProtectedRoute.jsx # 路由保护
└── styles/             # 全局样式
```

## 🛠️ 安装与运行

### 1. 克隆项目
```bash
git clone <repository-url>
cd react-project-1
```

### 2. 安装依赖
```bash
npm install
```

### 3. 启动开发服务器
```bash
npm run dev
```

### 4. 构建生产版本
```bash
npm run build
```

## 🎯 主要页面

### 首页 (/)
- Hero区域展示
- 产品分类
- 精选产品
- 热门产品
- 邮件订阅

### 产品页面 (/products)
- 产品列表展示
- 筛选和排序
- 搜索功能
- 分页
- 网格/列表视图切换

### 购物车 (/cart)
- 购物车商品管理
- 数量调整
- 价格计算
- 结算流程

### 用户系统
- 登录 (/login)
- 注册 (/register)
- 个人资料 (/profile) - 需要登录
- 订单历史 (/orders) - 需要登录

## 🔐 演示账户

为了方便测试，您可以使用以下演示账户：

- **邮箱**: admin@example.com
- **密码**: password

## 🎨 主题系统

项目支持深色/浅色主题切换：
- 通过Header中的主题切换按钮
- 自动保存用户偏好
- CSS变量实现主题切换
- 响应系统主题偏好

## 📱 响应式设计

- 移动优先的响应式设计
- 支持桌面、平板、手机
- 触摸友好的交互
- 自适应布局

## 🔧 状态管理

使用Redux Toolkit进行状态管理，包含以下slice：

- **authSlice** - 用户认证状态
- **productSlice** - 产品数据
- **cartSlice** - 购物车状态
- **uiSlice** - UI状态（主题、通知等）

## 🌐 API集成

使用Axios进行API调用：
- 请求/响应拦截器
- 错误处理
- 加载状态
- 模拟数据（开发环境）

## 🚀 部署

### Vercel部署
```bash
npm run build
# 将dist文件夹部署到Vercel
```

### Netlify部署
```bash
npm run build
# 将dist文件夹部署到Netlify
```

## 📈 性能优化

- 组件懒加载
- 图片优化
- CSS代码分离
- 构建优化
- 缓存策略

## 🤝 贡献

欢迎提交Issue和Pull Request来改进项目！

## 📄 许可证

MIT License

## 📞 联系方式

如有问题，请通过以下方式联系：
- GitHub Issues
- 项目作者

---

**享受现代化的购物体验！** 🛍️✨