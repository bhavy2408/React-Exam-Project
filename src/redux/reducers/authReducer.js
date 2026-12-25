import {
    SIGN_IN,
    SIGN_OUT,
    TOGGLE_FAVORITE,
    TOGGLE_WATCHLIST,
} from '../actions/authActions'
import { toggleSavedMovie } from '../../utils/movieStorage'

const emptyState = {
    user: null,
    favorites: [],
    watchlist: [],
}

function getInitialState() {
    try {
        const savedState = localStorage.getItem('movie-library-auth')
        if (!savedState) return emptyState

        const parsedState = JSON.parse(savedState)
        return {
            user: parsedState.user ?? null,
            favorites: Array.isArray(parsedState.favorites)
                ? parsedState.favorites
                : [],
            watchlist: Array.isArray(parsedState.watchlist)
                ? parsedState.watchlist
                : [],
        }
    } catch (error) {
        console.error('Could not restore your movie library from local storage.', error)
        return emptyState
    }
}

const initialState = getInitialState()

export default function authReducer(state = initialState, action) {
    switch (action.type) {
        case SIGN_IN:
            return { ...state, user: action.payload }
        case SIGN_OUT:
            return { ...state, user: null }
        case TOGGLE_FAVORITE:
            return {
                ...state,
                favorites: toggleSavedMovie(state.favorites, action.payload),
            }
        case TOGGLE_WATCHLIST:
            return {
                ...state,
                watchlist: toggleSavedMovie(state.watchlist, action.payload),
            }
        default:
            return state
    }
}
