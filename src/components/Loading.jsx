const Loading = () => {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-center">
          <div className="inline-block w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin mb-4"></div>
          <p className="text-gray-600">加载中...</p>
        </div>
      </div>
    );
  };
  
  export default Loading;