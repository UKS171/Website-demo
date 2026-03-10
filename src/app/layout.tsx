import type { Metadata } from "next";
import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { ThemeProvider } from "../components/providers/ThemeProvider";
import { ToastProvider } from "../components/providers/ToastProvider";
import { AuthProvider } from "../context/AuthContext";

export const metadata: Metadata = {
  title: "Kalsoom Saeed | Web Developer & AI Enthusiast",
  description: "Building the Future with Code & AI - Web Developer | AI Enthusiast | Digital Creator",
  keywords: ["web development", "AI", "React", "Next.js", "portfolio", "Kalsoom Saeed"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen flex flex-col">
        <ThemeProvider>
          <AuthProvider>
            <ToastProvider>
              <Header />
              <main className="flex-1">{children}</main>
              <Footer />
            </ToastProvider>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
