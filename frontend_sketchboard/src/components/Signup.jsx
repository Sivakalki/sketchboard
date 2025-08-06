import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Signup() {
    const [form, setForm] = useState({
        username: "",
        email: "",
        password: "",
        role: "user",
    });

    const [message, setMessage] = useState("");
    const navigate = useNavigate();

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const res = await axios.post("http://localhost:8080/register", form);
            setMessage("User registered successfully!");
            navigate('/login')
        } catch (err) {
            console.error(err);
            setMessage("Registration failed.");
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <form onSubmit={handleSubmit} className="bg-white p-8 rounded shadow-md w-full max-w-md">
                <h2 className="text-2xl font-semibold mb-6 text-center">Sign Up</h2>

                {["username", "email", "password", "role"].map((field) => (
                    <div key={field} className="mb-4">
                        <label className="block text-gray-600 capitalize mb-1" htmlFor={field}>
                            {field}
                        </label>
                        <input
                            type={field === "password" ? "password" : "text"}
                            name={field}
                            id={field}
                            value={form[field]}
                            onChange={handleChange}
                            className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
                            required
                        />
                    </div>
                ))}

                <button
                    type="submit"
                    className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition"
                >
                    Register
                </button>

                <p>Already have an account? <a href="/login">Login</a></p>

                {message && (
                    <p className="mt-4 text-center text-sm text-green-600">{message}</p>
                )}
            </form>
        </div>
    );
}
