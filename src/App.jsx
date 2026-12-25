import React from 'react'
import './App.css'
import { BrowserRouter, Link, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import MovieDetails from './components/MovieDetails'
import PrivateRoute from './components/PrivateRoute'
import Home from './pages/Home'
import Login from './pages/Login'
import Profile from './pages/Profile'
import Search from './pages/Search'

function NotFound() {
  return (
    <main className="page-shell not-found">
      <span className="eyebrow">404 · SCENE NOT FOUND</span>
      <h1>This page isn&apos;t<br /><span>in the script.</span></h1>
      <Link className="button button-primary" to="/">Back to discover</Link>
    </main>
  )
}

function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/search" element={<Search />} />
          <Route path="/movies/:movieId" element={<MovieDetails />} />
          <Route path="/login" element={<Login />} />
          <Route element={<PrivateRoute />}>
            <Route path="/profile" element={<Profile />} />
          </Route>  
        </Routes>
        <footer className="site-footer">
          <span>Movie<span className="brand-light">Library</span></span>
          <span>Made for people who love a good story.</span>
        </footer>
      </div>
    </BrowserRouter>
  )
}

export default App
