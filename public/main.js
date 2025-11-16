// TMDB API 核心配置（全局作用域，确保所有函数可访问）
const API_KEY = '9b8eea2e586e31ac2444cdd683c65a61';
const BASE_API_URL = 'https://api.themoviedb.org/3';
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';

// DOM 元素缓存（提前获取，避免重复查询DOM）
const movieContainer = document.getElementById('movie-container');
const searchInput = document.getElementById('search-input');
const searchBtn = document.getElementById('search-btn');

// 页面加载完成后自动获取热门电影
document.addEventListener('DOMContentLoaded', fetchPopularMovies);

// 绑定搜索相关事件
searchBtn.addEventListener('click', handleSearch);
searchInput.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') {
        handleSearch();
    }
});

/**
 * 显示加载状态提示
 * 功能：在电影容器中显示加载文本，告知用户数据正在请求
 */
function showLoading() {
    movieContainer.innerHTML = '<p class="loading">Loading movies...</p>';
}

/**
 * 显示错误信息提示
 * @param {string} message - 错误描述文本
 * 功能：在电影容器中显示具体错误信息，提升用户体验
 */
function showError(message) {
    movieContainer.innerHTML = `<p class="error">${message}</p>`;
}

/**
 * 获取热门电影数据并渲染到页面
 * 功能：调用 TMDB 热门电影接口，请求成功后渲染列表，失败则显示错误
 */
function fetchPopularMovies() {
    showLoading();
    const requestUrl = `${BASE_API_URL}/movie/popular?api_key=${API_KEY}&language=en-US&page=1`;
    
    fetch(requestUrl)
        .then(response => {
            if (!response.ok) {
                throw new Error('Failed to fetch popular movies');
            }
            return response.json();
        })
        .then(data => {
            renderMovies(data.results);
        })
        .catch(error => {
            showError(error.message);
            console.error(error);
        });
}

/**
 * 处理电影搜索逻辑
 * 功能：获取搜索框输入内容，验证后调用搜索接口，根据结果展示电影或提示信息
 */
function handleSearch() {
    const searchQuery = searchInput.value.trim();
    
    // 验证搜索输入，为空则提示用户
    if (!searchQuery) {
        alert('Please enter a movie title');
        return;
    }

    showLoading();
    const requestUrl = `${BASE_API_URL}/search/movie?api_key=${API_KEY}&language=en-US&query=${encodeURIComponent(searchQuery)}&page=1`;
    
    fetch(requestUrl)
        .then(response => {
            if (!response.ok) {
                throw new Error('Search failed. Please try again.');
            }
            return response.json();
        })
        .then(data => {
            // 无搜索结果时显示提示文本
            if (data.results.length === 0) {
                movieContainer.innerHTML = '<p class="loading">No movies found. Try another search.</p>';
                return;
            }
            renderMovies(data.results);
        })
        .catch(error => {
            showError(error.message);
            console.error(error);
        });
}

/**
 * 渲染电影列表到页面
 * @param {Array} movies - 电影数据数组（包含单部电影的海报、标题、评分等信息）
 * 功能：遍历电影数据，创建卡片元素并添加到容器，无海报时显示占位图
 */
function renderMovies(movies) {
    // 清空容器，避免数据叠加
    movieContainer.innerHTML = '';

    // 遍历每部电影，生成对应的卡片
    movies.forEach(movie => {
        const movieCard = document.createElement('div');
        movieCard.className = 'movie-card';

        // 处理海报图路径：有海报则用 TMDB 图片，无则用占位图
        const posterImageUrl = movie.poster_path 
            ? `${IMAGE_BASE_URL}${movie.poster_path}` 
            : 'https://via.placeholder.com/500x750?text=No+Poster';

        // 设置电影卡片的 HTML 结构
        movieCard.innerHTML = `
            <img src="${posterImageUrl}" alt="${movie.title}" class="movie-poster">
            <div class="movie-info">
                <h3 class="movie-title">${movie.title}</h3>
                <span class="movie-rating">${movie.vote_average.toFixed(1)}</span>
            </div>
        `;

        // 将卡片添加到页面容器中
        movieContainer.appendChild(movieCard);
    });
}