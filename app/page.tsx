"use client"; // <-- Wajib untuk animasi

import Link from "next/link";
import { motion } from "framer-motion";

// Pisah teks untuk animasi ketik
const title = "Welcome To Cyber Academy".split("");
const subtitle = "ARE YOU READY?, IT'S TIME TO SET A NEW HIGH SCORE!".split("");

export default function Home() {
  return (
    <>
      {/* ===== BAGIAN NAVBAR ===== */}
      <header className="relative z-20 bg-pixel-medium-pink border-b-4 border-pixel-dark-pink">
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
          {/* Logo Placeholder */}
          <Link href="/" className="flex items-center gap-4">
            <div className="w-10 h-10 bg-white flex items-center justify-center">
              <span className="text-pixel-medium-pink text-lg font-bold">
                CA
              </span>
            </div>
          </Link>

          {/* Link Navigasi (Sesuai Figma) */}
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <Link
              href="/"
              className="text-white hover:text-black transition-colors"
            >
              Home
            </Link>
            <Link
              href="#"
              className="text-white hover:text-black transition-colors"
            >
              About
            </Link>
            <Link
              href="#"
              className="text-white hover:text-black transition-colors"
            >
              Benefit
            </Link>
            <Link
              href="#"
              className="text-white hover:text-black transition-colors"
            >
              Course
            </Link>
            <Link
              href="#"
              className="text-white hover:text-black transition-colors"
            >
              Requirement
            </Link>
            <Link
              href="#"
              className="text-white hover:text-black transition-colors"
            >
              Medpart
            </Link>
          </nav>

          {/* Tombol Login (Sesuai Figma) */}
          <Link
            href="/login" // Kita akan buat halaman ini nanti
            className="px-6 py-2 border-2 border-black bg-white text-black 
                       hover:bg-black hover:text-white transition-all text-sm font-bold
                       shadow-pixel-sm active:shadow-none active:translate-x-[4px] active:translate-y-[4px]"
          >
            Login
          </Link>
        </div>
      </header>

      {/* ===== BAGIAN HERO SECTION ===== */}
      <main className="flex items-center justify-center relative z-10 h-[calc(100vh-80px)] text-center px-4">
        <div>
          {/* Judul (dengan animasi ketik) */}
          <h1
            className="text-white text-4xl sm:text-5xl md:text-7xl leading-tight mb-8"
            style={{ textShadow: "0 0 20px #E90064" }}
          >
            {title.map((char, index) => (
              <motion.span
                key={index}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.05, delay: index * 0.05 }}
              >
                {char === " " ? "\u00A0" : char}
              </motion.span>
            ))}
          </h1>

          {/* Subjudul (dengan animasi setelah judul) */}
          <p className="text-pixel-light-pink text-xs sm:text-sm md:text-base mb-12 font-bold tracking-wider">
            {subtitle.map((char, index) => (
              <motion.span
                key={index}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{
                  duration: 0.03,
                  delay: title.length * 0.05 + index * 0.03,
                }}
              >
                {char === " " ? "\u00A0" : char}
              </motion.span>
            ))}
          </p>

          {/* Tombol Register (dengan animasi fade-in) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.5,
              delay: title.length * 0.05 + subtitle.length * 0.03 + 0.5,
            }}
          >
            <Link
              href="/register" // Kita akan buat halaman ini nanti
              className="inline-block px-12 py-4 border-4 border-pixel-medium-pink text-white 
                         hover:bg-pixel-medium-pink hover:text-black transition-all duration-300 
                         font-bold text-sm shadow-pixel-glow"
            >
              Register
            </Link>
          </motion.div>
        </div>
      </main>
    </>
  );
}
