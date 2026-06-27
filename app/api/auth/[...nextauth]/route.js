import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import pool from "@/lib/database";

export const authOptions = {
  providers: [
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" }, //“orang boleh masuk pakai email dan password.”
      },
      async authorize(credentials) { //bawaan NextAuth, Namanya memang harus authorize, parameternya credentials.
        if (!credentials?.email || !credentials?.password) return null; //Cek apakah email & password diisi

        try {
          const [rows] = await pool.execute( //pool itu adalah koneksi dri database
            "SELECT id, username, nama, email, password, role, status FROM users WHERE email = ? AND status = 'aktif' LIMIT 1",
            [credentials.email]
          );

          if (rows.length === 0) return null;

          const user = rows[0];

          // Cek password dengan bcryptjs membandingkann dengan password yg ada di database
          const isValid = await bcrypt.compare( //Bycrpt Tujuannya ngecocokin password.
            credentials.password,
            user.password
          );
          if (!isValid) return null;

          // Return data user yang dibutuhkan
          return {
            id: user.id,
            email: user.email,
            name: user.nama,
            username: user.username,
            role: user.role,
            status: user.status,
          };
        } catch (error) {
          console.error("Error login:", error);
          return null;
        }
      },
    }),
  ],

  callbacks: {
    async jwt({ token, user }) { //JSON Web Token Artinya: "Surat identitas digital berisi data user, supaya user tidak harus login tiap buka halaman, supaya server tau siapa yang sedang akses API, supaya role (admin/siswa) bisa dicek, supaya halaman admin bisa dilindungi//
      if (user) {
        token.id = user.id;
        token.role = user.role;
        token.username = user.username;
      }
      return token;
    },
    async session({ session, token }) { //data token tadi ditempel ke session, jadi user bisa dipake di halaman frontend.
      if (token) {
        session.user.id = token.id;
        session.user.role = token.role;
        session.user.username = token.username;
      }
      return session;
    },
  },

  pages: {
    signIn: "/login", //jikalau blm login hrs ke halaman login dlu
  },
  secret: process.env.NEXTAUTH_SECRET, //untuk mengenskipsi password
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST }; //login bisa dibuka lewat GET atau POST”, tapi yang jalani semua logicnya itu si NextAuth.

// callbacks (jwt & session) 
// Ini juga bukan kode AI, ini standar NextAuth.