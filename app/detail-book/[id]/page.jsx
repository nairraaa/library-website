"use client";

import { useRouter, useParams } from "next/navigation";
import { useState, useEffect } from "react";
import { addToWishlist, addToCollections } from "@/utils/storage";
import PopupNotification from "@/components/PopupNotification";

// DATA BUKU LENGKAP
const allBooks = [
{
id: 1,
title: "Laskar Pelangi",
author: "Andrea Hirata",
cover: "/images/novel-laskarpelangi.png",
category: "Roman",
language: "Indonesia",
synopsis:
"Kisah perjuangan anak-anak Belitung untuk tetap bersekolah di tengah keterbatasan. Novel inspiratif yang penuh semangat dan harapan.",
},
{
id: 2,
title: "Bumi Manusia",
author: "Pramoedya Ananta Toer",
cover: "/images/novel-bumimanusia.png",
category: "Roman",
language: "Indonesia",
synopsis:
"Kisah cinta Minke dan Annelies di masa kolonial Belanda, sekaligus awal kebangkitan nasionalisme Indonesia.",
},
{
id: 3,
title: "Algoritma Pemrograman",
author: "Rinaldi Munir",
cover: "/images/algoritma-pemrogaman.png",
category: "Teknik",
language: "Indonesia",
synopsis:
"Buku wajib mahasiswa IT tentang dasar-dasar algoritma dan struktur data.",
},
{
id: 4,
title: "Harry Potter and The Philosopher's Stone",
author: "J.K Rowling",
cover: "/images/harry-potter.png",
category: "Roman",
language: "English",
synopsis:
"Petualangan pertama Harry Potter di dunia sihir Hogwarts bersama Ron dan Hermione.",
},
{
id: 5,
title: "It Ends With Us",
author: "Colleen Hoover",
cover: "/images/it-ends-with-us.jpg",
category: "Roman",
language: "English",
synopsis:
"Kisah Lily Bloom yang harus memilih antara cinta masa kecil dan masa depan yang lebih baik.",
},
{
id: 6,
title: "Delta Of Venus",
author: "Anais Nin",
cover: "/images/delta-of-venus.jpeg",
category: "Roman",
language: "English",
synopsis:
"Kumpulan cerita erotis klasik yang penuh keindahan bahasa dan imajinasi.",
},
{
id: 7,
title: "A Brief History of Humankind",
author: "Yuval Noah Harari",
cover: "/images/a-brief-history.jpg",
category: "Non-Fiksi",
language: "English",
synopsis:
"Perjalanan manusia dari zaman batu hingga era digital dalam satu buku yang luar biasa.",
},
{
id: 8,
title: "The Thorn Birds",
author: "Colleen McCullough",
cover: "/images/the-thorn-birds.jpg",
category: "Roman",
language: "English",
synopsis:
"Kisah cinta terlarang antara seorang pendeta dan wanita yang dicintainya di Australia.",
},
{
id: 9,
title: "The Wedding Date",
author: "Jasmine Guillory",
cover: "/images/the-wedding-date.jpg",
category: "Roman",
language: "English",
synopsis:
"Romansa modern yang dimulai dari pura-pura pacaran di pernikahan teman.",
},
{
id: 10,
title: "The Siren",
author: "Kiera Cass",
cover: "/images/the-siren.webp",
category: "Roman",
language: "English",
synopsis:
"Putri duyung yang jatuh cinta pada manusia dan harus memilih antara cinta atau nyawanya.",
},
{
id: 11,
title: "Pengantin Remaja",
author: "Mari Ternate",
cover: "/images/pengantin-remaja.jpg",
category: "Roman",
language: "Indonesia",
synopsis:
"Kisah pernikahan dini dan perjuangan remaja menghadapi tanggung jawab dewasa.",
},
{
id: 12,
title: "Different",
author: "Suci Aprilia Ramadhani",
cover: "/images/different.jpg",
category: "Roman",
language: "Indonesia",
synopsis: "Kisah persahabatan dan perbedaan yang justru menyatukan.",
},
{
id: 13,
title: "Dilan 1990",
author: "Pidi Baiq",
cover: "/images/dilan-1990.jpg",
category: "Roman",
language: "Indonesia",
synopsis:
"Cinta remaja Milea dan Dilan yang penuh kata-kata manis dan kenakalan khas Bandung.",
},
{
id: 14,
title: "Tesla, SpaceX, and the Quest for a Fantastic Future",
author: "Ashlee Vance",
cover: "/images/elon-musk.jpg",
category: "Biografi",
language: "English",
synopsis: "Kisah hidup Elon Musk dan visinya mengubah dunia.",
},
{
id: 15,
title: "Atomic Habits",
author: "James Clear",
cover: "/images/atomic-habits.jpeg",
category: "Self-Help",
language: "English",
synopsis:
"Cara membangun kebiasaan baik dan menghilangkan kebiasaan buruk dengan perubahan kecil.",
},
{
id: 16,
title: "A Brief History Of Time",
author: "Stephen Hawking",
cover: "/images/a-brief-history.jpg",
category: "Sains",
language: "English",
synopsis:
"Penjelasan tentang alam semesta dari Big Bang hingga lubang hitam oleh fisikawan legendaris.",
},
];

