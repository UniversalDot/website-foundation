import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const NAV_LINKS = [
  { id: "about", label: "About" },
  // { id: "experience", label: "Experience" },
  // { id: "blog", label: "Blog" },
  { id: "projects", label: "Projects" },
  { id: "pricing", label: "Pricing" },
  { id: "contact", label: "Contact" },
];

const Navbar = () => {
  const { pathname, hash, key } = useLocation();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash, key]);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-black/70 backdrop-blur-2xl"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center flex-wrap justify-between gap-y-3 px-6 py-4 md:px-12">
        <Link
          to="/"
          className="text-sm font-semibold tracking-tight text-apple-text transition-opacity hover:opacity-70"
        >
          UNIVERSALDOT
        </Link>

        <div className="order-last flex w-full items-center justify-between md:order-none md:w-auto md:gap-8">
          {NAV_LINKS.map(({ id, label }) => (
            <Link
              key={id}
              to={id === "pricing" ? "/pricing" : "/#" + id}
              aria-current={id === "pricing" && pathname === "/pricing" ? "page" : undefined}
              className="text-xs font-medium aria-[current=page]:text-white text-apple-muted transition-colors hover:text-apple-text"
            >
              {label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-5 text-base text-apple-muted">
          <a
            href="https://www.linkedin.com/company/universaldot/"
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-apple-text"
            aria-label="LinkedIn"
          >
            <FaLinkedin />
          </a>
          <a
            href="https://github.com/UniversalDot"
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-apple-text"
            aria-label="GitHub"
          >
            <FaGithub />
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
