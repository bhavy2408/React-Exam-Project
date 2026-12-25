import {
    getMovieDetails,
    getPopularMovies,
    searchMovies as requestSearchMovies,
} from '../../services/movieAPI'
import {
    fetchMoviesRequest,
    fetchMoviesSuccess,
    fetchMoviesFailure,
    clearSearch,
} from './movieActions'

const getErrorMessage = (error) =>
    error.response?.data?.status_message ||
    error.message ||
    'Something went wrong while loading movies.'

export const fetchPopularMovies = () => async (dispatch) => {
    dispatch(fetchMoviesRequest('popular'))

    try {
        const movies = await getPopularMovies()
        dispatch(fetchMoviesSuccess('popular', movies))
    } catch (error) {
        dispatch(fetchMoviesFailure('popular', getErrorMessage(error)))
    }
}

export const searchMovies = (query) => async (dispatch) => {
    const normalizedQuery = query.trim()

    if (!normalizedQuery) {
        dispatch(clearSearch())
        return
    }

    dispatch(fetchMoviesRequest('search', normalizedQuery))

    try {
        const movies = await requestSearchMovies(normalizedQuery)
        dispatch(fetchMoviesSuccess('search', movies, normalizedQuery))
    } catch (error) {
        dispatch(
            fetchMoviesFailure('search', getErrorMessage(error), normalizedQuery),
        )
    }
}

export const fetchMovieDetails = (movieId) => async (dispatch) => {
    const requestId = String(movieId)
    dispatch(fetchMoviesRequest('details', requestId))

    try {
        const movie = await getMovieDetails(movieId)
        dispatch(fetchMoviesSuccess('details', movie, requestId))
    } catch (error) {
        dispatch(fetchMoviesFailure('details', getErrorMessage(error), requestId))
    }
}