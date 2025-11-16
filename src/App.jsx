import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext'; // 引入 AuthProvider
import ProtectedRoute from './components/ProtectedRoute'; // 引入受保护路由

// 1. 导入页面组件（后续会逐步实现，先占位）
import Home from './pages/Home';
import Projects from './pages/Projects';
import Blog from './pages/Blog';
import BlogDetail from './pages/BlogDetail';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Register from './pages/Register';
import AdminDashboard from './pages/AdminDashboard';

// 2. 导入通用组件
import Header from './components/Header';
import Footer from './components/Footer';

function App() {
  return (
    <AuthProvider> {/* 3. 用 AuthProvider 包裹，全局注入 auth 状态 */}
      <Router>
        <Header /> {/* 4. 全局 Header（所有页面都显示） */}
        
        {/* 5. 主内容区（最小高度确保 Footer 在底部） */}
        <main className="min-h-[calc(100vh-120px)] container py-8">
          <Routes>
            {/* 6. 公共路由（无需登录） */}
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:id" element={<BlogDetail />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            
            {/* 7. 受保护路由（仅登录可访问 /admin） */}
            <Route 
              path="/admin" 
              element={
                <ProtectedRoute>
                  <AdminDashboard />
                </ProtectedRoute>
              } 
            />
          </Routes>
        </main>
        
        <Footer /> {/* 8. 全局 Footer（所有页面都显示） */}
      </Router>
    </AuthProvider>
  );
}

export default App;