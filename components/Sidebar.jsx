"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { FaGithub, FaLinkedin, FaFacebook, FaDiscord } from "react-icons/fa6"; 
import { FiHome, FiFolder, FiTool, FiUser, FiMail } from "react-icons/fi";

const links = [
  { href: "/", label: "Home", Icon: FiHome },
  { href: "/projects", label: "Projects", Icon: FiFolder },
  { href: "/services", label: "Services", Icon: FiTool },
  { href: "/about", label: "About", Icon: FiUser },
  { href: "/contact", label: "Contact", Icon: FiMail },
];

const social =
  "flex h-9 w-9 items-center justify-center rounded-full bg-white text-xs font-bold shadow-sm transition hover:-translate-y-0.5 hover:text-orange-500 dark:bg-white/10";

export default function Sidebar() {
  const pathname = usePathname();
  const [dark, setDark] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch (e) {}
  };

  const renderLinks = (onClick) => (
    <nav className="space-y-1">
      {links.map((l) => (
        <Link
          key={l.href}
          href={l.href}
          onClick={onClick}
          className={`flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm transition ${
            pathname === l.href
              ? "bg-white font-semibold shadow-sm dark:bg-white/10"
              : "hover:bg-white/60 dark:hover:bg-white/5"
          }`}
        >
          <l.Icon className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
          {l.label}
        </Link>
      ))}
    </nav>
  );

  return (
    <>
      {/* DESKTOP SIDEBAR */}
      <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:flex lg:w-72 lg:flex-col lg:gap-6 lg:p-8">
        <div className="text-center">
          <div className="mx-auto h-28 w-28 overflow-hidden rounded-3xl shadow-lg ring-4 ring-white/70 dark:ring-white/10">
            <Image
              src="/profile.jpg"
              alt="Keanu James Grecia, Developer"
              width={224}
              height={224}
              className="h-full w-full object-cover"
            />
          </div>
          <h2 className="mt-4 text-lg font-bold">Keanu James Grecia</h2>
          <p className="text-xs text-stone-500">@keanu1234567</p>
          <div className="mt-4 flex justify-center gap-2">
                <a
                  href="https://github.com/keanu1234567"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className={social}
                >
                  <FaGithub size={18} />
                </a>
                <a
                  href="https://www.linkedin.com/in/keanu-james-grecia-700347404/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className={social}
                >
                  <FaLinkedin size={18} />
                </a>
                <a
                  href="https://www.facebook.com/kean.grecia.1"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className={social}
                >
                  <FaFacebook size={18} />
                </a>
                <a
                  href="https://discord.gg/xejFPwcshT"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Discord"
                  className={social}
                >
                  <FaDiscord size={18} />
                </a>
                <button
                  type="button"
                  onClick={toggleTheme}
                  aria-label="Toggle dark and light mode"
                  className={social}
                >
                  {dark ? "☀️" : "🌙"}
                </button>
              </div>
        </div>
        <hr className="border-stone-300 dark:border-white/10" />
        {renderLinks()}
      </aside>

      {/* MOBILE TOP BAR */}
      <header className="sticky top-0 z-50 border-b border-black/5 bg-[#F4F4ED]/85 backdrop-blur lg:hidden dark:border-white/10 dark:bg-stone-950/85">
        <div className="flex items-center justify-between px-4 py-3">
          <Link href="/" className="flex items-center gap-3 font-bold">
              <span className="h-9 w-9 overflow-hidden rounded-full ring-2 ring-orange-500/60">
                <Image
                  src="/profile.jpg"
                  alt="Keanu James Grecia, Developer"
                  width={72}
                  height={72}
                  className="h-full w-full object-cover"
                />
              </span>
              Keanu James Grecia
            </Link>
          <div className="flex gap-2">
            <button type="button" onClick={toggleTheme} aria-label="Toggle dark and light mode" className={social}>
              {dark ? "☀️" : "🌙"}
            </button>
            <button type="button" onClick={() => setOpen(!open)} aria-label="Open menu" className={social}>
              {open ? "✕" : "☰"}
            </button>
          </div>
        </div>
        {open && <div className="px-4 pb-4">{renderLinks(() => setOpen(false))}</div>}
      </header>
    </>
  );
}