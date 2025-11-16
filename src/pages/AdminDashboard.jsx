import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000/api";

const AdminDashboard = () => {
  const { token } = useAuth(); // 获取当前用户的 Token
  const [activeTab, setActiveTab] = useState("projects"); // 切换“项目/博客”管理
  const [projects, setProjects] = useState([]); // 项目列表
  const [loading, setLoading] = useState(true); // 加载状态
  const [error, setError] = useState(null); // 错误提示

  // 1. 表单数据（创建/编辑项目共用）
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    image: "",
    link: ""
  });
  const [isEditing, setIsEditing] = useState(false); // 是否为编辑模式
  const [editId, setEditId] = useState(null); // 编辑的项目 ID

  // 2. 切换标签页时加载对应数据（此处先实现项目管理）
  useEffect(() => {
    if (activeTab === "projects") {
      fetchProjects(); // 加载项目数据
    } else {
      // 博客管理后续实现，暂存
      setLoading(false);
    }
  }, [activeTab]);

  // 3. 获取所有项目（管理员权限，需带 Token）
  const fetchProjects = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${API_URL}/projects`, {
        headers: { Authorization: `Bearer ${token}` } // 携带 JWT Token
      });
      setProjects(res.data);
    } catch (err) {
      setError("无法加载项目，请重试（可能是 Token 过期）");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // 4. 表单输入变化：更新 formData
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // 5. 提交项目（创建/编辑）
  const handleSubmitProject = async (e) => {
    e.preventDefault();
    setError(null);

    try {
      const config = {
        headers: { Authorization: `Bearer ${token}` } // 携带 Token
      };

      if (isEditing) {
        // 编辑项目：PUT 请求
        await axios.put(`${API_URL}/projects/${editId}`, formData, config);
      } else {
        // 创建项目：POST 请求
        await axios.post(`${API_URL}/projects`, formData, config);
      }

      // 重置表单并重新加载项目列表
      resetForm();
      fetchProjects();
    } catch (err) {
      setError(isEditing ? "更新项目失败" : "创建项目失败");
      console.error(err);
    }
  };

  // 6. 编辑项目：加载项目数据到表单
  const handleEditProject = (project) => {
    setFormData({
      title: project.title,
      description: project.description,
      image: project.image,
      link: project.link
    });
    setIsEditing(true);
    setEditId(project.id);
  };

  // 7. 删除项目：需确认，带 Token
  const handleDeleteProject = async (id) => {
    if (!window.confirm("确定要删除这个项目吗？删除后无法恢复！")) return;
    setError(null);

    try {
      await axios.delete(`${API_URL}/projects/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchProjects(); // 重新加载项目列表
    } catch (err) {
      setError("删除项目失败");
      console.error(err);
    }
  };

  // 8. 重置表单：退出编辑模式
  const resetForm = () => {
    setFormData({ title: "", description: "", image: "", link: "" });
    setIsEditing(false);
    setEditId(null);
  };

  // 9. 加载中：显示 Loading
  if (loading) return <Loading />;

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">管理员后台</h1>

      {/* 10. 标签页切换（项目/博客） */}
      <div className="border-b mb-6">
        <button
          onClick={() => setActiveTab("projects")}
          className={`px-4 py-2 mr-2 border-b-2 ${
            activeTab === "projects" ? "border-primary text-primary" : "border-transparent text-gray-500"
          }`}
        >
          项目管理
        </button>
        <button
          onClick={() => setActiveTab("blog")}
          className={`px-4 py-2 mr-2 border-b-2 ${
            activeTab === "blog" ? "border-primary text-primary" : "border-transparent text-gray-500"
          }`}
        >
          博客管理（待实现）
        </button>
      </div>

      {/* 11. 错误提示 */}
      {error && <ErrorMessage message={error} />}

      {/* 12. 项目管理模块 */}
      {activeTab === "projects" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* 左侧：创建/编辑表单 */}
          <div className="lg:col-span-1">
            <div className="border rounded-lg p-6 bg-white">
              <h2 className="text-xl font-semibold mb-4">
                {isEditing ? "编辑项目" : "创建项目"}
              </h2>
              <form onSubmit={handleSubmitProject} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2" htmlFor="title">
                    项目标题 *
                  </label>
                  <input
                    type="text"
                    id="title"
                    name="title"
                    value={formData.title}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2" htmlFor="description">
                    项目描述 *
                  </label>
                  <textarea
                    id="description"
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    required
                    rows="4"
                    className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  ></textarea>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2" htmlFor="image">
                    图片链接（可选）
                  </label>
                  <input
                    type="text"
                    id="image"
                    name="image"
                    value={formData.image}
                    onChange={handleInputChange}
                    placeholder="https://..."
                    className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2" htmlFor="link">
                    项目链接（可选）
                  </label>
                  <input
                    type="text"
                    id="link"
                    name="link"
                    value={formData.link}
                    onChange={handleInputChange}
                    placeholder="https://..."
                    className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>

                <div className="flex space-x-4">
                  <button type="submit" className="btn btn-primary flex-1">
                    {isEditing ? "更新项目" : "创建项目"}
                  </button>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="btn btn-outline"
                  >
                    重置
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* 右侧：项目列表 */}
          <div className="lg:col-span-2">
            <h2 className="text-xl font-semibold mb-4">项目列表</h2>
            {projects.length > 0 ? (
              <div className="space-y-4">
                {projects.map(project => (
                  <div
                    key={project.id}
                    className="border rounded-lg p-4 flex justify-between items-center bg-white hover:shadow-sm transition-shadow"
                  >
                    <div>
                      <h3 className="font-semibold text-lg">{project.title}</h3>
                      <p className="text-sm text-gray-600 line-clamp-1 mt-1">
                        {project.description}
                      </p>
                    </div>
                    <div className="flex space-x-3">
                      <button
                        onClick={() => handleEditProject(project)}
                        className="text-primary hover:underline text-sm"
                      >
                        编辑
                      </button>
                      <button
                        onClick={() => handleDeleteProject(project.id)}
                        className="text-red-600 hover:underline text-sm"
                      >
                        删除
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="border rounded-lg p-8 text-center bg-white">
                <p className="text-gray-500">暂无项目数据，点击左侧创建第一个项目吧！</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 13. 博客管理模块（待实现） */}
      {activeTab === "blog" && (
        <div className="border rounded-lg p-8 text-center bg-white">
          <p className="text-gray-500">博客管理功能开发中...</p>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;