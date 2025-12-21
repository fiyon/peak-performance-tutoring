import { useState, useContext } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FiEye, FiEyeOff } from "react-icons/fi";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

function AdminSignup() {
  const navigate = useNavigate();
  const {state} = useLocation();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const {loginAdmin} = useContext(AuthContext);

  const handleSubmit = async (e) => {
  e.preventDefault();

  const toastId = toast.loading("Registering admin...");

  try {
   const response = await axios.post(
  "http://localhost:3000/api/admin/auth/register", // backend URL
  formData,
  { withCredentials: true } // 👈 must include
);

  console.log(response)
    // Success response
    const admin = response.data.admin;
    loginAdmin(admin);
    toast.update(toastId, {
      render: response.data.message || "Admin registered successfully",
      type: "success",
      isLoading: false,
      autoClose: 3000,
    });
    setTimeout(()=>{
      navigate("/admin", {state: {admin}});
    }, 1000);
    
    setFormData({ name: "", email: "", password: "" });
  } catch (error) {
    console.error(error);

    // Axios error: server responded with 4xx/5xx
    const message =
      error.response?.data?.message || error.message || "Something went wrong";

    toast.update(toastId, {
      render: message,
      type: "error",
      isLoading: false,
      autoClose: 5000,
    });
  }
};


  return (
    <div className="min-h-screen flex items-center justify-center relative bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 overflow-hidden">
      {/* Animated Background */}
      <motion.div
        animate={{ x: ["0%", "-20%", "0%"] }}
        transition={{ duration: 20, repeat: Infinity }}
        className="absolute top-0 left-0 w-full h-full bg-gradient-to-tr from-teal-900 to-slate-900 opacity-20"
      ></motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="relative w-full max-w-md p-8 rounded-2xl shadow-xl bg-slate-800 border border-slate-700 text-white"
      >
        <img src="/IMG-20251108-WA0022-removebg-preview.png" alt="Logo" />

        <h1 className="text-2xl font-bold mb-6 text-center">Create Admin Account</h1>

        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <input
            placeholder="Full Name"
            className="p-3 rounded-lg bg-slate-700 border border-slate-600 text-white outline-none"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
          <input
            placeholder="Email Address"
            type="email"
            className="p-3 rounded-lg bg-slate-700 border border-slate-600 text-white outline-none"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          />
          <div className="relative">
            <input
              placeholder="Password"
              type={showPassword ? "text" : "password"}
              className="w-full p-3 rounded-lg bg-slate-700 border border-slate-600 text-white outline-none"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
            >
              {showPassword ? <FiEyeOff /> : <FiEye />}
            </button>
          </div>

          <button
            type="submit"
            className="w-full py-3 mt-2 rounded-lg bg-green-600 hover:bg-green-700 font-semibold"
          >
            Create Account
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-400">
          Already have an account?{" "}
          <Link to="/admin/auth/login" className="text-teal-400 underline">
            Login
          </Link>
        </p>
      </motion.div>
    </div>
  );
}

export default AdminSignup;
