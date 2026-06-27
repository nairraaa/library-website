import { Providers } from "./provider";
import "./globals.css";

export const metadata = {
  title: "Nai's Library",
  description: "Perpustakaan Digital SMK Taruna Bhakti Depok",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
