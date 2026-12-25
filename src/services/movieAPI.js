import axios from 'axios'

const movieAPI = axios.create({
    baseURL: 'https://api.themoviedb.org/3',
    headers: {
        Accept: 'application/json'
    }
})

movieAPI.interceptors.request.use((config) => {
    const apiKey = import.meta.env.VITE_TMDB_API_KEY?.trim()
    const token = import.meta.env.VITE_TMDB_TOKEN?.trim()

    if (apiKey) {
        config.params = {
            ...config.params,
            api_key: apiKey,
        }
    } else if (token && token !== 'paste_your_read_access_token_here') {
        config.headers.Authorization = `Bearer ${token}`
    } else {
        throw new Error('Set VITE_TMDB_API_KEY or VITE_TMDB_TOKEN in the project root .env.local file.')
    }

    return config
})

export const getPopularMovies = async () => {
    const { data } = await movieAPI.get('/movie/popular')
    return data.results
}

export const searchMovies = async (query) => {
    const { data } = await movieAPI.get('/search/movie', {
        params: { query },
    })
    return data.results
}

export const getMovieDetails = async (movieId) => {
    const [detailsResponse, creditsResponse] = await Promise.all([
        movieAPI.get(`/movie/${movieId}`),
        movieAPI.get(`/movie/${movieId}/credits`),
    ])

    return {
        ...detailsResponse.data,
        cast: creditsResponse.data.cast ?? [],
    }
}

export default movieAPI