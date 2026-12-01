import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiCheck, FiCopy } from "react-icons/fi";
import { CONTACT } from "../constants";
import { fadeUp, inView, stagger } from "../constants/motion";

// Clipboard API needs a secure context; fall back to a hidden textarea otherwise
const copyText = async (text) => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const el = document.createElement("textarea");
    el.value = text;
    el.setAttribute("readonly", "");
    el.style.position = "fixed";
    el.style.opacity = "0";
    document.body.appendChild(el);
    el.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(el);
    return ok;
  }
};

const Contact = () => {
  const [copied, setCopied] = useState(false);
  const timer = useRef();

  useEffect(() => () => clearTimeout(timer.current), []);

  const handleCopy = async () => {
    if (!(await copyText(CONTACT.email))) return;
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="contact"
      className="border-b border-neutral-200 pb-20 dark:border-neutral-900"
    >
      <motion.h2
        variants={fadeUp}
        {...inView}
        className="my-10 text-center text-4xl font-medium"
      >
        Contact Me
      </motion.h2>
      <motion.div variants={stagger(0.15)} {...inView} className="flex flex-col items-center">
        <motion.button
          variants={fadeUp}
          type="button"
          onClick={handleCopy}
          aria-label={`Copy email address ${CONTACT.email}`}
          className="group relative inline-flex items-center gap-3 rounded-full border border-neutral-300 px-5 py-2.5 transition-colors hover:border-sky-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 dark:border-neutral-700"
        >
          <span>{CONTACT.email}</span>
          <span
            className={`transition-colors ${
              copied ? "text-sky-600" : "text-neutral-400 group-hover:text-sky-600"
            }`}
            aria-hidden="true"
          >
            {copied ? <FiCheck /> : <FiCopy />}
          </span>

          {/* Confirmation sits below the button so the layout never shifts */}
          <AnimatePresence>
            {copied && (
              <motion.span
                initial={{ opacity: 0, y: -4, x: "-50%" }}
                animate={{ opacity: 1, y: 0, x: "-50%" }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="absolute left-1/2 top-full mt-2 whitespace-nowrap text-xs text-neutral-500 dark:text-neutral-400"
                aria-hidden="true"
              >
                Copied to clipboard
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>

        {/* Announce the result to screen readers */}
        <span className="sr-only" aria-live="polite">
          {copied ? "Email address copied to clipboard" : ""}
        </span>
      </motion.div>
    </section>
  );
};

export default Contact;
