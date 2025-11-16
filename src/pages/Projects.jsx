import { useState, useEffect } from 'react';
import axios from 'axios';
import ProjectCard from '../components/ProjectCard';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';

// API 地址（与 AuthContext 一致）
const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000/api";

const Projects = () => {
  const [projects, setProjects] = useState([]); // 存储项目列表
  const [loading, setLoading] = useState(true); // 加载状态
  const [error, setError] = useState(null); // 错误提示

  // 1. 加载项目数据（页面渲染时调用 API）
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await axios.get(`${API_URL}/projects`);
        setProjects(res.data); // 假设后端返回数组：[{id, title, description, image, link}, ...]
      } catch (err) {
        setError("无法加载项目数据，请稍后重试");
        console.error("项目加载失败：", err);
      } finally {
        setLoading(false); // 无论成功/失败，都结束加载
      }
    };

    fetchProjects();
  }, []);

  // 2. 加载中：显示 Loading
  if (loading) return <Loading />;

  // 3. 错误：显示 ErrorMessage
  if (error) return <ErrorMessage message={error} />;

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8 text-center">我的项目</h1>

      {/* 4. 项目列表（网格布局，适配不同屏幕） */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.length > 0 ? (
          // 遍历项目，渲染 ProjectCard
          projects.map(project => (
            <ProjectCard key={project.id} project={project} />
          ))
        ) : (
          // 无项目数据时的提示
          <p className="col-span-full text-center text-gray-500 text-lg">暂无项目数据</p>
        )}
      </div>
    </div>
  );
};

export default Projects;