import React from "react";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import MovieList from "../components/MovieList";
import MovieSearch from "../components/MovieSearch";
import {
    clearSearch,
} from "../redux/actions/movieActions";
import { searchMovies } from "../redux/actions/MoviesThunk";

function Search() {
    const [searchParams, setSearchParams] = useSearchParams();
    const query = searchParams.get("q") || "";
    const dispatch = useDispatch();
    const { searchResults, loading, errors } = useSelector((state) => state.movies);

    useEffect(() => {
        const normalizedQuery = query.trim();
        if (!normalizedQuery) {
            dispatch(clearSearch());
            return undefined;
        }

        const timeoutId = window.setTimeout(() => {
            dispatch(searchMovies(normalizedQuery));
        }, 300);

        return () => window.clearTimeout(timeoutId);
    }, [dispatch, query]);

    const updateSearch = (value) => {
        setSearchParams(value ? { q: value } : {});
    };

    return (
        <main className="page-shell search-page">
            <section className="search-page-heading">
                <span className="eyebrow">THE WHOLE WORLD OF FILM</span>
                <h1>Find your next<br /><span>favorite story.</span></h1>
                <p>Search titles, explore genres, and find the one you haven't seen yet.</p>
                <MovieSearch
                    autoFocus
                    key={query}
                    initialValue={query}
                    onSearch={updateSearch}
                    placeholder="Try a title like Dune..."
                />
            </section>
            <section className="content-section search-results-section">
                <div className="section-heading">
                    <div>
                        <span className="eyebrow">{query ? "SEARCH RESULTS" : "START EXPLORING"}</span>
                        <h2>{query ? `Results for “${query}”` : "Search the catalog"}</h2>
                    </div>
                </div>
                <MovieList
                    movies={searchResults}
                    loading={loading.search}
                    error={errors.search}
                    onRetry={() => dispatch(searchMovies(query))}
                    emptyMessage={query ? "No movies matched that search." : "Enter a movie title above to begin."}
                />
            </section>
        </main>
    );
}

export default Search;