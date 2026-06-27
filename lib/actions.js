// lib/actions.js
"use server";

import bcrypt from "bcryptjs";
import pool from "./database";
import { revalidatePath } from "next/cache";

// === REGISTRASI & AUTH ===
export async function storeUser({
  username,
  email,
  password,
  nama,
  kelas,
  role,
}) {
  try {
    // Cek apakah email sudah terdaftar
    const [existingEmail] = await pool.execute(
      "SELECT id FROM users WHERE email = ?",
      [email]
    );

    if (existingEmail.length > 0) {
      return { success: false, message: "Email sudah terdaftar!" };
    }

    // Cek apakah username sudah dipakai
    const [existingUsername] = await pool.execute(
      "SELECT id FROM users WHERE username = ?",
      [username]
    );

    if (existingUsername.length > 0) {
      return { success: false, message: "Username sudah dipakai!" };
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Insert user baru ke database
    await pool.execute(
      `INSERT INTO users (username, password, nama, email, kelas, role, status, created_at) 
      VALUES (?, ?, ?, ?, ?, ?, 'aktif', NOW())`,
      [username, hashedPassword, nama, email, kelas || null, role || "siswa"]
    );

    return { success: true, message: "Registrasi berhasil!" };
  } catch (error) {
    console.error("Error storeUser:", error);
    return {
      success: false,
      message: "Terjadi kesalahan saat registrasi: " + error.message,
    };
  }
}

// ========================================
// CRUD BUKU — FIXED LENGKAP
// ========================================

export async function getAllBooks() {
  try {
    const [rows] = await pool.execute(`
      SELECT 
        id,
        judul,
        pengarang,
        penerbit,
        tahun_terbit AS tahun,
        (SELECT nama_kategori FROM kategori WHERE id = books.kategori_id) AS kategori,
        stok AS stok,
        stok_tersedia AS tersedia,
        cover_buku AS cover
      FROM books 
      WHERE deleted_at IS NULL
      ORDER BY id DESC
    `);
    return rows;
  } catch (error) {
    console.error("Error getAllBooks:", error);
    return [];
  }
}

export async function getDetailBuku(id) {
  try {
    const [rows] = await pool.execute(`
      SELECT
        id,
        judul,
        pengarang,
        penerbit,
        tahun_terbit AS tahun,
        (SELECT nama_kategori FROM kategori WHERE id = books.kategori_id) AS kategori,
        stok AS stok,
        stok_tersedia AS tersedia,
        cover_buku AS cover
      FROM books
      WHERE id = ? AND deleted_at IS NULL
    `, [id]);
    
    return rows.length > 0 ? rows[0] : null;
  } catch (error) {
    console.error("Error getDetailBuku:", error);
    return null;
  }
}

export async function addBook(formData) {
  try {
    const judul = formData.get("judul");
    const pengarang = formData.get("pengarang");
    const penerbit = formData.get("penerbit");
    const tahun = formData.get("tahun");
    const kategoriNama = formData.get("kategori");
    const stok = formData.get("stok");
    const tersedia = formData.get("tersedia") || stok;
    const coverFile = formData.get("cover");

    // Validasi input wajib
    if (!judul || !pengarang) {
      return { success: false, message: "Judul dan Pengarang wajib diisi!" };
    }

    // Cari kategori_id dari nama_kategori
    const [katRows] = await pool.execute(
      "SELECT id FROM kategori WHERE nama_kategori = ?",
      [kategoriNama]
    );
    const kategori_id = katRows.length > 0 ? katRows[0].id : null;

    let cover = null;

    // Handle upload cover jika ada
    if (coverFile && coverFile.size > 0) {
      // Validasi ukuran file (max 5MB)
      const maxSize = 5 * 1024 * 1024;
      if (coverFile.size > maxSize) {
        return { success: false, message: "Ukuran file maksimal 5MB!" };
      }

      // Validasi tipe file
      const allowedTypes = [
        "image/jpeg",
        "image/jpg",
        "image/png",
        "image/webp",
      ];
      if (!allowedTypes.includes(coverFile.type)) {
        return {
          success: false,
          message: "Hanya file JPG, PNG, atau WEBP yang diperbolehkan!",
        };
      }

      // Convert file ke base64
      const buffer = Buffer.from(await coverFile.arrayBuffer());
      cover = `data:${coverFile.type};base64,${buffer.toString("base64")}`;
    }

    await pool.execute(
      `INSERT INTO books 
      (judul, pengarang, penerbit, tahun_terbit, kategori_id, stok, stok_tersedia, cover_buku) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [judul, pengarang, penerbit, tahun, kategori_id, stok, tersedia, cover]
    );

    revalidatePath("/admin/buku");
    return { success: true, message: "Buku berhasil ditambahkan!" };
  } catch (error) {
    console.error("Error addBook:", error);
    return {
      success: false,
      message: "Gagal menambah buku: " + error.message,
    };
  }
}

export async function updateBook(formData) {
  try {
    const id = formData.get("id");
    const judul = formData.get("judul");
    const pengarang = formData.get("pengarang");
    const penerbit = formData.get("penerbit");
    const tahun = formData.get("tahun");
    const kategoriNama = formData.get("kategori");
    const stok = formData.get("stok");
    const tersedia = formData.get("tersedia");
    const coverFile = formData.get("cover");
    const existingCover = formData.get("existingCover");

    // Validasi input wajib
    if (!id || !judul || !pengarang) {
      return { success: false, message: "Data tidak lengkap!" };
    }

    // Cari kategori_id
    const [katRows] = await pool.execute(
      "SELECT id FROM kategori WHERE nama_kategori = ?",
      [kategoriNama]
    );
    const kategori_id = katRows.length > 0 ? katRows[0].id : null;

    let cover = existingCover || null;

    // Handle upload cover baru jika ada
    if (coverFile && coverFile.size > 0) {
      // Validasi ukuran file (max 5MB)
      const maxSize = 5 * 1024 * 1024;
      if (coverFile.size > maxSize) {
        return { success: false, message: "Ukuran file maksimal 5MB!" };
      }

      // Validasi tipe file
      const allowedTypes = [
        "image/jpeg",
        "image/jpg",
        "image/png",
        "image/webp",
      ];
      if (!allowedTypes.includes(coverFile.type)) {
        return {
          success: false,
          message: "Hanya file JPG, PNG, atau WEBP yang diperbolehkan!",
        };
      }

      // Convert file baru ke base64
      const buffer = Buffer.from(await coverFile.arrayBuffer());
      cover = `data:${coverFile.type};base64,${buffer.toString("base64")}`;
    }

    await pool.execute(
      `UPDATE books SET
        judul=?, pengarang=?, penerbit=?, tahun_terbit=?, kategori_id=?,
        stok=?, stok_tersedia=?, cover_buku=?
        WHERE id=?`,
      [
        judul,
        pengarang,
        penerbit,
        tahun,
        kategori_id,
        stok,
        tersedia,
        cover,
        id,
      ]
    );

    revalidatePath("/admin/buku");
    return { success: true, message: "Buku berhasil diperbarui!" };
  } catch (error) {
    console.error("Error updateBook:", error);
    return {
      success: false,
      message: "Gagal update buku: " + error.message,
    };
  }
}

export async function deleteBook(id) {
  try {
    if (!id) {
      return { success: false, message: "ID buku tidak valid!" };
    }

    await pool.execute("UPDATE books SET deleted_at = NOW() WHERE id = ?", [
      id,
    ]);

    revalidatePath("/admin/buku");
    return { success: true, message: "Buku berhasil dihapus!" };
  } catch (error) {
    console.error("Error deleteBook:", error);
    return {
      success: false,
      message: "Gagal menghapus buku: " + error.message,
    };
  }
}
