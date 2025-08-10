import type { Metadata } from "next";
import localFont from "next/font/local";
import { Inter } from "next/font/google";
import "./globals.css";
import { ToastProvider } from "../components/Toast";
import AuthProvider from "../context/AuthContext";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
});
const inter = Inter({
  weight: ["100", "200", "400", "500", "700", "800", "900"],
  subsets: ["latin"],
  fallback: ["geistSans"],
});
export const metadata: Metadata = {
  title: "Morphskill – Empowering Talent and Opportunity",
  description:
    "Morphskill is a dynamic platform connecting talented individuals with meaningful job opportunities. Discover jobs, connect with employers, and grow your career.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className}`}>
        <AuthProvider>
          <ToastProvider>{children}</ToastProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