export default function DetailBookPage() {
const router = useRouter();
const { id } = useParams();
const [book, setBook] = useState(null);
const [dbBook, setDbBook] = useState(null);
const [showPopup, setShowPopup] = useState(false);
const [popupMessage, setPopupMessage] = useState("");
const [readMore, setReadMore] = useState(false);

useEffect(() => {
if (id) {
const foundBook = allBooks.find((b) => b.id === parseInt(id));
setBook(foundBook || null);

// Ambil data stok dari database via API
fetch(`/api/books/${id}`)
    .then(res => res.json())
    .then(data => {
    if (data.success) {
        setDbBook(data.data);
    }
    })
    .catch(err => console.error('Error fetching book:', err));
}
}, [id]);

const handleWishlist = () => {
if (book) {
addToWishlist(book);
setPopupMessage(`"${book.title}" berhasil ditambahkan ke Wishlist!`);
setShowPopup(true);
}
};

const handleBookmark = () => {
if (book) {
addToCollections(book);
setPopupMessage(`"${book.title}" berhasil ditambahkan ke Bookmark!`);
setShowPopup(true);
}
};

const goToTransaction = () => {
router.push("/transaction");
};

if (!book) {
return (
<div className="min-h-screen bg-white flex items-center justify-center text-3xl text-gray-400 font-medium">
Book not found
</div>
);
}

return (
<div className="min-h-screen bg-white">
{showPopup && (
<PopupNotification
    message={popupMessage}
    onClose={() => setShowPopup(false)}
/>
)}

{/* Main Detail Section */}
<section className="max-w-7xl mx-auto px-4 py-12">
<div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
    {/* Left: Cover */}
    <div className="flex justify-center lg:justify-end">
    <img
        src={book.cover}
        alt={book.title}
        className="w-80 h-[500px] object-cover rounded-xl shadow-2xl"
    />
    </div>

    {/* Right: Info */}
    <div className="flex flex-col justify-center">
    <h1 className="text-4xl font-bold text-gray-800 mb-4">
        {book.title}
    </h1>

    <div className="space-y-3 text-gray-600 mb-8">
        <p>
        <span className="font-semibold">Stock:</span> {dbBook?.stok ? `${dbBook.stok} book` : '10 book'}
        </p>
        <p>
        <span className="font-semibold">Writer:</span> {book.author}
        </p>
        <p>
        <span className="font-semibold">Language:</span> {book.language}
        </p>
        <p>
        <span className="font-semibold">Category:</span> {book.category}
        </p>
    </div>

    {/* Action Buttons */}
    <div className="flex gap-4 mb-8">
        <button
        onClick={handleBookmark}
        className="flex items-center gap-2 px-6 py-3 border border-blue-500 text-blue-500 rounded-full hover:bg-blue-50 transition"
        >
        <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
        >
            <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
            />
        </svg>
        Bookmark
        </button>
        <button
        onClick={handleWishlist}
        className="flex items-center gap-2 px-6 py-3 border border-red-500 text-red-500 rounded-full hover:bg-red-50 transition"
        >
        <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
        >
            <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
            />
        </svg>
        Wishlist
        </button>
    </div>

    <button
        onClick={goToTransaction}
        className="w-full bg-blue-500 text-white py-4 rounded-full text-lg font-semibold hover:bg-blue-600 transition"
    >
        Borrow Now
    </button>
    </div>
</div>

{/* Synopsis */}
<div className="mt-16 bg-gray-50 p-8 rounded-2xl">
    <h3 className="text-2xl font-bold text-gray-800 mb-4">Synopsis</h3>
    <p className="text-gray-600 leading-relaxed text-justify">
    {readMore
        ? book.synopsis
        : `${book.synopsis.substring(0, 280)}... `}
    <button
        onClick={() => setReadMore(!readMore)}
        className="text-blue-500 font-medium hover:underline"
    >
        {readMore ? "Read less" : "Read more"}
    </button>
    </p>
</div>
</section>

{/* Rekomendasi Buku */}
<section className="max-w-7xl mx-auto px-4 py-16 bg-gray-50">
<div className="flex justify-between items-center mb-8">
    <h2 className="text-4xl font-bold text-gray-800">Our Book!</h2>
    <button
    onClick={() => router.push("/our-book")}
    className="bg-blue-500 text-white px-8 py-3 rounded-full font-medium hover:bg-blue-600 transition"
    >
    See All
    </button>
</div>

<div className="grid grid-cols-2 md:grid-cols-4 gap-8">
    {allBooks.slice(0, 8).map((b) => (
    <div
        key={b.id}
        onClick={() => router.push(`/detail-book/${b.id}`)}
        className="cursor-pointer group"
    >
        <div className="bg-gray-100 rounded-xl overflow-hidden shadow-md hover:shadow-xl transition">
        <img
            src={b.cover}
            alt={b.title}
            className="w-full h-64 object-cover group-hover:scale-105 transition"
        />
        </div>
        <h4 className="mt-3 font-semibold text-gray-800 line-clamp-2">
        {b.title}
        </h4>
        <p className="text-sm text-gray-500">{b.author}</p>
    </div>
    ))}
</div>
</section>
</div>
);
}
