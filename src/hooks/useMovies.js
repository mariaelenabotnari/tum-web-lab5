import { useState, useEffect } from 'react';
import * as api from '../services/api';

export function useMovies() {
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const loadMovies = async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await api.fetchMovies({ limit: 100 });
            setMovies(data);
        } catch (e) {
            setError(e.response?.data?.detail || e.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadMovies();
    }, []);

    const addMovie = async (movie) => {
        try {
            const created = await api.createMovie(movie);
            setMovies(prev => [created, ...prev]);
        } catch (e) {
            throw new Error(e.response?.data?.detail || 'Failed to add movie');
        }
    };

    const deleteMovie = async (id) => {
        try {
            await api.deleteMovie(id);
            setMovies(prev => prev.filter(m => m.id !== id));
        } catch (e) {
            throw new Error(e.response?.data?.detail || 'Failed to delete movie');
        }
    };

    const toggleFavorite = async (id) => {
        try {
            const updated = await api.toggleFavorite(id);
            setMovies(prev => prev.map(m => m.id === id ? updated : m));
        } catch (e) {
            throw new Error(e.response?.data?.detail || 'Failed to toggle favorite');
        }
    };

    const setRating = async (id, rating) => {
        try {
            const updated = await api.setRating(id, rating);
            setMovies(prev => prev.map(m => m.id === id ? updated : m));
        } catch (e) {
            throw new Error(e.response?.data?.detail || 'Failed to set rating');
        }
    };

    const addComment = async (movieId, text) => {
        try {
            const updated = await api.addComment(movieId, {
                text,
                date: new Date().toLocaleDateString()
            });
            setMovies(prev => prev.map(m => m.id === movieId ? updated : m));
        } catch (e) {
            throw new Error(e.response?.data?.detail || 'Failed to add comment');
        }
    };

    const editComment = async (movieId, index, newText) => {
        try {
            const updated = await api.editComment(movieId, index, {
                text: newText,
                date: new Date().toLocaleDateString()
            });
            setMovies(prev => prev.map(m => m.id === movieId ? updated : m));
        } catch (e) {
            throw new Error(e.response?.data?.detail || 'Failed to edit comment');
        }
    };

    const deleteComment = async (movieId, index) => {
        try {
            const updated = await api.deleteComment(movieId, index);
            setMovies(prev => prev.map(m => m.id === movieId ? updated : m));
        } catch (e) {
            throw new Error(e.response?.data?.detail || 'Failed to delete comment');
        }
    };

    return {
        movies,
        loading,
        error,
        addMovie,
        deleteMovie,
        toggleFavorite,
        setRating,
        addComment,
        editComment,
        deleteComment
    };
}