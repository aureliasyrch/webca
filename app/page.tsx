"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import Navbar from "./components/Navbar";

const title = "Welcome To Cyber Academy".split("");
const subtitle = "ARE YOU READY?, IT'S TIME TO SET A NEW HIGH SCORE!".split("");

export default function Home() {
  return (
    <>
      <Navbar />

      <main className="flex items-center justify-center relative z-10 h-[calc(100vh-140px)] text-center px-4">
        <div>
          <h1
            className="text-white pixel-text-glow mb-8 
                         text-4xl sm:text-5xl md:text-7xl leading-tight"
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

          <p
            className="text-pixel-light-pink text-xs sm:text-sm md:text-base mb-12 
                         font-bold tracking-wider"
          >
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

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.5,
              delay: title.length * 0.05 + subtitle.length * 0.03 + 0.5,
            }}
          >
            <Link
              href="/register"
              className="inline-block px-12 py-4 border-4 border-pixel-medium-pink text-white 
                         hover:bg-pixel-medium-pink hover:text-black transition-all duration-300 
                         font-bold text-sm shadow-pixel-glow" // shadow-pixel-glow dari tailwind.config.ts
            >
              Register
            </Link>
          </motion.div>
        </div>
      </main>
    </>
  );
}
