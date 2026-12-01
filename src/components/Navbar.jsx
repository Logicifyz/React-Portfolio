import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FaLinkedin, FaGithub, FaInstagram } from "react-icons/fa";
import { FiMoon, FiSun } from "react-icons/fi";
import logo from "../assets/CaligraphyLogo2.png";
import { useTheme } from "../hooks/useTheme";

const SOCIALS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/zhi-yang-wee-5143a7273/", Icon: FaLinkedin },
  { label: "GitHub", href: "https://github.com/Logicifyz", Icon: FaGithub },
  { label: "Instagram", href: "https://www.instagram.com/zhvyxng_/", Icon: FaInstagram },
];

const Navbar = () => {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`sticky top-0 z-50 mb-20 border-b transition-colors duration-300 ${
        scrolled
          ? "border-neutral-200/70 bg-white/70 backdrop-blur-md dark:border-neutral-800/70 dark:bg-black/60"
          : "border-transparent"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between px-8 py-4">
        <a href="#" aria-label="Back to top" className="rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600">
          {/* Logo artwork is white; invert it for light mode */}
          <img
            className={`w-20 origin-left select-none invert transition-transform duration-300 dark:invert-0 ${
              scrolled ? "scale-75" : ""
            }`}
            src={logo}
            alt=""
            draggable={false}
          />
        </a>

        <div className="flex items-center gap-4 text-2xl">
          {SOCIALS.map(({ label, href, Icon }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              target="_blank"
              rel="noreferrer"
              className="rounded transition-colors hover:text-sky-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
            >
              <Icon />
            </a>
          ))}

          <span className="h-6 w-px bg-neutral-300 dark:bg-neutral-700" aria-hidden="true" />

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            className="relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-full text-xl transition-colors hover:bg-neutral-900/5 dark:hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={theme}
                initial={{ y: -20, opacity: 0, rotate: -90 }}
                animate={{ y: 0, opacity: 1, rotate: 0 }}
                exit={{ y: 20, opacity: 0, rotate: 90 }}
                transition={{ duration: 0.2 }}
              >
                {theme === "dark" ? <FiSun /> : <FiMoon />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
