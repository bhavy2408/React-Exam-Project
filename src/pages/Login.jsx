import React from "react";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { signIn } from "../redux/actions/authActions";

function Login() {
    const [email, setEmail] = useState("");
    const dispatch = useDispatch();
    const user = useSelector((state) => state.auth.user);
    const location = useLocation();
    const navigate = useNavigate();

    if (user) return <Navigate to="/profile" replace />;

    const handleSubmit = (event) => {
        event.preventDefault();
        dispatch(signIn(email.trim()));
        navigate(location.state?.from?.pathname || "/profile", { replace: true });
    };

    return (
        <main className="login-page">
            <section className="login-card">
                <div className="login-icon">M</div>
                <span className="eyebrow">WELCOME TO YOUR MOVIE SPACE</span>
                <h1>Make it a<br /><span>movie night.</span></h1>
                <p>Sign in to keep your watchlist and favorites close.</p>
                <form className="login-form" onSubmit={handleSubmit}>
                    <label htmlFor="email">Email address</label>
                    <input
                        autoComplete="email"
                        id="email"
                        onChange={(event) => setEmail(event.target.value)}
                        placeholder="you@example.com"
                        required
                        type="email"
                        value={email}
                    />
                    <button className="button button-primary button-wide" type="submit">
                        Continue to Movie Library <span>→</span>
                    </button>
                </form>
                <p className="demo-note">
                    This is a local demo profile. No password or account is sent to a server.
                </p>
            </section>
        </main>
    );
}

export default Login;