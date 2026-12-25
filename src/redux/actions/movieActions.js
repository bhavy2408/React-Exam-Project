export const MOVIES_REQUEST = 'movies/request'
export const MOVIES_SUCCESS = 'movies/success'
export const MOVIES_FAILURE = 'movies/failure'
export const CLEAR_SEARCH = 'movies/clearSearch'

export const fetchMoviesRequest = (key, query = '') => ({
    type: MOVIES_REQUEST,
    payload: { key, query },
})

export const fetchMoviesSuccess = (key, movies, query = '') => ({
    type: MOVIES_SUCCESS,
    payload: { key, movies, query },
})

export const fetchMoviesFailure = (key, error, query = '') => ({
    type: MOVIES_FAILURE,
    payload: { key, error, query },
})

export const clearSearch = () => ({ type: CLEAR_SEARCH })