const Home = () => {
    return (
      <div className="max-w-4xl mx-auto">
        {/* 1. 个人介绍 */}
        <section className="mb-12 text-center">
          <h1 className="text-4xl font-bold mb-4 text-primary">你好，我是 [你的名字]</h1>
          <p className="text-xl text-gray-600 mb-6">
            全栈开发者 | 专注于 React & Node.js | 热爱技术与创作
          </p>
          <div className="w-24 h-1 bg-primary mx-auto"></div>
        </section>
  
        {/* 2. 技能展示 */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-6 text-center">我的技能</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="bg-gray-50 p-6 rounded-lg text-center hover:shadow-md transition-shadow">
              <h3 className="font-bold mb-2">React</h3>
              <p className="text-sm text-gray-600">组件开发、状态管理</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg text-center hover:shadow-md transition-shadow">
              <h3 className="font-bold mb-2">Node.js</h3>
              <p className="text-sm text-gray-600">后端 API 开发</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg text-center hover:shadow-md transition-shadow">
              <h3 className="font-bold mb-2">Tailwind CSS</h3>
              <p className="text-sm text-gray-600">响应式设计</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg text-center hover:shadow-md transition-shadow">
              <h3 className="font-bold mb-2">MongoDB</h3>
              <p className="text-sm text-gray-600">数据存储与查询</p>
            </div>
          </div>
        </section>
  
        {/* 3. 作品集亮点（跳转项目页） */}
        <section className="text-center">
          <h2 className="text-2xl font-semibold mb-6">我的项目</h2>
          <a 
            href="/projects" 
            className="btn btn-primary inline-block"
          >
            查看全部项目 →
          </a>
        </section>
      </div>
    );
  };
  
  export default Home;