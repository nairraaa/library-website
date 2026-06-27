"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function Login() {
const router = useRouter();
const [showPassword, setShowPassword] = useState(false);
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const [isLoading, setIsLoading] = useState(false);
const [error, setError] = useState("");

async function handleLogin() {
// Validasi input
if (!email || !password) {
setError("Email dan password wajib diisi!");
return;
}

setIsLoading(true);
setError("");

try {
// Login dengan NextAuth
const response = await signIn("credentials", { //NextAuth dipanggil untuk login
email,
password,
redirect: false,
});

if (response?.error) {
setError("Email atau password salah!");
setIsLoading(false);
return;
}

// Ambil session untuk CEK ROLE dari database
const sessionRes = await fetch("/api/auth/session");
const session = await sessionRes.json();

console.log("Session setelah login:", session);

// REDIRECT BERDASARKAN ROLE DARI DATABASE
if (session?.user?.role === "admin") {
window.location.href = "/admin";
} else if (session?.user?.role === "siswa") {
window.location.href = "/";
} else {
setError("Role tidak valid!");
setIsLoading(false);
}
} catch (err) {
console.error("Error login:", err);
setError("Terjadi kesalahan. Silakan coba lagi.");
setIsLoading(false);
}
}

// Handle Enter key
const handleKeyPress = (e) => {
if (e.key === "Enter") {
handleLogin();
}
};

return (
<div className="min-h-screen flex items-center justify-center bg-white">
<div className="w-full max-w-md">
    {/* Logo */}
    <div className="flex items-center justify-center mb-12">
    <div className="flex items-center gap-3">
        <div className="w-12 h-12 overflow-hidden rounded-lg">
        <img
            src="/images/logo-perpus.png"
            alt="Nai's Library Logo"
            className="w-full h-full object-contain"
            onError={(e) => {
            console.error("Logo failed to load:", e.target.src);
            e.target.style.display = "none";
            e.target.parentElement.innerHTML =
                '<div class="w-full h-full bg-blue-500 flex items-center justify-center text-white font-bold">NL</div>';
            }}
        />
        </div>
        <h1 className="text-2xl font-semibold text-gray-800">
        Nai's Library
        </h1>
    </div>
    </div>

    {/* Login Form */}
    <div className="bg-gray-100 rounded-3xl px-8 py-10 shadow-sm">
    <h2 className="text-2xl font-bold text-gray-800 mb-2">Welcome back!</h2>
    <p className="text-gray-500 text-sm mb-8">
        You can log into your account first to read many interesting books!
    </p>

    {/* Error Message */}
    {error && (
        <div className="mb-5 p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg text-sm">
        {error}
        </div>
    )}

    <div className="flex flex-col gap-5">
        {/* Email Input */}
        <div>
        <label className="block text-gray-700 text-sm font-medium mb-2">
            Email
        </label>
        <div className="relative">
            <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
            <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
            >
                <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
            </svg>
            </span>
            <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="youremail@gmail.com"
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
            disabled={isLoading}
            />
        </div>
        </div>

        {/* Password Input */}
        <div>
        <label className="block text-gray-700 text-sm font-medium mb-2">
            Password
        </label>
        <div className="relative">
            <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
            <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
            >
                <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                />
            </svg>
            </span>
            <input
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Input your password"
            className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
            disabled={isLoading}
            />
            <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
            disabled={isLoading}
            >
            {showPassword ? (
                <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"
                />
                </svg>
            ) : (
                <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                />
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                />
                </svg>
            )}
            </button>
        </div>
        </div>

        {/* Info Box */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
        <div className="flex items-start gap-2">
            <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5 text-blue-500 mt-0.5 **shrink-0**"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            >
            <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
            </svg>
            <div>
            <p className="text-sm font-medium text-blue-900">
                Role otomatis dari database
            </p>
            <p className="text-xs text-blue-700 mt-1">
                Admin akan masuk ke dashboard, siswa ke halaman utama
            </p>
            </div>
        </div>
        </div>

        {/* Login Button */}
        <button
        onClick={handleLogin}
        disabled={isLoading}
        className="w-full bg-blue-500 text-white py-3 rounded-lg font-medium hover:bg-blue-600 transition-colors mt-2 disabled:bg-blue-300 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
        {isLoading ? (
            <>
            <svg
                className="animate-spin h-5 w-5 text-white"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
            >
                <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
                ></circle>
                <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                ></path>
            </svg>
            <span>Loading...</span>
            </>
        ) : (
            "Login"
        )}
        </button>

        {/* Register Link */}
        <p className="text-center text-sm text-gray-600">
        Don't have an account?{" "}
        <span
            onClick={() => !isLoading && router.push("/register")}
            className={`text-blue-500 font-medium ${
            isLoading
                ? "cursor-not-allowed opacity-50"
                : "hover:underline cursor-pointer"
            }`}
        >
            Register here
        </span>
        </p>
    </div>
    </div>
</div>
</div>
);
}
