import { Onest } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import FloatingWidget from "./components/FloatingWidget";

const onest = Onest({
  variable: "--font-onest",
  subsets: ["latin"],
});

export const metadata = {
  title: "Remote - a SaaS template for Framer",
  description: "a SaaS template for Framer",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${onest.variable} antialiased bg-dots-light`}
      >
        <Navbar />
        {children}
        <FloatingWidget />
      </body>
    </html>
  );
}
