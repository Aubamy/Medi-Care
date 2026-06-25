import { useState } from "react";
import Navbar from "../components/Navbar";


export default function Register() {
    const [form, setForm] = useState({
        fullName: "",
        email: "",
        phone: "",
        password: "",
        confirmPassword: "",
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log(form);
    };

    return (
        <>
            <Navbar />

            <div className="register-page">
                <form className="register-card" onSubmit={handleSubmit}>
                    <h2>Create Account</h2>
                    <p>Register to access Medi-Care Pharmacy services</p>

                    <input name="fullName" placeholder="Full Name" onChange={handleChange} />
                    <input name="email" placeholder="Email" onChange={handleChange} />
                    <input name="phone" placeholder="Phone Number" onChange={handleChange} />
                    <input
                        name="password"
                        type="password"
                        placeholder="Password"
                        onChange={handleChange}
                    />
                    <input
                        name="confirmPassword"
                        type="password"
                        placeholder="Confirm Password"
                        onChange={handleChange}
                    />

                    <button type="submit">Register</button>
                </form>
            </div>
        </>
    );
}