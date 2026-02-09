import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Lina Boujemaa — Software Engineer",
  description: "Portfolio of Lina Boujemaa — Software Engineer (Cloud, CI/CD, Kubernetes, Frontend).",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-white text-neutral-900 dark:bg-black dark:text-white">
        <Navbar />
        <main className="mx-auto max-w-5xl px-4 py-10">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
