import Link from "next/link";
import React, { useCallback, useEffect, useState } from "react";
import Logo from "./Logo";
import { useRouter } from "next/router";
import {
  GithubIcon,
  LinkedInIcon,
  MoonIcon,
  FacebookIcon,
  SunIcon,
  TwitterIcon,
} from "./Icons";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useThemeSwitch } from "./Hooks/useThemeSwitch";
import urls from "../custom/urls";

const NAV_LINKS = [
  { href: "/", title: "Home" },
  { href: "/about", title: "About" },
];

const SOCIAL_LINKS = [
  { href: urls.twitter, label: "Twitter", Icon: TwitterIcon },
  { href: urls.github, label: "GitHub", Icon: GithubIcon },
  { href: urls.linkedin, label: "LinkedIn", Icon: LinkedInIcon },
  { href: urls.facebook, label: "Facebook", Icon: FacebookIcon },
];

const Underline = ({ active }) => (
  <span
    aria-hidden="true"
    className={`absolute left-0 -bottom-0.5 h-px bg-current transition-[width] duration-300 ease-out
      group-hover:w-full ${active ? "w-full" : "w-0"}`}
  />
);

const NavLink = ({ href, title, className = "", onClick, autoFocus }) => {
  const router = useRouter();
  const active = router.asPath === href;

  return (
    <Link
      href={href}
      onClick={onClick}
      autoFocus={autoFocus}
      aria-current={active ? "page" : undefined}
      className={`group relative rounded-sm ${className}`}
    >
      {title}
      <Underline active={active} />
    </Link>
  );
};

const SocialLinks = ({ itemClassName, iconClassName = "w-6" }) => {
  const prefersReducedMotion = useReducedMotion();

  return SOCIAL_LINKS.map(({ href, label, Icon }) => (
    <motion.a
      key={label}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Visit my ${label} profile`}
      className={`flex items-center justify-center rounded-full transition-colors ${itemClassName}`}
      whileHover={prefersReducedMotion ? undefined : { y: -2 }}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.9 }}
    >
      <Icon className={iconClassName} aria-hidden="true" />
    </motion.a>
  ));
};

const ThemeToggle = ({ mode, setMode, className = "" }) => {
  const isLight = mode === "light";

  return (
    <button
      type="button"
      onClick={() => setMode(isLight ? "dark" : "light")}
      aria-label={isLight ? "Switch to dark theme" : "Switch to light theme"}
      className={`flex items-center justify-center rounded-full transition-colors duration-200
        ${isLight ? "bg-dark text-light" : "bg-light text-dark"} ${className}`}
    >
      {isLight ? (
        <SunIcon className="fill-dark" aria-hidden="true" />
      ) : (
        <MoonIcon className="fill-dark" aria-hidden="true" />
      )}
    </button>
  );
};

const Navbar = () => {
  const [mode, setMode] = useThemeSwitch();
  const [isOpen, setIsOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const close = useCallback(() => setIsOpen(false), []);

  // Close on Escape and stop the page scrolling behind the open menu.
  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (e) => {
      if (e.key === "Escape") close();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, close]);

  return (
    <header
      className="relative z-10 flex w-full items-center justify-between px-32 py-8 font-medium
        dark:text-light lg:px-16 md:px-12 sm:px-8"
    >
      <button
        type="button"
        className="relative z-50 hidden min-h-[44px] min-w-[44px] flex-col items-center justify-center
          rounded-lg p-2 transition-colors hover:bg-dark/10 dark:hover:bg-light/10 lg:flex"
        aria-controls="mobile-menu"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((open) => !open)}
      >
        <span className="sr-only">{isOpen ? "Close main menu" : "Open main menu"}</span>
        <span className={`block h-0.5 w-6 rounded-xs bg-dark transition-all duration-300 ease-out dark:bg-light ${isOpen ? "translate-y-1 rotate-45" : "-translate-y-0.5"}`} />
        <span className={`my-0.5 block h-0.5 w-6 rounded-xs bg-dark transition-all duration-300 ease-out dark:bg-light ${isOpen ? "opacity-0" : "opacity-100"}`} />
        <span className={`block h-0.5 w-6 rounded-xs bg-dark transition-all duration-300 ease-out dark:bg-light ${isOpen ? "-translate-y-1 -rotate-45" : "translate-y-0.5"}`} />
      </button>

      <div className="flex w-full items-center justify-between lg:hidden">
        <nav aria-label="Main" className="flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <NavLink key={link.href} {...link} className="py-2" />
          ))}
        </nav>
        <nav aria-label="Social" className="flex items-center gap-1">
          <SocialLinks itemClassName="h-10 w-10 hover:bg-dark/10 dark:hover:bg-light/10" />
          <ThemeToggle mode={mode} setMode={setMode} className="ml-2 h-8 w-8 p-1.5" />
        </nav>
      </div>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              key="backdrop"
              aria-hidden="true"
              onClick={close}
              className="fixed inset-0 z-40 bg-dark/40 backdrop-blur-xs"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
            />
            <motion.div
              key="menu"
              id="mobile-menu"
              className="fixed top-1/2 left-1/2 z-50 flex min-w-[70vw] flex-col items-center justify-between
                rounded-2xl bg-dark/90 py-24 text-light shadow-2xl backdrop-blur-md
                dark:bg-light/85 dark:text-dark sm:min-w-[90vw] sm:py-16"
              initial={{ scale: prefersReducedMotion ? 1 : 0.9, x: "-50%", y: "-50%", opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: prefersReducedMotion ? 1 : 0.95, opacity: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.2, ease: "easeOut" }}
            >
              <nav aria-label="Main" className="flex flex-col items-center gap-2">
                {NAV_LINKS.map((link, i) => (
                  <NavLink
                    key={link.href}
                    {...link}
                    onClick={close}
                    autoFocus={i === 0}
                    className="flex min-h-[44px] items-center px-4 text-2xl font-semibold"
                  />
                ))}
              </nav>
              <nav aria-label="Social" className="mt-8 flex items-center gap-2">
                <SocialLinks
                  itemClassName="h-11 w-11 hover:bg-light/15 dark:hover:bg-dark/15"
                  iconClassName="h-6 w-6"
                />
                <ThemeToggle
                  mode={mode}
                  setMode={setMode}
                  className="ml-2 h-10 w-10 p-2 ring-2 ring-light/40 dark:ring-dark/30"
                />
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <div className="absolute left-1/2 top-2 -translate-x-1/2">
        <Logo />
      </div>
    </header>
  );
};

export default Navbar;
