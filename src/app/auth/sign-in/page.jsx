"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Signin() {
  const router = useRouter();
  // const [email, setEmail] = useState("");
  // const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const validEmail = "admin@gmail.com";
  const validPassword = "112233";
  const [email, setEmail] = useState("admin@gmail.com");
  const [password, setPassword] = useState("112233");

  const handleLogin = (e) => {
    e.preventDefault();

    if (email === validEmail && password === validPassword) {
      setError("");
      localStorage.setItem("isAuthenticated", "true");
      router.push("/dashboard");
    } else {
      setError("Invalid email or password");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen text-black bg-gray-50">
      <div className="flex bg-white shadow-xl rounded-lg overflow-hidden max-w-[800px] w-full">
        <div className="hidden md:block md:w-1/2">
          <img
            src="/assets/login-img.jpeg"
            alt="Login img"
            className="object-cover h-full w-full"
          />
        </div>

        <div className="w-full md:w-1/2 p-10 my-auto">
          <h2 className="text-2xl text-gray-600 mb-6">Admin Login</h2>
          <form className="space-y-5" onSubmit={handleLogin}>
            <div>
              <label className="block text-xs">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border text-xs rounded-sm px-3 py-2 focus:outline-none focus:ring-2 border-gray-200"
                required
              />
            </div>

            <div>
              <label className="block font-medium mb-1 text-xs">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border text-xs rounded-sm px-3 py-2 focus:outline-none focus:ring-2 border-gray-200"
                required
              />
            </div>

            {error && <p className="text-red-500 text-xs">{error}</p>}

            <button
              type="submit"
              className="w-full bg-[#27be8c] text-white py-2 rounded-lg hover:bg-[#1fb784] transition"
            >
              Login
            </button>
          </form>

          <div className="space-y-2 py-4 text-xs">
            <a href="#" className="text-green-600 hover:underline block">
              Forgot your password
            </a>
            <a href="#" className="text-green-600 hover:underline block mt-1">
              Create account
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
