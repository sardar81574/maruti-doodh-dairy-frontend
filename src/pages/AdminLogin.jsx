
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { LockKeyhole, Mail, Eye, EyeOff } from "lucide-react";
import toast from "react-hot-toast";
import API from "../services/api";

function AdminLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const response = await API.post("/auth/login", {
        email,
        password
      });

      localStorage.setItem("adminToken", response.data.token);

      toast.success("Admin login successful!");
      navigate("/admin/dashboard");

    } catch (error) {
      toast.error(
        error.response?.data?.message || "Login failed. Try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8f6ed] flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl p-8">
        <div className="w-16 h-16 bg-green-950 text-white rounded-2xl flex items-center justify-center mx-auto">
          <LockKeyhole size={30} />
        </div>

        <h1 className="text-3xl font-bold text-green-950 text-center mt-6">
          Admin Login
        </h1>

        <p className="text-gray-500 text-center mt-2">
          Private access for Maruti Doodh Dairy
        </p>

        <form onSubmit={handleLogin} className="mt-8 space-y-5">
          <div>
            <label className="block text-sm font-semibold mb-2">
              Admin Email
            </label>
            <div className="flex items-center border rounded-xl px-4">
              <Mail className="text-gray-400" size={19} />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter admin email"
                className="w-full p-4 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">
              Password
            </label>
            <div className="flex items-center border rounded-xl px-4">
              <LockKeyhole className="text-gray-400" size={19} />
              <input
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full p-4 outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="text-gray-500"
              >
                {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-green-950 text-white py-4 rounded-xl font-bold hover:bg-yellow-700 transition disabled:opacity-60"
          >
            {loading ? "Please wait..." : "Secure Login"}
          </button>
        </form>

        <p className="text-xs text-gray-400 text-center mt-6">
          Authorized administrator access only.
        </p>
      </div>
    </div>
  );
}

export default AdminLogin;
