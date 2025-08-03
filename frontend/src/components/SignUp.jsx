import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { motion } from "framer-motion";
import logoimage from "../assets/Finovobg.jpg";

const SignUp = () => {
  const [name, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://192.168.29.169:8080/api/auth/signup", {
        name,
        email,
        password,
      });
      const user = res.data;
      navigate("/dashboard");
    } catch (err) {
      setError("Invalid email or password");
    }
  };

  const fadeIn = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <div className="h-screen w-screen relative overflow-hidden flex items-center justify-center">
      {/* Blurred Background */}
      <div
        className="absolute inset-0 bg-cover bg-center blur-sm scale-110"
        style={{ backgroundImage: `url(${logoimage})` }}
      ></div>

      {/* Optional Overlay Tint */}
      <div className="absolute inset-0 bg-green-500/20 backdrop-blur-sm"></div>

      {/* Foreground SignUp Card */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeIn}
        className="relative z-10 w-full max-w-[25rem] sm:max-w-[26rem] md:max-w-[28rem] lg:max-w-[30rem] xl:max-w-[32rem] bg-white px-6 py-10 rounded-2xl shadow-xl flex flex-col items-center space-y-6"
      >
        <motion.h1
          className="text-3xl sm:text-4xl font-bold"
          whileHover={{ scale: 1.05 }}
        >
          SignUp
        </motion.h1>

        <motion.div variants={fadeIn} className="w-full space-y-4">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="name" className="block mb-1 font-medium">
                Username
              </label>
              <input
                value={name}
                onChange={(e) => setUserName(e.target.value)}
                className="w-full border border-blue-400 rounded-md px-4 py-2 outline-none shadow-sm focus:ring focus:ring-blue-200"
                type="name"
                id="name"
                name="name"
                required
              />
            </div>

            <div>
              <label htmlFor="email" className="block mb-1 font-medium">
                Email
              </label>
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-blue-400 rounded-md px-4 py-2 outline-none shadow-sm focus:ring focus:ring-blue-200"
                type="email"
                id="email"
                name="email"
                required
              />
            </div>

            <div>
              <label htmlFor="password" className="block mb-1 font-medium">
                Password
              </label>
              <input
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border border-blue-400 rounded-md px-4 py-2 outline-none shadow-sm focus:ring focus:ring-blue-200"
                type="password"
                id="password"
                name="password"
                required
              />
            </div>

            {error && <p className="text-red-500 text-sm">{error}</p>}

            <motion.button
              whileHover={{ scale: 1.05 }}
              type="submit"
              className="w-full py-2 bg-green-500 text-white rounded-md hover:bg-green-600 transition"
            >
              SignUp
            </motion.button>
          </form>

          <div className="flex items-center gap-2">
            <input
              id="rememberMe"
              type="checkbox"
              className="accent-green-500"
            />
            <label htmlFor="rememberMe" className="text-sm">
              Remember Me
            </label>
          </div>

          <div className="flex flex-row justify-between items-start space-y-2 mt-2">
            <Link
              to="/forgot-password"
              className="text-green-600 hover:underline text-sm"
            >
              Forgot Password?
            </Link>
            <Link to="/login" className="text-blue-600 hover:underline text-sm">
              Login
            </Link>
          </div>
          <span className="text-blue-500 text-sm">
            Build fast dashboards, faster.
          </span>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default SignUp;
