# Movie Library

A responsive React app for discovering movies with data from [The Movie Database (TMDB)](https://www.themoviedb.org/). Browse popular titles, search the catalog, open movie details, and save favorites or a watchlist in your browser.

## Features

- Browse popular movies
- Search by movie title
- View movie details and cast
- Save and remove favorites and watchlist titles
- Local demo sign-in and a protected profile page
- Responsive layout for desktop and mobile

## Tech stack

- React 19 and Vite
- React Router
- Redux and Redux Thunk
- Axios
- Bootstrap 5
- TMDB API

## Requirements

- Node.js and npm
- A TMDB API v3 key or API Read Access Token

## Getting started

From this directory (`movies`), install dependencies:

```sh
npm install
```

Create a `.env.local` file in the project root and add **one** of the following credentials:

```env
VITE_TMDB_API_KEY=your_tmdb_v3_api_key
```

Or use a TMDB API Read Access Token:

```env
VITE_TMDB_TOKEN=your_tmdb_read_access_token
```

Start the development server:

```sh
npm run dev
```

Open the local URL printed by Vite. Restart the server after changing `.env.local`.

## Available scripts

```sh
npm run dev      # start the development server
npm run build    # create a production build in dist/
npm run preview  # preview the production build locally
npm run lint     # check source files with oxlint
```

## App routes

| Route | Description |
| --- | --- |
| `/` | Popular movies and discovery search |
| `/search` | Movie search results |
| `/movies/:movieId` | Movie details and cast |
| `/login` | Local demo sign-in |
| `/profile` | User profile, favorites, and watchlist |

## Data and authentication

Sign-in creates a local demo profile; it does not verify an account or send credentials to a server. The profile, favorites, and watchlist are stored in browser local storage, so they are specific to that browser.

Vite makes `VITE_` environment variables available in client-side code. Treat these credentials as visible to users. For a production deployment, route TMDB requests through a server-side proxy if you need to keep a credential private.

Movie data and artwork are provided by TMDB. This project is not endorsed or certified by TMDB.
