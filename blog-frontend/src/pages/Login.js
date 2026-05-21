import { useState } from "react";
import API from "../services/api";
import { useNavigate, Link } from "react-router-dom";

function Login() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({ email: "", password: "" });
    const [error, setError] = useState("");

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        try {
            const res = await API.post("/auth/login", formData);
            localStorage.setItem("token", res.data.token);
            localStorage.setItem("user", JSON.stringify(res.data.user));
            navigate("/");
        } catch (err) {
            setError(err.response?.data?.message || "Invalid credentials. Please try again.");
            console.log(err.response?.data || err.message);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-indigo-50/30 to-slate-100 p-4">
            <div className="bg-white border border-slate-200/80 p-8 rounded-2xl shadow-xl w-full max-w-md transition-all">
                
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-black tracking-tight text-slate-900">
                        Welcome Back
                    </h1>
                    <p className="text-sm text-slate-500 mt-2">
                        Log in to interact with stories and authors
                    </p>
                </div>

                {error && (
                    <div className="bg-red-50 text-red-600 text-xs font-semibold p-3.5 rounded-xl border border-red-100 mb-5">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">Email Address</label>
                        <input
                            type="email"
                            name="email"
                            placeholder="name@domain.com"
                            onChange={handleChange}
                            required
                            className="w-full p-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-sm"
                        />
                    </div>

                    <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">Password</label>
                        <input
                            type="password"
                            name="password"
                            placeholder="••••••••"
                            onChange={handleChange}
                            required
                            className="w-full p-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-sm"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-indigo-600 text-white py-3 rounded-xl font-semibold hover:bg-indigo-700 transition shadow-sm hover:shadow active:scale-[0.99] mt-2 text-sm"
                    >
                        Sign In
                    </button>
                </form>

                <p className="text-slate-500 text-sm text-center mt-6 border-t border-slate-100 pt-4">
                    New to our platform?
                    <Link to="/register" className="text-indigo-600 font-semibold ml-1 hover:underline">
                        Create account
                    </Link>
                </p>
            </div>
        </div>
    );
}

export default Login;