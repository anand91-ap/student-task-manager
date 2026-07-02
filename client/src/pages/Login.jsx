import { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";
import { AuthContext } from "../context/AuthContext.jsx";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(email, password);
      toast.success("Welcome back!");
      navigate("/");
    } catch (err) {
      toast.error(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-paper px-4">
      <div className="bg-surface shadow-md rounded-xl p-8 w-full max-w-sm">
        <h1 className="text-2xl font-display font-bold text-ink mb-1">StudyTrack</h1>
        <p className="text-sm text-gray-500 mb-6">Sign in to manage your tasks</p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="border rounded px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-teal"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="border rounded px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-teal"
          />
          <button
            type="submit"
            className="bg-teal hover:bg-teal-dark transition text-white font-semibold py-2.5 rounded"
          >
            Sign In
          </button>
        </form>

        <p className="text-sm text-gray-500 mt-6">
          New here?{" "}
          <Link to="/signup" className="text-teal font-medium hover:underline">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
