export function toggleSavedMovie(movies, movie) {
    return movies.some((savedMovie) => savedMovie.id === movie.id)
        ? movies.filter((savedMovie) => savedMovie.id !== movie.id)
        : [...movies, movie]
}
