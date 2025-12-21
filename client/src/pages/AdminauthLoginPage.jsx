import { useState, useContext } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FiEye, FiEyeOff } from "react-icons/fi";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { AuthContext } from "../context/AuthContext";

function AdminLogin() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const {loginAdmin} = useContext(AuthContext);
  const isEmailValid = email.includes("@");

  const handleSubmit = async (e) => {
  e.preventDefault();
  const toastId = toast.loading("Logging in...");

  try {
    const response = await axios.post(
      "http://localhost:3000/api/admin/auth/login",
      { email, password },
      {
        withCredentials: true,
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    if (response.status === 200) {
      toast.update(toastId, {
        render: "Login successful",
        type: "success",
        isLoading: false,
        autoClose: 3000,
      });

      loginAdmin(response.data.admin);

      setTimeout(() => {
        navigate("/admin");
      }, 3000);

      setStep(1);
      setEmail("");
      setPassword("");
    }
  } catch (error) {
    console.error("Login failed:", error);

    const message =
      error.response?.data?.message ||
      error.message ||
      "Something went wrong";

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
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative w-full max-w-md p-8 rounded-2xl shadow-xl bg-slate-800 border border-slate-700 text-white"
      >
        <img src="/IMG-20251108-WA0022-removebg-preview.png" alt="logo" />
        <motion.h1
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-2xl font-bold mb-6 text-center"
        >
          Admin Login
        </motion.h1>

        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          {step === 1 && (
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4 }}
              className="space-y-2"
            >
              <label>Email Address</label>
              <input
                type="email"
                placeholder="Enter email"
                className={`w-full p-3 rounded-lg bg-slate-700 border ${
                  email && !isEmailValid
                    ? "border-red-500"
                    : "border-slate-600"
                } text-white outline-none`}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              {email && !isEmailValid && (
                <p className="text-red-400 text-sm">Invalid email format</p>
              )}
              <button
                type="button"
                disabled={!isEmailValid}
                onClick={() => setStep(2)}
                className="w-full py-3 mt-2 rounded-lg bg-blue-600 hover:bg-blue-700 font-semibold disabled:opacity-50"
              >
                Continue
              </button>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4 }}
              className="space-y-2"
            >
              <label>Password</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter password"
                  className="w-full p-3 rounded-lg bg-slate-700 border border-slate-600 text-white outline-none"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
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
                className="w-full py-3 mt-2 rounded-lg bg-blue-600 hover:bg-blue-700 font-semibold"
              >
                Login
              </button>
              <button
                type="button"
                onClick={() => setStep(1)}
                className="text-sm text-slate-400 underline mt-2"
              >
                Back to email
              </button>
            </motion.div>
          )}
        </form>

        <p className="mt-6 text-center text-sm text-slate-400">
          Don't have an account?{" "}
          <Link to="/admin/auth/signup" className="text-teal-400 underline">
            Sign Up
          </Link>
        </p>
      </motion.div>
    </div>
  );
}

export default AdminLogin;
