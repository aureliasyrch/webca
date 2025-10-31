"use client";

import Navbar from "../components/Navbar";
import { motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function RegisterPage() {
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);

  const handleTopicClick = (topic: string) => {
    setSelectedTopic(topic === selectedTopic ? null : topic);
  };

  return (
    <>
      <Navbar />

      <main className="flex items-center justify-center min-h-[calc(100vh-70px)] w-full relative z-10 p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="w-full max-w-2xl bg-black border-2 border-pixel-medium-pink 
                     p-8 sm:p-12 shadow-pixel-glow 
                     animate-pulse-glow"
        >
          {/* Judul "REGISTER" */}
          <motion.h1
            variants={itemVariants}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-center text-4xl font-pixel pixel-text-glow mb-10"
          >
            REGISTER
          </motion.h1>

          {/* Form */}
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
              {/* Name */}
              <motion.div
                variants={itemVariants}
                initial="hidden"
                animate="visible"
                transition={{ duration: 0.5, delay: 0.3 }}
                className="space-y-2"
              >
                <label
                  htmlFor="name"
                  className="text-sm font-pixel text-pixel-light-pink"
                >
                  NAME :
                </label>
                <input
                  type="text"
                  id="name"
                  placeholder="ENTER NAME..."
                  className="w-full p-3 bg-black/50 border-2 border-pixel-dark-pink 
                             font-pixel text-sm text-white placeholder:text-gray-500
                             focus:border-pixel-light-pink focus:outline-none focus:ring-1 
                             focus:ring-pixel-light-pink transition-all duration-200"
                />
              </motion.div>

              {/* Faculty */}
              <motion.div
                variants={itemVariants}
                initial="hidden"
                animate="visible"
                transition={{ duration: 0.5, delay: 0.4 }}
                className="space-y-2"
              >
                <label
                  htmlFor="faculty"
                  className="text-sm font-pixel text-pixel-light-pink"
                >
                  FACULTY :
                </label>
                <input
                  type="text"
                  id="faculty"
                  placeholder="ENTER FACULTY..."
                  className="w-full p-3 bg-black/50 border-2 border-pixel-dark-pink 
                             font-pixel text-sm text-white placeholder:text-gray-500
                             focus:border-pixel-light-pink focus:outline-none focus:ring-1 
                             focus:ring-pixel-light-pink transition-all duration-200"
                />
              </motion.div>

              {/* NIM */}
              <motion.div
                variants={itemVariants}
                initial="hidden"
                animate="visible"
                transition={{ duration: 0.5, delay: 0.5 }}
                className="space-y-2"
              >
                <label
                  htmlFor="nim"
                  className="text-sm font-pixel text-pixel-light-pink"
                >
                  NIM :
                </label>
                <input
                  type="text"
                  id="nim"
                  placeholder="ENTER NIM..."
                  className="w-full p-3 bg-black/50 border-2 border-pixel-dark-pink 
                             font-pixel text-sm text-white placeholder:text-gray-500
                             focus:border-pixel-light-pink focus:outline-none focus:ring-1 
                             focus:ring-pixel-light-pink transition-all duration-200"
                />
              </motion.div>

              {/* Major */}
              <motion.div
                variants={itemVariants}
                initial="hidden"
                animate="visible"
                transition={{ duration: 0.5, delay: 0.6 }}
                className="space-y-2"
              >
                <label
                  htmlFor="major"
                  className="text-sm font-pixel text-pixel-light-pink"
                >
                  MAJOR :
                </label>
                <input
                  type="text"
                  id="major"
                  placeholder="ENTER MAJOR..."
                  className="w-full p-3 bg-black/50 border-2 border-pixel-dark-pink 
                             font-pixel text-sm text-white placeholder:text-gray-500
                             focus:border-pixel-light-pink focus:outline-none focus:ring-1 
                             focus:ring-pixel-light-pink transition-all duration-200"
                />
              </motion.div>

              {/* Email */}
              <motion.div
                variants={itemVariants}
                initial="hidden"
                animate="visible"
                transition={{ duration: 0.5, delay: 0.7 }}
                className="space-y-2"
              >
                <label
                  htmlFor="email"
                  className="text-sm font-pixel text-pixel-light-pink"
                >
                  E-MAIL :
                </label>
                <input
                  type="email"
                  id="email"
                  placeholder="ENTER E-MAIL..."
                  className="w-full p-3 bg-black/50 border-2 border-pixel-dark-pink 
                             font-pixel text-sm text-white placeholder:text-gray-500
                             focus:border-pixel-light-pink focus:outline-none focus:ring-1 
                             focus:ring-pixel-light-pink transition-all duration-200"
                />
              </motion.div>

              {/* Classname */}
              <motion.div
                variants={itemVariants}
                initial="hidden"
                animate="visible"
                transition={{ duration: 0.5, delay: 0.8 }}
                className="space-y-2"
              >
                <label
                  htmlFor="classname"
                  className="text-sm font-pixel text-pixel-light-pink"
                >
                  CLASSNAME :
                </label>
                <input
                  type="text"
                  id="classname"
                  placeholder="ENTER CLASSNAME..."
                  className="w-full p-3 bg-black/50 border-2 border-pixel-dark-pink 
                             font-pixel text-sm text-white placeholder:text-gray-500
                             focus:border-pixel-light-pink focus:outline-none focus:ring-1 
                             focus:ring-pixel-light-pink transition-all duration-200"
                />
              </motion.div>

              {/* Phone */}
              <motion.div
                variants={itemVariants}
                initial="hidden"
                animate="visible"
                transition={{ duration: 0.5, delay: 0.9 }}
                className="space-y-2"
              >
                <label
                  htmlFor="phone"
                  className="text-sm font-pixel text-pixel-light-pink"
                >
                  PHONE :
                </label>
                <input
                  type="tel" // Menggunakan type="tel"
                  id="phone"
                  placeholder="ENTER PHONE..."
                  className="w-full p-3 bg-black/50 border-2 border-pixel-dark-pink 
                             font-pixel text-sm text-white placeholder:text-gray-500
                             focus:border-pixel-light-pink focus:outline-none focus:ring-1 
                             focus:ring-pixel-light-pink transition-all duration-200"
                />
              </motion.div>

              {/* Year */}
              <motion.div
                variants={itemVariants}
                initial="hidden"
                animate="visible"
                transition={{ duration: 0.5, delay: 1.0 }}
                className="space-y-2"
              >
                <label
                  htmlFor="year"
                  className="text-sm font-pixel text-pixel-light-pink"
                >
                  YEAR :
                </label>
                <input
                  type="text" // Bisa juga type="number"
                  id="year"
                  placeholder="ENTER YEAR..."
                  className="w-full p-3 bg-black/50 border-2 border-pixel-dark-pink 
                             font-pixel text-sm text-white placeholder:text-gray-500
                             focus:border-pixel-light-pink focus:outline-none focus:ring-1 
                             focus:ring-pixel-light-pink transition-all duration-200"
                />
              </motion.div>

              {/* Gender */}
              <motion.div
                variants={itemVariants}
                initial="hidden"
                animate="visible"
                transition={{ duration: 0.5, delay: 1.1 }}
                className="space-y-2"
              >
                <label
                  htmlFor="gender"
                  className="text-sm font-pixel text-pixel-light-pink"
                >
                  GENDER :
                </label>
                <input
                  type="text"
                  id="gender"
                  placeholder="ENTER GENDER..."
                  className="w-full p-3 bg-black/50 border-2 border-pixel-dark-pink 
                             font-pixel text-sm text-white placeholder:text-gray-500
                             focus:border-pixel-light-pink focus:outline-none focus:ring-1 
                             focus:ring-pixel-light-pink transition-all duration-200"
                />
              </motion.div>

              {/* Document */}
              <motion.div
                variants={itemVariants}
                initial="hidden"
                animate="visible"
                transition={{ duration: 0.5, delay: 1.2 }}
                className="space-y-2"
              >
                <label
                  htmlFor="document"
                  className="text-sm font-pixel text-pixel-light-pink"
                >
                  DOCUMENT :
                </label>
                <input
                  type="file" // Input untuk upload file
                  id="document"
                  className="w-full p-3 bg-black/50 border-2 border-pixel-dark-pink 
                             font-pixel text-sm text-white placeholder:text-gray-500
                             focus:border-pixel-light-pink focus:outline-none focus:ring-1 
                             focus:ring-pixel-light-pink transition-all duration-200
                             file:mr-4 file:py-2 file:px-4
                             file:rounded-full file:border-0
                             file:text-sm file:font-semibold
                             file:bg-pixel-dark-blue file:text-white
                             hover:file:bg-pixel-medium-pink hover:file:text-black"
                />
                <span className="text-xs text-gray-500">
                  (Max 2MB, PDF/JPG)
                </span>
              </motion.div>
            </div>

            {/* Topic Request */}
            <motion.div
              variants={itemVariants}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.5, delay: 1.3 }}
              className="space-y-2 pt-4"
            >
              <label className="text-sm font-pixel text-pixel-light-pink">
                TOPIC REQUEST :
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {["WEBDEV", "IOT", "ML", "NETSEC"].map((topic) => (
                  <button
                    key={topic}
                    type="button"
                    onClick={() => handleTopicClick(topic)}
                    className={`
                      px-4 py-2 text-sm font-pixel border-2 
                      ${
                        selectedTopic === topic
                          ? "bg-pixel-medium-pink text-black border-black shadow-pixel-sm"
                          : "bg-black/50 text-white border-pixel-dark-pink hover:bg-pixel-dark-pink hover:text-white"
                      }
                      transition-all duration-200 active:translate-y-0.5 active:shadow-none
                    `}
                  >
                    {topic}
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Tombol "CONNECT" */}
            <motion.div
              variants={itemVariants}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.5, delay: 1.5 }}
              className="pt-6"
            >
              <button
                type="submit"
                className="w-full py-3 font-pixel text-lg text-white
                           bg-gradient-to-r from-pixel-dark-blue to-pixel-medium-pink
                           hover:from-pixel-medium-pink hover:to-pixel-dark-blue
                           transition-all duration-300 ease-in-out
                           active:shadow-inner active:translate-y-0.5"
              >
                CONNECT
              </button>
            </motion.div>

            {/* Link ke halaman Login (untuk navigasi) */}
            <motion.p
              variants={itemVariants}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.5, delay: 1.6 }}
              className="text-center text-xs text-gray-400 pt-4"
            >
              ALREADY HAVE AN ACCOUNT?{" "}
              <Link
                href="/login"
                className="text-pixel-light-pink hover:underline"
              >
                LOGIN
              </Link>
            </motion.p>
          </form>
        </motion.div>
      </main>
    </>
  );
}
