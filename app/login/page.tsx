"use client";

import Navbar from "../components/Navbar";
import { motion } from "framer-motion";
import Link from "next/link";

const formVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function LoginPage() {
  return (
    <>
      <Navbar />

      <main className="flex items-center justify-center h-[calc(100vh-140px)] w-full relative z-10 px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="w-full max-w-md bg-black border-2 border-pixel-medium-pink 
                     p-8 sm:p-12 shadow-pixel-glow 
                     animate-pulse-glow"
        >
          <motion.h1
            variants={formVariants}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-center text-4xl font-pixel pixel-text-glow mb-10"
          >
            LOGIN
          </motion.h1>

          <form className="space-y-6">
            <motion.div
              variants={formVariants}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.5, delay: 0.4 }}
              className="space-y-2"
            >
              <label
                htmlFor="username"
                className="text-sm font-pixel text-pixel-light-pink"
              >
                USERNAME :
              </label>
              <input
                type="text"
                id="username"
                placeholder="ENTER USERNAME..."
                className="w-full p-3 bg-black/50 border-2 border-pixel-dark-pink 
                           font-pixel text-sm text-white placeholder:text-gray-500
                           focus:border-pixel-light-pink focus:outline-none focus:ring-1 
                           focus:ring-pixel-light-pink transition-all duration-200"
              />
            </motion.div>

            <motion.div
              variants={formVariants}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.5, delay: 0.6 }}
              className="space-y-2"
            >
              <label
                htmlFor="password"
                className="text-sm font-pixel text-pixel-light-pink"
              >
                PASSWORD :
              </label>
              <input
                type="password"
                id="password"
                placeholder="ENTER PASSWORD..."
                className="w-full p-3 bg-black/50 border-2 border-pixel-dark-pink 
                           font-pixel text-sm text-white placeholder:text-gray-500
                           focus:border-pixel-light-pink focus:outline-none focus:ring-1 
                           focus:ring-pixel-light-pink transition-all duration-200"
              />
            </motion.div>

            <motion.div
              variants={formVariants}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.5, delay: 0.8 }}
            >
              <button
                type="submit"
                className="w-full py-3 mt-4 font-pixel text-lg text-white
                           bg-gradient-to-r from-pixel-dark-blue to-pixel-medium-pink
                           hover:from-pixel-medium-pink hover:to-pixel-dark-blue
                           transition-all duration-300 ease-in-out
                           active:shadow-inner active:translate-y-0.5"
              >
                CONNECT
              </button>
            </motion.div>

            <motion.p
              variants={formVariants}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.5, delay: 1.0 }}
              className="text-center text-xs text-gray-400 pt-4"
            >
              DON&apos;T HAVE AN ACCOUNT?{" "}
              <Link
                href="/register"
                className="text-pixel-light-pink hover:underline"
              >
                REGISTER
              </Link>
            </motion.p>
          </form>
        </motion.div>
      </main>
    </>
  );
}
