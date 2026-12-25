import React from "react";
import { NavLink } from "react-router-dom";

function Navbar() {
    return (
        <header className="site-header">
            <nav className="navbar site-nav" aria-label="Main navigation">
                <NavLink className="brand" to="/">
                    <span className="brand-mark">M</span>
                    <span>Movie<span className="brand-light">Library</span></span>
                </NavLink>

                <div className="nav-links">
                    <NavLink to="/" end>Home</NavLink>
                    <NavLink to="/search">Search</NavLink>
                    <NavLink to="/profile">Profile</NavLink>
                    <NavLink className="nav-login" to="/login">
                        Login <span aria-hidden="true">↗</span>
                    </NavLink>
                </div>
            </nav>
        </header>
    );
}

export default Navbar;
