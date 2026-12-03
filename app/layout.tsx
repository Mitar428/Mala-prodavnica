import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Mala prodavnica",
  description: "Školski projekat sa DummyJSON API-jem",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="sr"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <body>
        <header className="zaglavlje">
          <div className="sadrzaj zaglavlje-red">
            <Link href="/" className="logo">
              Mala<span>prodavnica</span>
            </Link>
            <span className="mala-napomena">Test podaci iz DummyJSON</span>
          </div>
        </header>
        {children}
        <footer className="podnozje">
          Školski projekat. Ovo nije prava prodavnica.
        </footer>
      </body>
    </html>
  );
}