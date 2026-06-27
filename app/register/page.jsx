"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { storeUser } from "../../lib/actions";

export default function RegisterPage() {
const router = useRouter();
const [showPassword, setShowPassword] = useState(false);
const [showConfirmPassword, setShowConfirmPassword] = useState(false);
const [showAdminCode, setShowAdminCode] = useState(false);
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const [confirmPassword, setConfirmPassword] = useState("");
const [username, setUsername] = useState("");
const [nama, setNama] = useState("");
const [kelas, setKelas] = useState("");
const [adminCode, setAdminCode] = useState("");
const [isLoading, setIsLoading] = useState(false);
const [error, setError] = useState("");

// Kode rahasia admin (ubah ini sesuai keinginan!)
const SECRET_ADMIN_CODE = "ADMIN2025";

async function handleRegister() {
// Validasi input
if (!email || !password || !confirmPassword || !username || !nama) {
setError("Semua field wajib diisi kecuali kelas!");
return;
}

if (password !== confirmPassword) {
setError("Password dan konfirmasi password tidak sama!");
return;
}

if (password.length < 6) {
setError("Password minimal 6 karakter!");
return;
}

// Cek apakah user ingin register sebagai admin
let userRole = "siswa"; // default
if (adminCode) {
if (adminCode !== SECRET_ADMIN_CODE) {
setError("Kode admin salah!");
return;
}
userRole = "admin";
}

setIsLoading(true);
setError("");

try {
const result = await storeUser({
username,
email,
password,
nama,
kelas: kelas || null,
role: userRole, // 'admin' atau 'siswa'
});

if (result?.success) {
alert(
    `Registrasi berhasil sebagai ${
    userRole === "admin" ? "Admin" : "Siswa"
    }! Silakan login.`
);
router.push("/login");
} else {
setError(result?.message || "Terjadi kesalahan");
setIsLoading(false);
}
} catch (error) {
console.error(error);
setError("Terjadi kesalahan saat registrasi!");
setIsLoading(false);
}
}

return (
<div className="min-h-screen flex items-center justify-center bg-white py-8">
<div className="w-full max-w-md">
{/* Logo */}
<div className="flex items-center justify-center mb-8">
    <div className="flex items-center gap-3">
    <div className="w-12 h-12 overflow-hidden rounded-lg">
        <img
        src="/images/logo-perpus.png"
        alt="Nai's Library Logo"
        className="w-full h-full object-contain"
        onError={(e) => {
          console.error("Logo failed to load:", e.target.src);
          e.target.style.display = "none";
          e.target.parentElement.innerHTML = '<div class="w-full h-full bg-blue-500 flex items-center justify-center text-white font-bold">NL</div>';
        }}
        />
    </div>
    <h1 className="text-2xl font-semibold text-gray-800">
        Nai's Library
    </h1>
    </div>
</div>

{/* Register Form */}
<div className="bg-gray-100 rounded-3xl px-8 py-8 shadow-sm">
    <h2 className="text-2xl font-bold text-gray-800 mb-2">
    Create your account
    </h2>
    <p className="text-gray-500 text-sm mb-6">
    Create a new account so you can read lots of interesting books!
    </p>

    {/* Error Message */}
    {error && (
    <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg text-sm">
        {error}
    </div>
    )}

    <div className="flex flex-col gap-4">
    {/* Username Input */}
    <div>
        <label className="block text-gray-700 text-sm font-medium mb-2">
        Username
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
                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
            />
            </svg>
        </span>
        <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Username"
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
            disabled={isLoading}
        />
        </div>
    </div>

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
            placeholder="youremail@gmail.com"
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
            disabled={isLoading}
        />
        </div>
    </div>

    {/* Nama Lengkap Input */}
    <div>
        <label className="block text-gray-700 text-sm font-medium mb-2">
        Nama Lengkap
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
                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
            />
            </svg>
        </span>
        <input
            type="text"
            value={nama}
            onChange={(e) => setNama(e.target.value)}
            placeholder="Full name"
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
            placeholder="Min. 6 karakter"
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

    {/* Confirm Password Input */}
    <div>
        <label className="block text-gray-700 text-sm font-medium mb-2">
        Confirm Password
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
            type={showConfirmPassword ? "text" : "password"}
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Ulangi password"
            className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
            disabled={isLoading}
        />
        <button
            type="button"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
            disabled={isLoading}
        >
            {showConfirmPassword ? (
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

    {/* Kelas Input */}
    <div>
        <label className="block text-gray-700 text-sm font-medium mb-2">
        Kelas <span className="text-gray-400">(Optional)</span>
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
                d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
            />
            </svg>
        </span>
        <input
            type="text"
            value={kelas}
            onChange={(e) => setKelas(e.target.value)}
            placeholder="XI RPL 1 / XI RPL 2..."
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
            disabled={isLoading}
        />
        </div>
    </div>

    {/* Kode Admin (Optional) */}
    <div>
        <label className="block text-gray-700 text-sm font-medium mb-2">
        Kode Admin{" "}
        <span className="text-gray-400">(Kosongkan jika siswa)</span>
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
                d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z"
            />
            </svg>
        </span>
        <input
            type={showAdminCode ? "text" : "password"}
            value={adminCode}
            onChange={(e) => setAdminCode(e.target.value)}
            placeholder="Masukkan kode admin"
            className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
            disabled={isLoading}
        />
        <button
            type="button"
            onClick={() => setShowAdminCode(!showAdminCode)}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
            disabled={isLoading}
        >
            {showAdminCode ? (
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
        <p className="text-xs text-gray-500 mt-1">
        💡 Kosongkan jika mendaftar sebagai siswa
        </p>
    </div>

    {/* Register Button */}
    <button
        onClick={handleRegister}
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
        "Register"
        )}
    </button>

    {/* Login Link */}
    <p className="text-center text-sm text-gray-600">
        Already have an account?{" "}
        <span
        onClick={() => !isLoading && router.push("/login")}
        className={`text-blue-500 font-medium ${
            isLoading
            ? "cursor-not-allowed opacity-50"
            : "hover:underline cursor-pointer"
        }`}
        >
        Login here
        </span>
    </p>
    </div>
</div>
</div>
</div>
);
}
