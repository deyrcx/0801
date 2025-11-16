import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext'; // 引入 AuthContext

const Header = () => {
  const { isAuthenticated, logout, user } = useAuth();
  const navigate = useNavigate(); // 用于注销后跳转首页

  // 注销处理：清除状态并跳转
  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="bg-white shadow-sm py-4 sticky top-0 z-10">
      <div className="container flex justify-between items-center">
        {/* 1. Logo：点击跳转首页 */}
        <Link to="/" className="text-2xl font-bold text-primary">
          MyPortfolio
        </Link>

        {/* 2. 桌面端导航（隐藏移动端） */}
        <nav className="hidden md:flex items-center space-x-6">
          <Link to="/" className="hover:text-primary transition-colors">首页</Link>
          <Link to="/projects" className="hover:text-primary transition-colors">项目</Link>
          <Link to="/blog" className="hover:text-primary transition-colors">博客</Link>
          <Link to="/contact" className="hover:text-primary transition-colors">联系我</Link>

          {/* 3. 身份感知导航：登录/未登录显示不同内容 */}
          {isAuthenticated ? (
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">欢迎，{user?.username}</span>
              <Link to="/admin" className="btn btn-outline">管理员后台</Link>
              <button 
                onClick={handleLogout} 
                className="btn border border-red-500 text-red-600 hover:bg-red-50"
              >
                注销
              </button>
            </div>
          ) : (
            <div className="flex space-x-4">
              <Link to="/login" className="btn btn-outline">登录</Link>
              <Link to="/register" className="btn btn-primary">注册</Link>
            </div>
          )}
        </nav>

        {/* 4. 移动端汉堡菜单（简化版，点击可扩展，此处用占位符） */}
        <button className="md:hidden text-dark text-xl">
          ☰
        </button>
      </div>
    </header>
  );
};

export default Header;