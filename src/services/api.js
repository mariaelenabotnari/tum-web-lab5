import axios from 'axios';

const BASE_URL = 'http://127.0.0.1:8000';

const apiClient = axios.create({
    baseURL: BASE_URL,
    headers: { 'Content-Type': 'application/json' }
});

let tokenExpiry = null;

export async function ensureToken() {
    if (!tokenExpiry || Date.now() >= tokenExpiry) {
        const res = await apiClient.post('/token', { role: 'ADMIN' });
        const token = res.data.access_token;
        apiClient.defaults.headers.common['Authorization'] = `Bearer ${token}`;
        tokenExpiry = Date.now() + 25 * 60 * 1000; // refresh every 25 min
    }
}

export async function fetchMovies(params = {}) {
    await ensureToken();
    const res = await apiClient.get('/movies', { params });
    return res.data;
}

export async function fetchMovie(id) {
    await ensureToken();
    const res = await apiClient.get(`/movies/${id}`);
    return res.data;
}

export async function createMovie(movie) {
    await ensureToken();
    const res = await apiClient.post('/movies', movie);
    return res.data;
}

export async function updateMovie(id, updates) {
    await ensureToken();
    const res = await apiClient.put(`/movies/${id}`, updates);
    return res.data;
}

export async function deleteMovie(id) {
    await ensureToken();
    await apiClient.delete(`/movies/${id}`);
}

export async function toggleFavorite(id) {
    await ensureToken();
    const res = await apiClient.patch(`/movies/${id}/favorite`);
    return res.data;
}

export async function setRating(id, rating) {
    await ensureToken();
    const res = await apiClient.patch(`/movies/${id}/rating`, null, {
        params: { rating }
    });
    return res.data;
}

export async function removeRating(id) {
    await ensureToken();
    const res = await apiClient.delete(`/movies/${id}/rating`);
    return res.data;
}

export async function addComment(movieId, comment) {
    await ensureToken();
    const res = await apiClient.post(`/movies/${movieId}/comments`, comment);
    return res.data;
}

export async function editComment(movieId, index, comment) {
    await ensureToken();
    const res = await apiClient.put(`/movies/${movieId}/comments/${index}`, comment);
    return res.data;
}

export async function deleteComment(movieId, index) {
    await ensureToken();
    const res = await apiClient.delete(`/movies/${movieId}/comments/${index}`);
    return res.data;
}