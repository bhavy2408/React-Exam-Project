import React from "react";
import { Link } from "react-router-dom";

function MovieCard({ movie, actionLabel, onAction }) {
    const poster = movie.poster_path
        ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
        : null;
    const year = movie.release_date?.slice(0, 4);

    return (
        <article className="movie-card">
            <Link className="movie-card-link" to={`/movies/${movie.id}`}>
                <div className="poster-wrap">
                    {poster ? (
                        <img
                            src={poster}
                            alt={`${movie.title} poster`}
                            loading="lazy"
                        />
                    ) : (
                        <div className="poster-placeholder">Poster unavailable</div>
                    )}
                    <span className="rating-badge">
                        ★ {Number(movie.vote_average || 0).toFixed(1)}
                    </span>
                </div>
                <div className="movie-card-info">
                    <h3>{movie.title}</h3>
                    <p>{year || "Release date unavailable"}</p>
                </div>
            </Link>
            {actionLabel && onAction && (
                <button
                    className="card-action"
                    onClick={() => onAction(movie)}
                    type="button"
                >
                    {actionLabel}
                </button>
            )}
        </article>
    );
}

function MovieList({
    movies = [],
    loading = false,
    error = null,
    onRetry,
    emptyMessage = "No movies to show yet.",
    actionLabel,
    onAction,
}) {
    if (loading) {
        return (
            <div className="state-panel" role="status">
                <span className="loading-spinner" />
                <p>Loading movies...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="state-panel error-panel" role="alert">
                <p>{error}</p>
                {onRetry && (
                    <button className="button button-outline" onClick={onRetry}>
                        Try again
                    </button>
                )}
            </div>
        );
    }

    if (!movies.length) {
        return <div className="state-panel"><p>{emptyMessage}</p></div>;
    }

    return (
        <div className="movie-grid">
            {movies.map((movie) => (
                <MovieCard
                    key={movie.id}
                    movie={movie}
                    actionLabel={actionLabel}
                    onAction={onAction}
                />
            ))}
        </div>
    );
}

export default MovieList;