import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Loading from './Loading';

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();

  // 加载中：显示 Loading
  if (loading) return <Loading />;

  // 未登录：重定向到登录页，并记录“从哪个页面来”（登录后可返回）
  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: window.location.pathname }} replace />;
  }

  // 已登录：渲染管理员后台
  return children;
};

export default ProtectedRoute;