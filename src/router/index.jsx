import { createBrowserRouter } from 'react-router-dom'
import Layout from '../components/Layout/Layout'
import Home from '../pages/Home/Home'
import Products from '../pages/Products/Products'
import Cart from '../pages/Cart/Cart'
import Login from '../pages/Login/Login'
import ProtectedRoute from './ProtectedRoute'
import NotFound from '../pages/NotFound/NotFound'

// 懒加载页面组件
import { lazy } from 'react'

const Register = lazy(() => import('../pages/Register/Register'))
const ProductDetail = lazy(() => import('../pages/ProductDetail/ProductDetail'))
const Profile = lazy(() => import('../pages/Profile/Profile'))
const Orders = lazy(() => import('../pages/Orders/Orders'))
const About = lazy(() => import('../pages/About/About'))
const Contact = lazy(() => import('../pages/Contact/Contact'))

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    errorElement: <NotFound />,
    children: [
      {
        index: true,
        element: <Home />
      },
      {
        path: 'products',
        element: <Products />
      },
      {
        path: 'products/:id',
        element: <ProductDetail />
      },
      {
        path: 'cart',
        element: <Cart />
      },
      {
        path: 'login',
        element: <Login />
      },
      {
        path: 'register',
        element: <Register />
      },
      {
        path: 'about',
        element: <About />
      },
      {
        path: 'contact',
        element: <Contact />
      },
      // 受保护的路由
      {
        path: 'profile',
        element: (
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        )
      },
      {
        path: 'orders',
        element: (
          <ProtectedRoute>
            <Orders />
          </ProtectedRoute>
        )
      },
      // 管理员路由（如果需要）
      {
        path: 'admin',
        element: (
          <ProtectedRoute requireAdmin>
            <div>管理员页面</div>
          </ProtectedRoute>
        ),
        children: [
          {
            path: 'dashboard',
            element: <div>管理面板</div>
          },
          {
            path: 'products',
            element: <div>产品管理</div>
          },
          {
            path: 'orders',
            element: <div>订单管理</div>
          }
        ]
      }
    ]
  }
])

export default router
