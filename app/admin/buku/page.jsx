"use client";

import React, { useState, useEffect } from "react";
import { Plus, Edit2, Trash2, X, Search, BookOpen } from "lucide-react";
import Image from "next/image";
import { getAllBooks, addBook, updateBook, deleteBook } from "@/lib/actions";

export default function KelolaBuku() {
const [books, setBooks] = useState([]);
const [showModal, setShowModal] = useState(false);
const [editMode, setEditMode] = useState(false);
const [searchTerm, setSearchTerm] = useState("");
const [previewImage, setPreviewImage] = useState(""); // State terpisah untuk preview
const [currentBook, setCurrentBook] = useState({
id: "",
judul: "",
pengarang: "",
penerbit: "",
tahun: "",
kategori: "",
stok: "",
tersedia: "",
cover: "",
});

useEffect(() => {
loadBooks();
}, []);

const loadBooks = async () => {
const data = await getAllBooks();
setBooks(data);
};

// FIXED: Handle image preview tanpa ganggu FormData
const handleImageChange = (e) => {
const file = e.target.files[0];
if (file) {
  // Validasi ukuran file (max 5MB)
  const maxSize = 5 * 1024 * 1024;
  if (file.size > maxSize) {
    alert("Ukuran file maksimal 5MB!");
    e.target.value = ""; // Reset input
    return;
  }

  // Validasi tipe file
  const allowedTypes = [
    "image/jpeg",
    "image/jpg",
    "image/png",
    "image/webp",
  ];
  if (!allowedTypes.includes(file.type)) {
    alert("Hanya file JPG, PNG, atau WEBP yang diperbolehkan!");
    e.target.value = ""; // Reset input
    return;
  }

  // Buat preview untuk ditampilkan
  const reader = new FileReader();
  reader.onloadend = () => {
    setPreviewImage(reader.result);
  };
  reader.readAsDataURL(file);
}
};

// FIXED: Handle submit yang benar
const handleSubmit = async (e) => {
e.preventDefault();
const formData = new FormData(e.target);

if (editMode) {
  formData.append("id", currentBook.id);

  // Jika tidak ada file baru di-upload, kirim existing cover
  const fileInput = e.target.querySelector('input[name="cover"]');
  if (!fileInput.files || fileInput.files.length === 0) {
    formData.append("existingCover", currentBook.cover || "");
  }
}

const result = editMode
  ? await updateBook(formData)
  : await addBook(formData);

if (result?.success) {
  alert(result.message);
  closeModal();
  loadBooks();
} else {
  alert(result?.message || "Terjadi kesalahan!");
}
};

const handleDelete = async (id) => {
if (!confirm("Yakin ingin menghapus buku ini?")) return;
const result = await deleteBook(id);
if (result?.success) {
  alert(result.message);
  loadBooks();
} else {
  alert(result?.message || "Gagal menghapus!");
}
};

const openAddModal = () => {
setCurrentBook({
  id: "",
  judul: "",
  pengarang: "",
  penerbit: "",
  tahun: "",
  kategori: "",
  stok: "",
  tersedia: "",
  cover: "",
});
setPreviewImage(""); // Reset preview
setEditMode(false);
setShowModal(true);
};

const openEditModal = (book) => {
setCurrentBook(book);
setPreviewImage(book.cover || ""); // Set preview dari cover existing
setEditMode(true);
setShowModal(true);
};

const closeModal = () => {
setShowModal(false);
setEditMode(false);
setPreviewImage(""); // Reset preview
};

const filteredBooks = books.filter((book) =>
[book.judul, book.pengarang, book.penerbit]
  .join(" ")
  .toLowerCase()
  .includes(searchTerm.toLowerCase())
);

return (
  <div className="min-h-screen bg-gray-50 p-8">
    {/* Header */}
    <div className="flex items-center gap-3 mb-6">
      <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg">
        <BookOpen className="text-white" size={28} />
      </div>
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Kelola Buku</h1>
        <p className="text-gray-600">Manajemen data buku perpustakaan</p>
      </div>
    </div>

    {/* Action Bar */}
    <div className="bg-white rounded-2xl shadow-md p-6 mb-8 flex flex-col md:flex-row justify-between items-center gap-4">
      <div className="relative w-full md:max-w-md">
        <Search
          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
          size={22}
        />
        <input
          type="text"
          placeholder="Cari judul, pengarang, penerbit..."
          className="w-full pl-12 pr-6 py-4 bg-gray-50 border border-gray-300 rounded-xl focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition text-gray-900 placeholder-gray-500"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      <button
        onClick={openAddModal}
        className="bg-blue-600 text-white px-8 py-4 rounded-xl flex items-center gap-3 hover:bg-blue-700 transition shadow-lg font-semibold"
      >
        <Plus size={24} /> Tambah Buku
      </button>
    </div>

    {/* Table */}
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gradient-to-r from-blue-50 to-indigo-50 border-b-2 border-blue-200">
            <tr>
              {[
                "Cover",
                "Judul",
                "Pengarang",
                "Penerbit",
                "Tahun",
                "Kategori",
                "Stok",
                "Tersedia",
                "Aksi",
              ].map((h) => (
                <th
                  key={h}
                  className="px-8 py-5 text-left text-sm font-bold text-gray-900 uppercase tracking-wider"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filteredBooks.length === 0 ? (
              <tr>
                <td
                  colSpan="9"
                  className="text-center py-20 text-gray-500 text-xl font-medium"
                >
                  Tidak ada data buku
                </td>
              </tr>
            ) : (
              filteredBooks.map((book) => (
                <tr
                  key={book.id}
                  className="hover:bg-blue-50/30 transition duration-200"
                >
                  <td className="px-8 py-6">
                    {book.cover ? (
                      <Image
                        src={book.cover}
                        alt={book.judul}
                        width={56}
                        height={84}
                        className="object-cover rounded-lg shadow-md border border-gray-200"
                      />
                    ) : (
                      <div className="w-14 h-20 bg-gray-200 border-2 border-dashed border-gray-400 rounded-lg flex items-center justify-center">
                        <span className="text-xs text-gray-500 font-medium">
                          No Cover
                        </span>
                      </div>
                    )}
                  </td>
                  <td className="px-8 py-6 font-bold text-gray-900 text-lg">
                    {book.judul}
                  </td>
                  <td className="px-8 py-6 text-gray-800 font-medium">
                    {book.pengarang}
                  </td>
                  <td className="px-8 py-6 text-gray-700">{book.penerbit}</td>
                  <td className="px-8 py-6 text-gray-900 font-semibold">
                    {book.tahun}
                  </td>
                  <td className="px-8 py-6">
                    <span className="px-4 py-2 bg-gradient-to-r from-blue-100 to-indigo-100 text-blue-800 rounded-full text-sm font-bold">
                      {book.kategori || "Tidak Ada"}
                    </span>
                  </td>
                  <td className="px-8 py-6 text-center font-bold text-gray-800">
                    {book.stok}
                  </td>
                  <td className="px-8 py-6 text-center font-bold text-green-600 text-xl">
                    {book.tersedia}
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex gap-4">
                      <button
                        onClick={() => openEditModal(book)}
                        className="text-blue-600 hover:bg-blue-100 p-3 rounded-xl transition"
                      >
                        <Edit2 size={20} />
                      </button>
                      <button
                        onClick={() => handleDelete(book.id)}
                        className="text-red-600 hover:bg-red-100 p-3 rounded-xl transition"
                      >
                        <Trash2 size={20} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>

    {/* MODAL - FIXED */}
    {showModal && (
      <div className="fixed inset-0 bg-blue-50 bg-opacity-95 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
        <div className="bg-white rounded-3xl shadow-2xl max-w-5xl w-full max-h-[92vh] overflow-y-auto border border-gray-200">
          <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-8 rounded-t-3xl flex justify-between items-center">
            <h2 className="text-3xl font-bold">
              {editMode ? "Edit Buku" : "Tambah Buku Baru"}
            </h2>
            <button
              onClick={closeModal}
              className="p-3 hover:bg-white/20 rounded-full transition"
            >
              <X size={32} />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="p-10 space-y-8 bg-gray-50">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                {
                  label: "Judul Buku",
                  name: "judul",
                  value: currentBook.judul,
                },
                {
                  label: "Pengarang",
                  name: "pengarang",
                  value: currentBook.pengarang,
                },
                {
                  label: "Penerbit",
                  name: "penerbit",
                  value: currentBook.penerbit,
                },
                {
                  label: "Tahun Terbit",
                  name: "tahun",
                  type: "text",
                  value: currentBook.tahun,
                  placeholder: "Contoh: 2024",
                  pattern: "[0-9]{4}",
                  maxLength: 4,
                },
                {
                  label: "Jumlah Stok",
                  name: "stok",
                  type: "number",
                  value: currentBook.stok,
                },
                {
                  label: "Tersedia",
                  name: "tersedia",
                  type: "number",
                  value: currentBook.tersedia,
                },
              ].map((field) => (
                <div key={field.name}>
                  <label className="block text-lg font-bold text-gray-900 mb-3">
                    {field.label} <span className="text-red-500">*</span>
                  </label>
                  <input
                    type={field.type || "text"}
                    name={field.name}
                    required
                    defaultValue={field.value}
                    className="w-full px-6 py-4 bg-white border-2 border-gray-300 rounded-xl focus:ring-4 focus:ring-blue-200 focus:border-blue-600 focus:outline-none transition text-gray-900 text-lg placeholder-gray-400"
                    placeholder={field.placeholder || field.label}
                    pattern={field.pattern}
                    maxLength={field.maxLength}
                  />
                </div>
              ))}

              <div>
                <label className="block text-lg font-bold text-gray-900 mb-3">
                  Kategori <span className="text-red-500">*</span>
                </label>
                <select
                  name="kategori"
                  required
                  defaultValue={currentBook.kategori}
                  className="w-full px-6 py-4 bg-white border-2 border-gray-300 rounded-xl focus:ring-4 focus:ring-blue-200 focus:border-blue-600 transition text-gray-900 text-lg"
                >
                  <option value="">Pilih kategori</option>
                  <option>Fiksi</option>
                  <option>Romansa</option>
                  <option>Novel Remaja</option>
                  <option>Non Fiksi</option>
                  <option>Teknologi</option>
                  <option>Sejarah</option>
                  <option>Sains</option>
                  <option>Biografi</option>
                </select>
              </div>

              <div className="md:col-span-2">
                <label className="block text-lg font-bold text-gray-900 mb-4">
                  Upload Cover Buku
                </label>
                <input
                  type="file"
                  name="cover"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="block w-full text-lg text-gray-700 file:mr-6 file:py-4 file:px-8 file:rounded-xl file:border-0 file:bg-linear-to-r file:from-blue-600 file:to-indigo-600 file:text-white hover:file:from-blue-700 hover:file:to-indigo-700 transition cursor-pointer"
                />
                {previewImage && (
                  <div className="mt-8 p-8 bg-white rounded-2xl shadow-inner border border-gray-200">
                    <p className="text-lg font-bold text-gray-900 mb-4">
                      Preview Cover:
                    </p>
                    <div className="flex justify-center">
                      <Image
                        src={previewImage}
                        alt="Preview"
                        width={240}
                        height={360}
                        className="rounded-2xl shadow-2xl border-8 border-white object-cover"
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="flex gap-6 pt-10">
              <button
                type="button"
                onClick={closeModal}
                className="flex-1 py-5 border-4 border-gray-300 text-gray-800 rounded-2xl hover:bg-gray-100 font-bold text-xl transition shadow-md"
              >
                Batal
              </button>
              <button
                type="submit"
                className="flex-1 py-5 bg-linear-to-r from-blue-600 to-indigo-600 text-white rounded-2xl hover:from-blue-700 hover:to-indigo-700 font-bold text-xl transition shadow-xl"
              >
                {editMode ? "Update Buku" : "Tambah Buku"}
              </button>
            </div>
          </form>
        </div>
      </div>
    )}
  </div>
);
}
