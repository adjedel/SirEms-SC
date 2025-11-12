"use client"

import Link from "next/link"
import { useState } from "react"

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="fixed top-0 w-full bg-primary border-b border-border z-50">
      <div className="flex justify-between items-center h-16 px-6">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
            <span className="text-primary font-bold text-lg">A</span>
          </div>
          <span className="font-bold text-xl text-accent hidden sm:inline">Aldamia's Boutique</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="/" className="text-foreground hover:text-accent transition-colors font-medium">
            Home
          </Link>
          <Link href="/management" className="text-foreground hover:text-accent transition-colors font-medium">
            Management
          </Link>
          <Link href="/about" className="text-foreground hover:text-accent transition-colors font-medium">
            About
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-accent">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
            />
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden pb-4 space-y-3 px-6">
          <Link href="/" className="block text-foreground hover:text-accent transition-colors font-medium py-2">
            Home
          </Link>
          <Link href="/about" className="block text-foreground hover:text-accent transition-colors font-medium py-2">
            About
          </Link>
          <Link
            href="/management"
            className="block text-foreground hover:text-accent transition-colors font-medium py-2"
          >
            Management
          </Link>
        </div>
      )}
    </nav>
  )
}
