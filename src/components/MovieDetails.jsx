import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import {
    toggleFavorite,
    toggleWatchlist,
} from "../redux/actions/authActions";
import { fetchMovieDetails } from "../redux/actions/MoviesThunk";

function MovieDetails() {
    const { movieId } = useParams();
    const dispatch = useDispatch();
    const { selectedMovie, loading, errors } = useSelector((state) => state.movies);
    const { user, favorites, watchlist } = useSelector((state) => state.auth);

    useEffect(() => {
        dispatch(fetchMovieDetails(movieId));
        window.scrollTo({ top: 0, behavior: "smooth" });
    }, [dispatch, movieId]);

    if (loading.details) {
        return (
            <main className="page-shell">
                <div className="state-panel" role="status">
                    <span className="loading-spinner" />
                    <p>Loading movie details...</p>
                </div>
            </main>
        );
    }

    if (errors.details) {
        return (
            <main className="page-shell">
                <div className="state-panel error-panel" role="alert">
                    <p>{errors.details}</p>
                    <button
                        className="button button-outline"
                        onClick={() => dispatch(fetchMovieDetails(movieId))}
                    >
                        Try again
                    </button>
                </div>
            </main>
        );
    }

    if (!selectedMovie) return null;

    const poster = selectedMovie.poster_path
        ? `https://image.tmdb.org/t/p/w500${selectedMovie.poster_path}`
        : null;
    const backdrop = selectedMovie.backdrop_path
        ? `https://image.tmdb.org/t/p/w1280${selectedMovie.backdrop_path}`
        : null;
    const isFavorite = favorites.some((movie) => movie.id === selectedMovie.id);
    const isInWatchlist = watchlist.some((movie) => movie.id === selectedMovie.id);

    return (
        <main className="details-page">
            {backdrop && (
                <div
                    className="details-backdrop"
                    style={{ backgroundImage: `url("${backdrop}")` }}
                    aria-hidden="true"
                />
            )}
            <section className="details-content page-shell">
                <Link className="back-link" to="/">← Back to discover</Link>
                <div className="details-layout">
                    <div className="details-poster-wrap">
                        {poster ? (
                            <img
                                className="details-poster"
                                src={poster}
                                alt={`${selectedMovie.title} poster`}
                            />
                        ) : (
                            <div className="details-poster poster-placeholder">
                                Poster unavailable
                            </div>
                        )}
                    </div>
                    <div className="details-copy">
                        <p className="eyebrow">
                            {selectedMovie.release_date?.slice(0, 4) || "Movie"}
                            {selectedMovie.runtime ? ` · ${selectedMovie.runtime} min` : ""}
                        </p>
                        <h1>{selectedMovie.title}</h1>
                        {selectedMovie.tagline && (
                            <p className="movie-tagline">“{selectedMovie.tagline}”</p>
                        )}
                        <div className="details-meta">
                            <span className="detail-rating">
                                ★ {Number(selectedMovie.vote_average || 0).toFixed(1)} / 10
                            </span>
                            <span>
                                {selectedMovie.genres?.map((genre) => genre.name).join(" · ")}
                            </span>
                        </div>
                        <h2>Overview</h2>
                        <p className="overview">
                            {selectedMovie.overview || "No overview is available for this movie."}
                        </p>
                        <div className="detail-actions">
                            {user ? (
                                <>
                                    <button
                                        className={`button ${isInWatchlist ? "button-active" : "button-primary"}`}
                                        onClick={() => dispatch(toggleWatchlist(selectedMovie))}
                                    >
                                        {isInWatchlist ? "✓ In watchlist" : "+ Add to watchlist"}
                                    </button>
                                    <button
                                        className={`button ${isFavorite ? "button-active" : "button-outline"}`}
                                        onClick={() => dispatch(toggleFavorite(selectedMovie))}
                                    >
                                        {isFavorite ? "♥ Favorited" : "♡ Add favorite"}
                                    </button>
                                </>
                            ) : (
                                <Link className="button button-primary" to="/login">
                                    Sign in to save this movie
                                </Link>
                            )}
                        </div>
                        <section className="cast-section">
                            <h2>Top cast</h2>
                            {selectedMovie.cast?.length ? (
                                <div className="cast-list">
                                    {selectedMovie.cast.slice(0, 8).map((person) => (
                                        <span className="cast-chip" key={person.id}>
                                            {person.name}
                                            {person.character && (
                                                <small>as {person.character}</small>
                                            )}
                                        </span>
                                    ))}
                                </div>
                            ) : (
                                <p className="muted-copy">Cast information is unavailable.</p>
                            )}
                        </section>
                    </div>
                </div>
            </section>
        </main>
    );
}

export default MovieDetails;