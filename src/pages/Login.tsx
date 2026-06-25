import { useState } from "react";
import Navbar from "../components/Navbar";


export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        console.log({ email, password });
    };

    return (
        <>
            <Navbar />

            <div className="login-page">
                <form className="login-card" onSubmit={handleLogin}>
                    <h2>Welcome Back</h2>
                    <p>Login to access your Medi-Care account</p>

                    <input
                        type="email"
                        placeholder="Email"
                        onChange={(e) => setEmail(e.target.value)}
                    />

                    <input
                        type="password"
                        placeholder="Password"
                        onChange={(e) => setPassword(e.target.value)}
                    />

                    <button type="submit">Login</button>
                </form>
            </div>
        </>
    );
}