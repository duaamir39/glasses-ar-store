"use client";

import { useState, useEffect } from "react";
import { FcGoogle } from "react-icons/fc";
import toast from "react-hot-toast";
import { signIn } from "next-auth/react";
import ForgotPasswordModal from "./ForgotPasswordModal";

interface Props {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  setUser: (user: any) => void;
}

export default function LoginSignupModal({ isOpen, setIsOpen, setUser }: Props) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [isSignup, setIsSignup] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showForgotModal, setShowForgotModal] = useState(false);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) setUser(JSON.parse(storedUser));
  }, [setUser]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const url = isSignup ? "/api/auth/signup" : "/api/auth/login";
    const body = isSignup ? { name, email, password } : { email, password };

    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      const data = await res.json();

      if (data.success) {
        localStorage.setItem("jwt_token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));
        setUser(data.user);
        toast.success(data.message || "Success!");
        setIsOpen(false);
        setEmail("");
        setPassword("");
        setName("");
      } else {
        toast.error(data.message || "Login/Signup failed");
      }
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong!");
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-xl p-6 w-full max-w-md relative">
       
        <button
          className="absolute top-3 right-3 text-gray-500 hover:text-gray-800 text-lg"
          onClick={() => setIsOpen(false)}
        >
          ✕
        </button>

        <div className="text-2xl font-bold text-gray-800 text-center mb-4">
          <span className="text-amber-500">G</span>lassify
        </div>

        <h2 className="text-xl font-semibold mb-6 text-center">
          {isSignup ? "Sign Up" : "Login"}
        </h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {isSignup && (
            <div className="relative">
              <input
                type="text"
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                placeholder=" "
                className="peer w-full rounded-2xl border border-gray-300 px-4 pt-5 pb-2 bg-white text-gray-800 text-sm focus:outline-none focus:border-accent"
              />
              <label
                htmlFor="name"
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm transition-all peer-focus:top-2 peer-focus:translate-y-0 peer-focus:text-accent peer-focus:text-xs peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:translate-y-0 peer-[:not(:placeholder-shown)]:text-xs pointer-events-none"
              >
                Name
              </label>
            </div>
          )}

          <div className="relative">
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder=" "
              className="peer w-full rounded-2xl border border-gray-300 px-4 pt-5 pb-2 bg-white text-gray-800 text-sm focus:outline-none focus:border-accent"
            />
            <label
              htmlFor="email"
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm transition-all peer-focus:top-2 peer-focus:translate-y-0 peer-focus:text-accent peer-focus:text-xs peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:translate-y-0 peer-[:not(:placeholder-shown)]:text-xs pointer-events-none"
            >
              Email
            </label>
          </div>

          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder=" "
              className="peer w-full rounded-2xl border border-gray-300 px-4 pt-5 pb-2 bg-white text-gray-800 text-sm focus:outline-none focus:border-accent"
            />
            <label
              htmlFor="password"
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm transition-all peer-focus:top-2 peer-focus:translate-y-0 peer-focus:text-accent peer-focus:text-xs peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:translate-y-0 peer-[:not(:placeholder-shown)]:text-xs pointer-events-none"
            >
              Password
            </label>
            <button
              type="button"
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-accent text-xs font-semibold"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>

          <button
            type="submit"
            className="w-full bg-accent text-primary py-2 rounded-2xl font-semibold hover:bg-hover transition-colors duration-300"
          >
            {isSignup ? "Sign Up" : "Login"}
          </button>
        </form>

        <div className="flex flex-col items-center mt-6 gap-4">
          <button
            type="button"
            onClick={() => signIn("google")}
            className="flex items-center gap-2 border border-gray-300 rounded-2xl px-4 py-2 w-full justify-center hover:bg-background transition"
          >
            <FcGoogle size={20} /> Continue with Google
          </button>

          <p className="text-sm text-gray-600 mt-1">
            {isSignup ? "Already have an account?" : "Don't have an account?"}{" "}
            <span
              className="text-accent cursor-pointer"
              onClick={() => setIsSignup(!isSignup)}
            >
              {isSignup ? "Login" : "Sign Up"}
            </span>
          </p>

          <span
            onClick={() => setShowForgotModal(true)}
            className="text-sm text-amber-600 cursor-pointer mt-1 hover:underline"
          >
            Forgot Password?
          </span>
        </div>
      </div>

      {showForgotModal && (
        <ForgotPasswordModal onClose={() => setShowForgotModal(false)} />
      )}
    </div>
  );
}
