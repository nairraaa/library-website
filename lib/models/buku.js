    import mongoose from "mongoose";

    const BukuSchema = new mongoose.Schema(
    {
        judul: {
        type: String,
        required: [true, "Judul buku wajib diisi"],
        trim: true,
        },
        pengarang: {
        type: String,
        required: [true, "Pengarang wajib diisi"],
        trim: true,
        },
        penerbit: {
        type: String,
        required: [true, "Penerbit wajib diisi"],
        trim: true,
        },
        tahun: {
        type: Number,
        required: [true, "Tahun terbit wajib diisi"],
        },
        kategori: {
        type: String,
        required: [true, "Kategori wajib diisi"],
        enum: [
            "Fiksi",
            "Romansa",
            "Novel Remaja",
            "Pendidikan",
            "Teknologi",
            "Sejarah",
            "Lainnya",
        ],
        },
        stok: {
        type: Number,
        required: [true, "Stok wajib diisi"],
        min: 0,
        default: 0,
        },
        tersedia: {
        type: Number,
        required: [true, "Jumlah tersedia wajib diisi"],
        min: 0,
        default: 0,
        },
        cover: {
        type: String,
        default: "",
        },
    },
    {
        timestamps: true,
    }
    );

    // Validasi bahwa tersedia tidak boleh lebih dari stok
    BukuSchema.pre("save", function (next) {
    if (this.tersedia > this.stok) {
        next(new Error("Jumlah tersedia tidak boleh lebih dari stok"));
    }
    next();
    });

    const Buku = mongoose.models.Buku || mongoose.model("Buku", BukuSchema);

    export default Buku;
