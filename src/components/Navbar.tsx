import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About Us", href: "#about" },
  { name: "Products", href: "#products" },
  { name: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "auto";
  }, [open]);

  return (
    <>
      {/* HEADER */}
      <header className="fixed top-6 left-0 right-0 z-50">
        <div className="max-w-6xl mx-auto px-4">
          <nav className="flex items-center justify-between bg-primary text-white px-4 py-3 rounded-full shadow-lg backdrop-blur-xl">

            {/* LOGO */}
            <a href="#home" className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white rounded-full overflow-hidden flex items-center justify-center">
                <img
                  src="/nico-logo.png"
                  alt="Nico Bio"
                  className="w-full h-full object-contain p-1"
                />
              </div>
            </a>

            {/* DESKTOP LINKS */}
            <ul className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <li key={link.name} className="relative group overflow-hidden">
                  <a
                    href={link.href}
                    className="block text-sm font-semibold"
                  >
                    <span className="block transition-transform duration-300 group-hover:-translate-y-full">
                      {link.name}
                    </span>
                    <span className="absolute inset-0 translate-y-full transition-transform duration-300 group-hover:translate-y-0">
                      {link.name}
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            {/* RIGHT BUTTONS */}
            <div className="flex items-center gap-2">
              <button
                className="hidden md:block bg-white text-primary px-4 py-2 rounded-full text-sm font-semibold"
              >
                Get in Touch
              </button>

              {/* MOBILE TOGGLE */}
              <button
                onClick={() => setOpen(!open)}
                className="md:hidden w-9 h-9 grid place-items-center"
              >
                {open ? <X /> : <Menu />}
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-primary/95 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col items-center justify-center h-full gap-8 text-white text-2xl font-semibold">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setOpen(false)}
                >
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
