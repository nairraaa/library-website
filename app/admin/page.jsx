"use client";

import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function DashboardPage() {
const { data: session, status } = useSession();
const router = useRouter();

useEffect(() => {
if (status === "unauthenticated") {
    router.push("/login");
}
}, [status, router]);

if (status === "loading") {
return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
    <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
        <p className="mt-4 text-gray-600">Loading...</p>
    </div>
    </div>
);
}

const handleLogout = async () => {
await signOut({ redirect: false });
router.push("/login");
};

return (
<div className="min-h-screen bg-gray-50">
    {/* Header */}
    <header className="bg-white shadow-sm">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        <div className="flex items-center space-x-3">
        <div className="text-3xl">📚</div>
        <div>
            <h1 className="text-xl font-bold text-gray-800">
            Dashboard Perpustakaan
            </h1>
            <p className="text-sm text-gray-500">Admin Panel</p>
        </div>
        </div>
        <button
        onClick={handleLogout}
        className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors text-sm font-medium"
        >
        Logout
        </button>
    </div>
    </header>

    {/* Main Content */}
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
    {/* Welcome Card */}
    <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-6 text-white mb-8">
        <h2 className="text-2xl font-bold mb-2">
        Selamat Datang, {session?.user?.name || "Admin"}! 👋
        </h2>
        <p className="text-blue-100">Email: {session?.user?.email}</p>
        {session?.user?.role && (
        <p className="text-blue-100">Role: {session?.user?.role}</p>
        )}
    </div>

    {/* Stats Cards */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {/* Card 1 */}
        <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
        <div className="flex items-center justify-between">
            <div>
            <p className="text-sm text-gray-500 mb-1">Total Buku</p>
            <h3 className="text-3xl font-bold text-gray-800">1,234</h3>
            </div>
            <div className="bg-blue-100 p-3 rounded-lg">
            <span className="text-3xl">📚</span>
            </div>
        </div>
        </div>

        {/* Card 2 */}
        <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
        <div className="flex items-center justify-between">
            <div>
            <p className="text-sm text-gray-500 mb-1">Anggota</p>
            <h3 className="text-3xl font-bold text-gray-800">456</h3>
            </div>
            <div className="bg-green-100 p-3 rounded-lg">
            <span className="text-3xl">👥</span>
            </div>
        </div>
        </div>

        {/* Card 3 */}
        <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
        <div className="flex items-center justify-between">
            <div>
            <p className="text-sm text-gray-500 mb-1">Dipinjam</p>
            <h3 className="text-3xl font-bold text-gray-800">89</h3>
            </div>
            <div className="bg-yellow-100 p-3 rounded-lg">
            <span className="text-3xl">📖</span>
            </div>
        </div>
        </div>

        {/* Card 4 */}
        <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
        <div className="flex items-center justify-between">
            <div>
            <p className="text-sm text-gray-500 mb-1">Terlambat</p>
            <h3 className="text-3xl font-bold text-gray-800">12</h3>
            </div>
            <div className="bg-red-100 p-3 rounded-lg">
            <span className="text-3xl">⚠️</span>
            </div>
        </div>
        </div>
    </div>

    {/* Menu Grid */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Menu Item 1 - KELOLA BUKU (CLICKABLE) */}
        <div
        onClick={() => router.push("/admin/buku")}
        className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-all cursor-pointer hover:scale-105 border-2 border-transparent hover:border-blue-500"
        >
        <div className="text-4xl mb-4">📚</div>
        <h3 className="text-lg font-semibold text-gray-800 mb-2">
            Kelola Buku
        </h3>
        <p className="text-sm text-gray-500">
            Tambah, edit, dan hapus data buku
        </p>
        </div>

        {/* Menu Item 2 */}
        <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow cursor-pointer">
        <div className="text-4xl mb-4">👥</div>
        <h3 className="text-lg font-semibold text-gray-800 mb-2">
            Kelola Anggota
        </h3>
        <p className="text-sm text-gray-500">
            Manajemen data anggota perpustakaan
        </p>
        </div>

        {/* Menu Item 3 */}
        <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow cursor-pointer">
        <div className="text-4xl mb-4">📖</div>
        <h3 className="text-lg font-semibold text-gray-800 mb-2">
            Peminjaman
        </h3>
        <p className="text-sm text-gray-500">
            Kelola peminjaman dan pengembalian buku
        </p>
        </div>

        {/* Menu Item 4 */}
        <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow cursor-pointer">
        <div className="text-4xl mb-4">📊</div>
        <h3 className="text-lg font-semibold text-gray-800 mb-2">
            Laporan
        </h3>
        <p className="text-sm text-gray-500">Lihat laporan dan statistik</p>
        </div>

        {/* Menu Item 5 */}
        <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow cursor-pointer">
        <div className="text-4xl mb-4">⚙️</div>
        <h3 className="text-lg font-semibold text-gray-800 mb-2">
            Pengaturan
        </h3>
        <p className="text-sm text-gray-500">
            Konfigurasi sistem perpustakaan
        </p>
        </div>

        {/* Menu Item 6 */}
        <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow cursor-pointer">
        <div className="text-4xl mb-4">🔔</div>
        <h3 className="text-lg font-semibold text-gray-800 mb-2">
            Notifikasi
        </h3>
        <p className="text-sm text-gray-500">kelola notifikasi pengingat</p>
        </div>
    </div>
    </main>
</div>
);
}
