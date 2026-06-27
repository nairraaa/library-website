"use client";

import { useState, useEffect } from "react";
import { getCollections, removeFromCollections } from "@/utils/storage";
import Link from "next/link";
import Image from "next/image";

export default function CollectionsPage() {
const [collections, setCollections] = useState([]);

useEffect(() => {
setCollections(getCollections());
}, []);

const handleRemove = (bookId) => {
removeFromCollections(bookId);
setCollections(getCollections());
};

return (
<div className="min-h-screen bg-white flex">
<aside className="w-64 bg-white border-r border-gray-200 fixed h-full z-50">
    <div className="flex flex-col h-full">
    <div className="p-6 border-b border-gray-200">
        <div className="flex items-center gap-3">
        <div className="w-10 h-10 overflow-hidden">
            <img
            src="/images/logo-perpus.png"
            alt="Nai's Library Logo"
            className="w-full h-full object-contain"
            />
        </div>
        <h1 className="text-xl font-semibold text-gray-800">
            Nai's Library
        </h1>
        </div>
    </div>
    <nav className="flex-1 px-4 py-6 space-y-2">
        <button
        onClick={() => (window.location.href = "/")}
        className="w-full flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-blue-50 rounded-lg"
        >
        <span className="font-medium">Landing</span>
        </button>
        <button
        onClick={() => (window.location.href = "/wishlist")}
        className="w-full flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-red-50 hover:text-red-600 rounded-lg"
        >
        Wishlist
        </button>
        <button className="w-full flex items-center gap-3 px-4 py-3 bg-purple-50 text-purple-600 rounded-lg font-medium">
        Collections
        </button>
        <button
        onClick={() => (window.location.href = "/profile")}
        className="w-full flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-green-50 hover:text-green-600 rounded-lg"
        >
        Profile
        </button>
    </nav>
    <div className="p-4 border-t border-gray-200">
        <button
        onClick={() => (window.location.href = "/login")}
        className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg"
        >
        Log Out
        </button>
    </div>
    </div>
</aside>

<div className="flex-1 ml-64 p-10">
    <h1 className="text-black text-4xl font-bold text-center mb-10">
    Book Collections !
    </h1>
    {collections.length === 0 ? (
    <div className="text-center py-20">
        <p className="text-2xl text-gray-500 mb-6">
        Belum ada buku di koleksi kamu
        </p>
        <Link
        href="/our-book"
        className="text-blue-600 hover:underline text-lg"
        >
        Tambah buku sekarang!
        </Link>
    </div>
    ) : (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8">
        {collections.map((book) => (
        <div
            key={book.id}
            className="bg-white rounded-2xl shadow-lg overflow-hidden group"
        >
            <div className="h-96 relative">
            <Image
                src={book.cover}
                alt={book.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <button
                onClick={() => handleRemove(book.id)}
                className="absolute top-4 right-4 w-10 h-10 bg-white rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center hover:bg-red-50"
            >
                <svg
                className="w-6 h-6 text-red-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 7l-.867 12.142A2.375 2.375 0 0115.963 21H8.037a2.375 2.375 0 01-2.17-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                />
                </svg>
            </button>
            </div>
            <div className="p-4">
            <h3 className="font-bold text-gray-800 line-clamp-2">
                {book.title}
            </h3>
            <p className="text-sm text-gray-600 mt-1">{book.author}</p>
            <button className="mt-4 w-full bg-blue-500 text-white py-2 rounded-full hover:bg-blue-600 transition">
                Borrow
            </button>
            </div>
        </div>
        ))}
    </div>
    )}
</div>
</div>
);
}
