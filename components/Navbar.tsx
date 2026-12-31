"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/contacts", label: "Contatti" },
  { href: "/privacy-policy", label: "Privacy" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-4 py-4">
      {/* Main bar */}
      <div className="max-w-6xl mx-auto bg-slate-900/70 backdrop-blur-xl border border-white/[0.1] shadow-lg rounded-2xl px-6 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center group">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo-taskly.png"
            alt="Taskly"
            className="h-8 w-auto opacity-90 group-hover:opacity-100 transition-opacity"
          />
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                pathname === link.href
                  ? "bg-blue-500/20 text-blue-300 border border-blue-400/20"
                  : "text-slate-400 hover:text-slate-200 hover:bg-white/5"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden md:block">
          <a
            href="https://github.com/bale231/taskly"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold transition-all duration-200 hover:shadow-lg hover:shadow-blue-500/25"
          >
            GitHub
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          className="md:hidden relative w-7 h-7 text-slate-400 hover:text-white cursor-pointer"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Chiudi menu" : "Apri menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
        >
          <Menu
            className={`absolute inset-1 w-5 h-5 transition-[opacity,rotate,scale] duration-300 ${
              menuOpen ? "opacity-0 rotate-90 scale-50" : "opacity-100"
            }`}
          />
          <X
            className={`absolute inset-1 w-5 h-5 transition-[opacity,rotate,scale] duration-300 ${
              menuOpen ? "opacity-100" : "opacity-0 -rotate-90 scale-50"
            }`}
          />
        </button>
      </div>

      {/* Mobile dropdown: sempre montato, così si anima anche in chiusura. */}
      <div
        id="mobile-menu"
        inert={!menuOpen}
        className={`md:hidden absolute left-4 right-4 top-[calc(100%-0.5rem)] origin-top-right bg-slate-900/80 backdrop-blur-xl border border-white/[0.1] shadow-xl rounded-2xl px-4 py-4 flex flex-col gap-1 transition-[opacity,translate,scale,visibility] motion-reduce:transition-none ${
          menuOpen
            ? "visible opacity-100 translate-y-0 scale-100 duration-300 ease-[cubic-bezier(0.34,1.3,0.5,1)]"
            : "invisible opacity-0 -translate-y-3 scale-90 duration-200 ease-in"
        }`}
      >
        {[...navLinks, { href: "https://github.com/bale231/taskly", label: "Vedi su GitHub" }].map((link, i) => (
          // Le voci entrano una dopo l'altra; in chiusura vanno via insieme.
          <div
            key={link.href}
            className={`flex flex-col transition-[opacity,translate] duration-300 motion-reduce:transition-none ${
              menuOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2"
            }`}
            style={{ transitionDelay: menuOpen ? `${60 + i * 45}ms` : "0ms" }}
          >
            {link.href.startsWith("http") ? (
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 px-4 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold text-center transition-all"
              >
                {link.label}
              </a>
            ) : (
              <Link
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                  pathname === link.href
                    ? "bg-blue-500/20 text-blue-300"
                    : "text-slate-400 hover:text-slate-200 hover:bg-white/5"
                }`}
              >
                {link.label}
              </Link>
            )}
          </div>
        ))}
      </div>
    </nav>
  );
}
