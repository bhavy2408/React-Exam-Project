import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import MovieList from "../components/MovieList";
import MovieSearch from "../components/MovieSearch";
import { fetchPopularMovies } from "../redux/actions/MoviesThunk";
import { useEffect } from "react";

function Home() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { popular, loading, errors } = useSelector((state) => state.movies);

    useEffect(() => {
        dispatch(fetchPopularMovies());
    }, [dispatch]);

    const openSearch = (query) => {
        navigate(`/search?q=${encodeURIComponent(query)}`);
    };

    return (
        <main>
            <section className="hero-section">
                <div className="hero-orb hero-orb-one" />
                <div className="hero-orb hero-orb-two" />
                <div className="hero-copy">
                    <span className="eyebrow"><span className="eyebrow-dot" /> YOUR NEXT FAVORITE FILM IS HERE</span>
                    <h1>Stories worth<br /><span>staying in for.</span></h1>
                    <p>Discover films, find your next watch, and keep every favorite in one place.</p>
                    <MovieSearch onSearch={openSearch} />
                    <div className="hero-note">
                        <span className="note-line" />
                        Powered by The Movie Database
                    </div>
                </div>
                <div className="hero-art" aria-hidden="true">
                    <div className="film-frame frame-back"><span>01</span></div>
                    <div className="film-frame frame-mid"><span>02</span></div>
                    <div className="film-frame frame-front">
                        <div className="frame-glow" />
                        <span className="frame-title">THE<br />NIGHT<br />IS YOURS</span>
                        <span className="frame-caption">A STORY IN EVERY FRAME</span>
                    </div>
                    <span className="hero-star star-one">✳</span>
                    <span className="hero-star star-two">✳</span>
                </div>
            </section>

            <section className="content-section" id="popular">
                <div className="section-heading">
                    <div>
                        <span className="eyebrow">HANDPICKED FOR YOU</span>
                        <h2>Popular this week</h2>
                    </div>
                    <Link className="text-link" to="/search">Explore all <span>→</span></Link>
                </div>
                <MovieList
                    movies={popular}
                    loading={loading.popular}
                    error={errors.popular}
                    onRetry={() => dispatch(fetchPopularMovies())}
                    emptyMessage="Popular movies will appear here."
                />
            </section>
        </main>
    );
}

export default Home;