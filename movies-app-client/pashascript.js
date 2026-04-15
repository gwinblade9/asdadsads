 const API_URL = 'http://127.0.0.1/api/movies';
const fetchBtn = document.getElementById('fetchBtn');
const moviesContainer = document.getElementById('moviesContainer');

//ЫЫЫЫ HTML в JS, потому что остальное лень
async function fetchMovies() {
    moviesContainer.innerHTML = `
        <div class="bg-white rounded-lg shadow-md p-6 text-center text-gray-500">
            <div class="inline-block animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
            <p class="mt-2">Loading movies...</p>
        </div>
    `;

    try {
        const response = await fetch(API_URL, {
                    mode: 'cors',
                    headers: {
                        'Accept': 'application/json',
                    }
                });
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        
        if (!Array.isArray(data)) {
            throw new Error('Expected an array of movies');
        }
        
        if (data.length === 0) {
            moviesContainer.innerHTML = `
                <div class="bg-white rounded-lg shadow-md p-6 text-center text-gray-500">
                    No movies found
                </div>
            `;
            return;
        }
        
        renderMovies(data);
    } catch (error) {
        console.error('Error fetching movies:', error);
        moviesContainer.innerHTML = `
            <div class="bg-white rounded-lg shadow-md p-6 text-center text-red-600">
                <p class="font-semibold">Failed to load movies</p>
                <p class="text-sm mt-1">${error.message}</p>
                <p class="text-xs text-gray-500 mt-2">Make sure the API is running at ${API_URL}</p>
            </div>
        `;
    }
}

function renderMovies(movies) {
    moviesContainer.innerHTML = movies.map(movie => `
        <div class="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition duration-200">
            <div class="flex justify-between items-start">
                <div class="flex-1">
                    <h2 class="text-xl font-semibold text-gray-800 mb-2">${escapeHtml(movie.title || 'Untitled')}</h2>
                    <p class="text-gray-600 mb-3">${escapeHtml(movie.description || 'No description')}</p>
                    <div class="flex flex-wrap gap-4 text-sm">
                        <div class="text-gray-500">
                            Duration: ${movie.duration ? `${movie.duration} min` : 'N/A'}
                        </div>
                        <div class="text-gray-500">
                            Release: ${movie.release_date || 'Unknown'}
                        </div>
                    </div>
                    ${movie.genres && movie.genres.length > 0 ? `
                        <div class="mt-3 flex flex-wrap gap-2">
                            ${movie.genres.map(genre => `<span class="inline-block bg-gray-200 rounded-full px-3 py-1 text-xs font-semibold text-gray-700">${escapeHtml(genre)}</span>`).join('')}
                        </div>
                    ` : ''}
                </div>
            </div>
        </div>
    `).join('');
}

function escapeHtml(str) {
    if (!str) return '';
    return str
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

fetchBtn.addEventListener('click', fetchMovies);