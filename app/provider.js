// app/provider.js
"use client";

import { SessionProvider } from "next-auth/react";

export function Providers({ children }) {
  return (
    <SessionProvider
      basePath="/api/auth"
      refetchInterval={5 * 60}
      refetchOnWindowFocus={true}
    >
      {children}
    </SessionProvider>
  );
}
// Saya sudah implementasi SessionProvider di file app/provider.js dengan nama Providers, kemudian dibungkus
//di app/layout.js. Jadi semua halaman otomatis bisa akses session user tanpa perlu import SessionProvider lagi di
// setiap halaman. SessionWrapper di components itu duplikat jadi saya hapus