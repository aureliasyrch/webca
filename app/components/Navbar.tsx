import Link from "next/link";

export default function Navbar() {
  return (
    <div className="w-full z-20 relative p-4">
      <div className="max-w-7xl mx-auto bg-pixel-dark-pink p-1.5">
        <header className="bg-pixel-medium-pink p-3 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-4 flex-shrink-0">
            <div className="w-10 h-10 bg-white flex items-center justify-center">
              <span className="text-pixel-medium-pink text-lg font-bold">
                CA
              </span>
            </div>
          </Link>

          <div className="md:hidden">
            <button className="text-white text-3xl" aria-label="Menu">
              ☰
            </button>
          </div>

          <nav className="hidden md:flex items-center gap-4 lg:gap-6 text-sm">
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

          <Link
            href="/login"
            className="hidden md:block px-6 py-2 border-2 border-black bg-white text-black 
                       hover:bg-black hover:text-white transition-all text-sm font-bold
                       shadow-pixel-sm active:shadow-none active:translate-x-[4px] active:translate-y-[4px]"
          >
            Login
          </Link>
        </header>
      </div>
    </div>
  );
}
