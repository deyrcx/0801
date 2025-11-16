const Footer = () => {
    return (
      <footer className="bg-gray-50 py-6 border-t">
        <div className="container flex flex-col md:flex-row justify-between items-center">
          {/* 1. 版权信息 */}
          <div className="text-sm text-gray-600 mb-4 md:mb-0">
            © 2025 MyPortfolio. All rights reserved.
          </div>
  
          {/* 2. 社交媒体链接（替换为你的链接） */}
          <div className="flex space-x-4">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-primary">
              GitHub
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-primary">
              LinkedIn
            </a>
            <a href="mailto:your-email@example.com" className="text-gray-600 hover:text-primary">
              Email
            </a>
          </div>
        </div>
      </footer>
    );
  };
  
  export default Footer;