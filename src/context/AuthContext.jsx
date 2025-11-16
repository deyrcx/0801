import { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

// 1. 创建 Context
const AuthContext = createContext();

// 2. 后端 API 地址（本地开发用 localhost，部署后替换为线上地址）
const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000/api";

// 3. Provider 组件：管理全局 auth 状态
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); // 存储用户信息（用户名、邮箱等）
  const [token, setToken] = useState(localStorage.getItem('token')); // 存储 JWT
  const [loading, setLoading] = useState(true); // 初始化加载状态
  const [error, setError] = useState(null); // 错误提示（登录/注册失败）

  // 4. 初始化：若有 Token，自动验证用户身份（刷新页面不丢失登录状态）
  useEffect(() => {
    const verifyToken = async () => {
      if (token) {
        try {
          const res = await axios.get(`${API_URL}/users/me`, {
            headers: { Authorization: `Bearer ${token}` } // 携带 Token 验证
          });
          setUser(res.data); // 验证成功，存储用户信息
        } catch (err) {
          setError("Token 无效，请重新登录");
          localStorage.removeItem('token'); // 清除无效 Token
          setToken(null);
        }
      }
      setLoading(false); // 加载完成，渲染子组件
    };

    verifyToken();
  }, [token]);

  // 5. 登录函数（接收邮箱、密码，返回登录结果）
  const login = async (email, password) => {
    setError(null); // 清空之前的错误
    try {
      const res = await axios.post(`${API_URL}/users/login`, { email, password });
      const { token, user } = res.data;

      // 存储 Token 和用户信息
      localStorage.setItem('token', token);
      setToken(token);
      setUser(user);
      return true; // 登录成功
    } catch (err) {
      setError(err.response?.data?.message || "登录失败，请检查账号密码");
      return false; // 登录失败
    }
  };

  // 6. 注册函数（接收用户名、邮箱、密码）
  const register = async (username, email, password) => {
    setError(null);
    try {
      const res = await axios.post(`${API_URL}/users/register`, {
        username, email, password
      });
      const { token, user } = res.data;

      // 自动登录（注册成功后无需重新登录）
      localStorage.setItem('token', token);
      setToken(token);
      setUser(user);
      return true;
    } catch (err) {
      setError(err.response?.data?.message || "注册失败，邮箱可能已被使用");
      return false;
    }
  };

  // 7. 注销函数（清除 Token 和用户信息）
  const logout = () => {
    localStorage.removeItem('token');
    setToken(null);
    setUser(null);
  };

  // 8. 提供给子组件的上下文数据
  const contextValue = {
    user,
    token,
    loading,
    error,
    login,
    register,
    logout,
    isAuthenticated: !!token // 快捷判断：是否已登录
  };

  return (
    <AuthContext.Provider value={contextValue}>
      {!loading && children} {/* 加载完成后再渲染页面，避免闪屏 */}
    </AuthContext.Provider>
  );
};

// 9. 自定义 Hook：简化组件调用（不用每次都写 useContext(AuthContext)）
export const useAuth = () => useContext(AuthContext);