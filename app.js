// A completely free, public API mirror that requires NO API KEY
const API_URL = `https://imdb.iamidiotareyoutoo.com/search?q=`;

const searchForm = document.getElementById('search-form');
const searchInput = document.getElementById('search-input');
const moviesGrid = document.getElementById('movies-grid');
const loader = document.getElementById('loader');
const messageContainer = document.getElementById('message-container');

searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const query = searchInput.value.trim();
    if (query) fetchMovies(query);
});

async function fetchMovies(searchTerm) {
    showLoader(true);
    clearResults();

    try {
        const response = await fetch(`${API_URL}${encodeURIComponent(searchTerm)}`);
        const data = await response.json();

        // This API returns an object containing a 'description' array of items
        if (data && data.description && data.description.length > 0) {
            displayMovies(data.description);
            showMessage('');
        } else {
            showErrorState("No titles found matching that search.");
        }
    } catch (error) {
        console.error(error);
        showErrorState("Network error. Please try again later.");
    } finally {
        showLoader(false);
    }
}

function displayMovies(movies) {
    movies.forEach(movie => {
        // Mapping the new API properties safely 
        // (#TITLE = Title, #YEAR = Year, #IMG_POSTER = Poster image URL, #TYPE = Feature/Series)
        const title = movie["#TITLE"] || "Unknown Title";
        const year = movie["#YEAR"] || "N/A";
        const type = movie["#TYPE"] || "Movie";
        const posterUrl = movie["#IMG_POSTER"] ? movie["#IMG_POSTER"] : 'https://images.unsplash.com/photo-1594909122845-11baa439b7bf?q=80&w=500&auto=format&fit=crop';
        
        const cardHtml = `
            <div class="col">
                <div class="card h-100 movie-card shadow-sm">
                    <div class="poster-wrapper">
                        <img src="${posterUrl}" alt="${title}" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1594909122845-11baa439b7bf?q=80&w=500&auto=format&fit=crop'">
                    </div>
                    <div class="card-body-custom">
                        <div class="movie-title text-truncate text-white" title="${title}">${title}</div>
                        <div class="movie-meta d-flex justify-content-between align-items-center">
                            <span>${year}</span>
                            <span class="badge bg-secondary text-capitalize py-1 px-2" style="font-size: 0.7rem; background-color: rgba(255,255,255,0.1) !important;">${type}</span>
                        </div>
                    </div>
                </div>
            </div>
        `;
        moviesGrid.insertAdjacentHTML('beforeend', cardHtml);
    });
}

function showLoader(isLoading) {
    isLoading ? loader.classList.remove('d-none') : loader.classList.add('d-none');
}

function showMessage(text) {
    if (text) {
        messageContainer.innerHTML = `<div class="text-muted py-5"><p class="fs-5 m-0">${text}</p></div>`;
        messageContainer.classList.remove('d-none');
    } else {
        messageContainer.classList.add('d-none');
    }
}

function showErrorState(errorMsg) {
    messageContainer.innerHTML = `
        <div class="text-muted py-5">
            <i class="bi bi-exclamation-circle display-4 text-danger mb-2 d-block"></i>
            <p class="fs-5 m-0">${errorMsg}</p>
        </div>`;
    messageContainer.classList.remove('d-none');
}

function clearResults() {
    moviesGrid.innerHTML = '';
}