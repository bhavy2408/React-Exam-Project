export const SIGN_IN = 'auth/signIn'
export const SIGN_OUT = 'auth/signOut'
export const TOGGLE_FAVORITE = 'auth/toggleFavorite'
export const TOGGLE_WATCHLIST = 'auth/toggleWatchlist'

const persistAuth = (state) => {
    try {
        localStorage.setItem('movie-library-auth', JSON.stringify(state))
    } catch (error) {
        console.error('Could not save your movie library to local storage.', error)
    }
}

export const signIn = (email) => (dispatch, getState) => {
    const user = { email }
    dispatch({ type: SIGN_IN, payload: user })
    persistAuth(getState().auth)
}

export const signOut = () => (dispatch, getState) => {
    dispatch({ type: SIGN_OUT })
    persistAuth(getState().auth)
}

export const toggleFavorite = (movie) => (dispatch, getState) => {
    dispatch({ type: TOGGLE_FAVORITE, payload: movie })
    persistAuth(getState().auth)
}

export const toggleWatchlist = (movie) => (dispatch, getState) => {
    dispatch({ type: TOGGLE_WATCHLIST, payload: movie })
    persistAuth(getState().auth)
}

