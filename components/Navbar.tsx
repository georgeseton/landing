'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0f]/90 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-lg bg-[#fc4c02] flex items-center justify-center">
              <svg viewBox="0 0 24 24" className="w-5 h-5 fill-none stroke-white stroke-2">
                <path d="M3 12 Q6 4 12 4 Q18 4 21 12 Q18 20 12 20 Q6 20 3 12Z" strokeLinejoin="round" />
                <path d="M8 12 L10 9 L12 13 L14 8 L16 12" strokeLinejoin="round" strokeLinecap="round" />
              </svg>
            </div>
            <span className="font-semibold text-white text-sm tracking-wide">
              GPS Art <span className="text-[#fc4c02]">MCR</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden sm:flex items-center gap-6">
            <Link href="/" className="text-sm text-gray-400 hover:text-white transition-colors">
              Browse Routes
            </Link>
            <Link href="/about" className="text-sm text-gray-400 hover:text-white transition-colors">
              About
            </Link>
            <Link
              href="/admin"
              className="text-sm px-4 py-1.5 rounded-full border border-white/10 text-gray-300 hover:border-[#fc4c02] hover:text-white transition-all"
            >
              Admin
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className="sm:hidden text-gray-400 hover:text-white"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              {open ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="sm:hidden bg-[#111118] border-t border-white/5 px-4 py-4 space-y-3">
          <Link href="/" className="block text-sm text-gray-400 hover:text-white" onClick={() => setOpen(false)}>
            Browse Routes
          </Link>
          <Link href="/about" className="block text-sm text-gray-400 hover:text-white" onClick={() => setOpen(false)}>
            About
          </Link>
          <Link href="/admin" className="block text-sm text-gray-400 hover:text-white" onClick={() => setOpen(false)}>
            Admin
          </Link>
        </div>
      )}
    </nav>
  );
}
