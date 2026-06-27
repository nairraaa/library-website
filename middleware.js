import { NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";

export async function middleware(req) {
  const { pathname } = req.nextUrl; //pathname = alamat halaman yang mau dikunjungi Contoh: /login, /admin, / (home)

  if (
    pathname.startsWith("/api/auth") || //API login/logout (gak perlu dicek lagi)
    pathname.startsWith("/images") ||
    pathname.startsWith("/_next") || // File Next.js internal
    pathname.startsWith("/favicon.ico") // logo di tab browser
  ) {
    return NextResponse.next();
  }

  const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });

  // Tidak boleh akses login/register jika sudah login
  if (token && (pathname === "/login" || pathname === "/register")) {
    if (token.role === "admin") {
      return NextResponse.redirect(new URL("/admin", req.url));
    }
    return NextResponse.redirect(new URL("/", req.url));
  }

  const publicPaths = ["/login", "/register"];
  const isPublic = publicPaths.includes(pathname);

  if (!token && !isPublic) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  if (pathname.startsWith("/admin") && token?.role !== "admin") {
    return NextResponse.redirect(new URL("/", req.url)); //Kalau mau ke `/admin` tapi **bukan admin** → **Ditolak!** → Redirect ke /
  }

  return NextResponse.next(); //Kalau semua aturan udah oke → Silakan masuk!
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};

// **🔍 Penjelasan:**
//- `publicPaths` = Daftar halaman yang **boleh diakses tanpa login**
//- Kalau **belum login** DAN mau ke halaman **bukan public** → **Suruh login dulu**

//**Contoh:**
//User (belum login): "Aku mau ke /admin"
//Satpam: "Eh, login dulu dong! Gak bisa masuk!"
//→ Redirect ke /login