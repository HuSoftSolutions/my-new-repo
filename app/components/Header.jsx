"use client";

import Image from "next/image";
import { useState } from "react";
import { FaInstagram, FaLinkedin, FaXTwitter, FaYoutube } from "react-icons/fa6";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/90 text-[#0a2f4d] border-b border-[#d7e8f8] shadow-[0_8px_30px_rgba(10,47,77,0.08)] backdrop-blur">
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-28 flex items-center justify-between">
        <a href="/" className="flex items-center gap-3">
          <div className="flex flex-col items-center leading-none">
            <Image src="/WalkThru_logo_white_no_tagline.svg" alt="WalkThruNY" className="h-16 w-auto select-none" width={660} height={200} priority />
            <span className="mt-1 text-xs font-semibold uppercase tracking-[0.3em] text-[#0b3f73]">New York</span>
          </div>
          <span className="sr-only">WalkThruNY</span>
        </a>
        <button
          className="md:hidden inline-flex items-center justify-center rounded-md p-2 border border-[#c7ddf2] text-[#0a2f4d]"
          aria-label="Open menu"
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            {open ? (
              <path d="M18 6L6 18M6 6l12 12" />
            ) : (
              <path d="M3 12h18M3 6h18M3 18h18" />
            )}
          </svg>
        </button>
        <div className="hidden md:flex items-center gap-6 text-sm font-medium">
          <a href="#verticals" className="hover:text-[#0b3f73] text-[#1b456a] transition-colors">Verticals</a>
          <a href="#services" className="hover:text-[#0b3f73] text-[#1b456a] transition-colors">Services</a>
          <a href="#how-it-works" className="hover:text-[#0b3f73] text-[#1b456a] transition-colors">How it works</a>
          <a href="#contact" className="hover:text-[#0b3f73] text-[#1b456a] transition-colors">Contact</a>
          <a
            href="tel:5188613454"
            className="inline-flex items-center gap-2 rounded-full border border-[#c7ddf2] px-3 py-1.5 text-[#0a2f4d] hover:bg-[#e7f2fb] transition-colors"
          >
            <span className="text-xs uppercase tracking-[0.15em] text-[#1c4167]">Call</span>
            <span className="font-semibold">518.861.3454</span>
          </a>
          <div className="hidden md:flex items-center gap-3 text-[#6d8bb0]">
            <a href="https://instagram.com/walkthruny" target="_blank" rel="noreferrer" aria-label="Instagram" className="hover:text-[#0b3f73] transition-colors">
              <FaInstagram size={18} />
            </a>
            {/* <a href="https://x.com/walkthruny" target="_blank" rel="noreferrer" aria-label="X (Twitter)" className="hover:opacity-80">
              <FaXTwitter size={18} />
            </a>
            <a href="https://www.youtube.com/walkthruny" target="_blank" rel="noreferrer" aria-label="YouTube" className="hover:opacity-80">
              <FaYoutube size={18} />
            </a>
            <a href="https://www.linkedin.com/walkthruny" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:opacity-80">
              <FaLinkedin size={18} />
            </a> */}
          </div>

          <a
            href="#contact"
            className="inline-flex items-center rounded-full bg-[#0b3f73] px-4 py-2 text-white font-semibold shadow-[0_12px_30px_rgba(11,63,115,0.18)] hover:bg-[#0a355f] transition-colors"
          >
            Get started
          </a>
        </div>
      </nav>
      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-[#d7e8f8] bg-white text-[#0a2f4d] shadow-[0_14px_40px_rgba(10,47,77,0.12)]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4 grid gap-3 text-sm">
            <a href="#verticals" className="py-2" onClick={() => setOpen(false)}>Verticals</a>
            <a href="#services" className="py-2" onClick={() => setOpen(false)}>Services</a>
            <a href="#how-it-works" className="py-2" onClick={() => setOpen(false)}>How it works</a>
            {/* <a href="#locations" className="py-2" onClick={() => setOpen(false)}>Locations</a> */}
            <a href="#contact" className="py-2" onClick={() => setOpen(false)}>Contact</a>
            <a href="tel:5188613454" className="py-2 font-semibold text-[#0b3f73] hover:text-[#0a355f]" onClick={() => setOpen(false)}>
              Call 518.861.3454
            </a>
            <div className="flex items-center gap-4 py-2">
              <a href="https://instagram.com/walkthruny" target="_blank" rel="noreferrer" aria-label="Instagram" className="hover:text-[#0b3f73]">
                <FaInstagram size={20} />
              </a>
            </div>

            <div className="flex items-center gap-2">
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-full bg-[#0b3f73] px-4 py-2 text-white font-semibold shadow-[0_12px_30px_rgba(11,63,115,0.18)] hover:bg-[#0a355f]"
                onClick={() => setOpen(false)}
              >
                Get started
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
