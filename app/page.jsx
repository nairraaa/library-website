"use client";

import { useRouter } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import { useState } from "react";

export default function LandingPage() {
const router = useRouter();
const { data: session, status } = useSession();
const [isLoggingOut, setIsLoggingOut] = useState(false);

// Handle Logout yang benar
const handleLogout = async () => {
setIsLoggingOut(true);
try {
// SignOut dari NextAuth - ini otomatis hapus JWT token
await signOut({
  redirect: false, // Jangan auto redirect dulu
});

// Setelah logout berhasil, redirect manual
window.location.href = "/login";
} catch (error) {
console.error("Error logout:", error);
setIsLoggingOut(false);
}
};

if (status === "loading") {
return (
<div className="min-h-screen bg-white flex items-center justify-center">
  <div className="text-center">
    <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
    <p className="text-xl text-gray-600">Memuat...</p>
  </div>
</div>
);
}

// Ketika user login → Get Started langsung ke /our-book
const handleGetStarted = () => {
if (session) router.push("/our-book");
else router.push("/login");
};

return (
<div className="min-h-screen bg-white">
{/* HEADER */}
<header className="px-6 py-6 border-b border-gray-100">
  <div className="max-w-7xl mx-auto flex items-center justify-between">
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 overflow-hidden">
        <img
          src="/images/logo-perpus.png"
          alt="Nai's Library Logo"
          className="w-full h-full object-cover"
        />
      </div>
      <span className="text-xl font-bold text-gray-800">
        Nai&apos;s Library
      </span>
    </div>

    {/* SHOW LOGOUT BUTTON IF LOGIN */}
    {session && (
      <div className="flex items-center gap-4">
        <span className="text-sm text-gray-600">
          Hi, <span className="font-semibold">{session.user?.name}</span>
        </span>
        <button
          onClick={handleLogout}
          disabled={isLoggingOut}
          className="px-5 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors disabled:bg-red-300 disabled:cursor-not-allowed flex items-center gap-2"
        >
          {isLoggingOut ? (
            <>
              <svg
                className="animate-spin h-4 w-4 text-white"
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
              <span>Logging out...</span>
            </>
          ) : (
            <>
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
                  d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                />
              </svg>
              <span>Logout</span>
            </>
          )}
        </button>
      </div>
    )}
  </div>
</header>

{/* HERO */}
<section className="px-6 pb-16">
  <div className="max-w-7xl mx-auto">
    <div className="rounded-3xl overflow-hidden shadow-2xl mt-6">
      <img
        src="https://media.wired.com/photos/6365b7166776a0176c76e4de/3:2/w_2560%2Cc_limit/All-the-Free-Resources-You-Can-Find-at-Your-Library-Gear-GettyImages-1331816640.jpg"
        alt="Library"
        className="w-full h-[500px] object-cover"
      />
    </div>

    <div className="text-center mt-10">
      <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-3">
        Borrow library books easily and quickly!
      </h1>
      <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
        Borrow library books easily and conveniently, with quick access
        anytime, anywhere.
      </p>

      <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
        <button
          onClick={handleGetStarted}
          className="bg-blue-600 text-white px-10 py-4 rounded-full font-semibold text-lg hover:bg-blue-700 transition"
        >
          Get started
        </button>

        {!session && (
          <button
            onClick={() => router.push("/register")}
            className="border border-gray-300 text-gray-700 px-10 py-4 rounded-full font-semibold text-lg hover:bg-gray-50 transition"
          >
            I'm new, sign me up
          </button>
        )}
      </div>

      {/* Info jika sudah login */}
      {session && (
        <div className="mt-6 inline-block bg-green-50 border border-green-200 rounded-lg px-6 py-3">
          <div className="flex items-center gap-2 text-green-700">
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
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <span className="text-sm font-medium">
              You're logged in as{" "}
              {session.user?.role === "admin" ? "Admin" : "Student"}
            </span>
          </div>
        </div>
      )}
    </div>
  </div>
</section>
</div>
);
}
