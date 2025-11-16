import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import ErrorMessage from '../components/ErrorMessage';

const Register = () => {
  const [username, setUsername] = useState(''); // 用户名
  const [email, setEmail] = useState(''); // 邮箱
  const [password, setPassword] = useState(''); // 密码
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { register, error, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // 1. 注册成功后，自动跳转首页（或之前访问的页面）
  useEffect(() => {
    if (isAuthenticated) {
      const from = location.state?.from || '/';
      navigate(from, { replace: true });
    }
  }, [isAuthenticated, navigate, location]);

  // 2. 表单提交处理
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    await register(username, email, password); // 调用注册函数
    setIsSubmitting(false);
  };

  return (
    <div className="max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-6 text-center">注册</h1>
      
      {/* 3. 错误提示 */}
      {error && <ErrorMessage message={error} />}

      {/* 4. 注册表单 */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="username" className="block text-sm font-medium mb-2">
            用户名
          </label>
          <input
            type="text"
            id="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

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
            密码（至少6位）
          </label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={6}
            className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full btn btn-primary disabled:bg-primary/70"
        >
          {isSubmitting ? "注册中..." : "注册"}
        </button>
      </form>

      {/* 5. 跳转登录页 */}
      <p className="text-center mt-6 text-gray-600">
        已有账号？<a href="/login" className="text-primary hover:underline">立即登录</a>
      </p>
    </div>
  );
};

export default Register;