import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import ErrorMessage from '../components/ErrorMessage';

const Login = () => {
  const [email, setEmail] = useState(''); // 邮箱输入
  const [password, setPassword] = useState(''); // 密码输入
  const [isSubmitting, setIsSubmitting] = useState(false); // 防止重复提交

  const { login, error, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // 1. 若已登录，自动跳转首页（或之前访问的页面）
  useEffect(() => {
    if (isAuthenticated) {
      // 从哪里来，回哪里去（比如访问 /admin 被拦截，登录后返回 /admin）
      const from = location.state?.from || '/';
      navigate(from, { replace: true });
    }
  }, [isAuthenticated, navigate, location]);

  // 2. 表单提交处理
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return; // 防止重复点击

    setIsSubmitting(true);
    await login(email, password); // 调用 AuthContext 的登录函数
    setIsSubmitting(false);
  };

  return (
    <div className="max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-6 text-center">登录</h1>
      
      {/* 3. 错误提示（登录失败时显示） */}
      {error && <ErrorMessage message={error} />}

      {/* 4. 登录表单 */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="email" className="block text-sm font-medium mb-2">
            邮箱
          </label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        <div>
          <label htmlFor="password" className="block text-sm font-medium mb-2">
            密码
          </label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full btn btn-primary disabled:bg-primary/70"
        >
          {isSubmitting ? "登录中..." : "登录"}
        </button>
      </form>

      {/* 5. 跳转注册页 */}
      <p className="text-center mt-6 text-gray-600">
        还没有账号？<a href="/register" className="text-primary hover:underline">立即注册</a>
      </p>
    </div>
  );
};

export default Login;