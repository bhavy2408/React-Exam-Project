import React from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import MovieList from "../components/MovieList";
import {
    toggleFavorite,
    toggleWatchlist,
} from "../redux/actions/authActions";

function Profile() {
    const dispatch = useDispatch();
    const { user, favorites, watchlist } = useSelector((state) => state.auth);

    return (
        <main className="page-shell profile-page">
            <section className="profile-header">
                <div>
                    <span className="eyebrow">YOUR PERSONAL COLLECTION</span>
                    <h1>Welcome back<span className="accent-dot">.</span></h1>
                    <p>{user?.email}</p>
                </div>
                <Link className="button button-outline" to="/search">Find a movie <span>→</span></Link>
            </section>

            <div className="collection-stats">
                <div className="stat-card">
                    <span className="stat-value">{watchlist.length}</span>
                    <span className="stat-label">On your watchlist</span>
                </div>
                <div className="stat-card">
                    <span className="stat-value">{favorites.length}</span>
                    <span className="stat-label">Favorite films</span>
                </div>
            </div>

            <section className="content-section collection-section">
                <div className="section-heading">
                    <div>
                        <span className="eyebrow">UP NEXT</span>
                        <h2>Your watchlist</h2>
                    </div>
                </div>
                <MovieList
                    movies={watchlist}
                    actionLabel="Remove"
                    onAction={(movie) => dispatch(toggleWatchlist(movie))}
                    emptyMessage="Your watchlist is empty. Find something to watch."
                />
            </section>

            <section className="content-section collection-section">
                <div className="section-heading">
                    <div>
                        <span className="eyebrow">THE KEEPERS</span>
                        <h2>Your favorites</h2>
                    </div>
                </div>
                <MovieList
                    movies={favorites}
                    actionLabel="Remove"
                    onAction={(movie) => dispatch(toggleFavorite(movie))}
                    emptyMessage="No favorites yet. Save the movies you love."
                />
            </section>
        </main>
    );
}

export default Profile;