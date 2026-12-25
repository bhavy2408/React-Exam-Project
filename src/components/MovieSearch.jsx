import React, { useState } from "react";

function MovieSearch({
    initialValue = "",
    onSearch,
    placeholder = "Search movies, actors, genres...",
    autoFocus = false,
}) {
    const [query, setQuery] = useState(initialValue);

    const handleSubmit = (event) => {
        event.preventDefault();
        const normalizedQuery = query.trim();
        if (normalizedQuery) onSearch(normalizedQuery);
    };

    return (
        <form className="movie-search" onSubmit={handleSubmit} role="search">
            <span className="search-icon" aria-hidden="true">⌕</span>
            <input
                autoFocus={autoFocus}
                aria-label="Search movies"
                onChange={(event) => setQuery(event.target.value)}
                placeholder={placeholder}
                type="search"
                value={query}
            />
            <button className="button button-primary search-submit" type="submit">
                Search
            </button>
        </form>
    );
}

export default MovieSearch;