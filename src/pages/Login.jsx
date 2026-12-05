
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { GoogleLogin } from "@react-oauth/google";

import API from "../services/api";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [error, setError] = useState("");

  const saveCustomerSession = (data) => {
    localStorage.setItem("customerToken", data.token);
    localStorage.setItem(
      "customerData",
      JSON.stringify(data.customer)
    );

    window.dispatchEvent(
      new Event("customer-auth-changed")
    );

    navigate("/");
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // EMAIL AND PASSWORD LOGIN
  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const response = await API.post(
        "/customer-auth/login",
        formData
      );

      saveCustomerSession(response.data);

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Login failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // GOOGLE LOGIN
  const handleGoogleSuccess = async (credentialResponse) => {
    setError("");
    setGoogleLoading(true);

    try {
      const response = await API.post(
        "/customer-auth/google",
        {
          credential: credentialResponse.credential
        }
      );

      saveCustomerSession(response.data);

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Google login failed. Please try again."
      );
    } finally {
      setGoogleLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">

        <h1 className="text-3xl font-bold text-center text-green-700">
          Welcome Back
        </h1>

        <p className="text-gray-500 text-center mt-2 mb-7">
          Login to Maruti Doodh Dairy
        </p>

        {error && (
          <div className="bg-red-100 text-red-700 p-3 rounded-lg mb-4 text-sm">
            {error}
          </div>
        )}

        {/* EMAIL LOGIN */}
        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-green-500"
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
            className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-green-500"
          />

          <button
            type="submit"
            disabled={loading || googleLoading}
            className="w-full bg-green-700 hover:bg-green-800 text-white font-semibold py-3 rounded-lg transition disabled:opacity-60"
          >
            {loading ? "Logging In..." : "Login"}
          </button>

        </form>

        {/* DIVIDER */}
        <div className="flex items-center gap-3 my-6">
          <div className="flex-1 h-px bg-gray-200" />
          <span className="text-sm text-gray-400">OR</span>
          <div className="flex-1 h-px bg-gray-200" />
        </div>

        {/* GOOGLE LOGIN */}
        <div className="flex flex-col items-center gap-3">

          {googleLoading ? (
            <p className="text-sm text-gray-500">
              Signing in with Google...
            </p>
          ) : (
            <GoogleLogin
              onSuccess={handleGoogleSuccess}
              onError={() => {
                setError("Google login was unsuccessful.");
              }}
              text="continue_with"
              shape="rectangular"
              theme="outline"
              width="320"
            />
          )}

        </div>

        <p className="text-center text-gray-600 mt-6 text-sm">
          Don't have an account?{" "}
          {/* <Link
            to="/customer/register"
            className="text-green-700 font-semibold hover:underline"
          >
            Register
          </Link> */}

          <Link
  to="/register"
  className="text-green-700 font-semibold hover:underline"
>
  Register
</Link>
        </p>

        <p className="text-center mt-4">
          <Link
            to="/"
            className="text-gray-500 text-sm hover:text-green-700"
          >
            Back to Home
          </Link>
        </p>

      </div>
    </div>
  );
}

export default Login;
