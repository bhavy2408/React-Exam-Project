import {
    CLEAR_SEARCH,
    MOVIES_FAILURE,
    MOVIES_REQUEST,
    MOVIES_SUCCESS,
} from '../actions/movieActions'

const initialState = {
    popular: [],
    searchResults: [],
    selectedMovie: null,
    detailsRequestId: null,
    searchQuery: '',
    loading: {
        popular: false,
        search: false,
        details: false,
    },
    errors: {
        popular: null,
        search: null,
        details: null,
    },
}

function isCurrentSearch(state, query) {
    return query === state.searchQuery
}

export default function movieReducer(state = initialState, action) {
    switch (action.type) {
        case MOVIES_REQUEST: {
            const { key, query } = action.payload
            return {
                ...state,
                searchQuery: key === 'search' ? query : state.searchQuery,
                selectedMovie: key === 'details' ? null : state.selectedMovie,
                detailsRequestId: key === 'details' ? query : state.detailsRequestId,
                loading: { ...state.loading, [key]: true },
                errors: { ...state.errors, [key]: null },
            }
        }
        case MOVIES_SUCCESS: {
            const { key, movies, query } = action.payload
            if (key === 'search' && !isCurrentSearch(state, query)) return state
            if (key === 'details' && query !== state.detailsRequestId) return state

            return {
                ...state,
                popular: key === 'popular' ? movies : state.popular,
                searchResults: key === 'search' ? movies : state.searchResults,
                selectedMovie: key === 'details' ? movies : state.selectedMovie,
                loading: { ...state.loading, [key]: false },
            }
        }
        case MOVIES_FAILURE: {
            const { key, error, query } = action.payload
            if (key === 'search' && !isCurrentSearch(state, query)) return state
            if (key === 'details' && query !== state.detailsRequestId) return state

            return {
                ...state,
                loading: { ...state.loading, [key]: false },
                errors: { ...state.errors, [key]: error },
            }
        }
        case CLEAR_SEARCH:
            return {
                ...state,
                searchQuery: '',
                searchResults: [],
                loading: { ...state.loading, search: false },
                errors: { ...state.errors, search: null },
            }
        default:
            return state
    }
}