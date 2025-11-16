const ProjectCard = ({ project }) => {
    const { title, description, image, link } = project;
  
    return (
      <div className="border rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow">
        {/* 项目图片（用占位图兜底） */}
        <div className="h-48 bg-gray-100 flex items-center justify-center">
          <img 
            src={image || "https://via.placeholder.com/300x200?text=Project+Image"} 
            alt={title} 
            className="w-full h-full object-cover"
          />
        </div>
  
        {/* 项目信息 */}
        <div className="p-6">
          <h3 className="text-xl font-semibold mb-2">{title}</h3>
          <p className="text-gray-600 mb-4 line-clamp-3">{description}</p>
  
          {/* 项目链接（有链接才显示） */}
          {link && (
            <a 
              href={link} 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-block text-primary hover:underline"
            >
              查看详情 →
            </a>
          )}
        </div>
      </div>
    );
  };
  
  export default ProjectCard;