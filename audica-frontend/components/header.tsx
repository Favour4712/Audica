"use client"

import { useState, useEffect } from "react"
import { Menu, X, Terminal } from "lucide-react"

const navigation = [
  { name: "Markets", href: "#markets" },
  { name: "How It Works", href: "#how-it-works" },
  { name: "Docs", href: "#docs" },
  { name: "Security", href: "#security" },
]

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-slate-950/95 backdrop-blur-md border-b border-green-500/20 shadow-[0_0_20px_rgba(0,255,65,0.1)]"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 border-2 border-green-400 rounded flex items-center justify-center">
              <Terminal className="w-5 h-5 text-green-400" />
            </div>
            <span className="font-space-mono text-xl font-bold text-white">
              AUDICA<span className="text-green-400 animate-blink">.</span>
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="font-mono text-sm text-gray-400 hover:text-green-400 transition-colors relative group"
              >
                {item.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-green-400 group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center gap-4">
            <appkit-button />
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-gray-400 hover:text-green-400 transition-colors"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-green-500/20 py-4 space-y-2">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="block px-4 py-2 font-mono text-sm text-gray-400 hover:text-green-400 hover:bg-green-400/10 transition-all rounded"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item.name}
              </a>
            ))}
            <div className="px-4 pt-4">
              <appkit-button />
            </div>
          </div>
        )}
      </nav>

      {/* Network status indicator */}
      {isScrolled && (
        <div className="absolute right-4 top-1/2 -translate-y-1/2 hidden lg:flex items-center gap-2 px-3 py-1 bg-slate-900 border border-green-500/30 rounded-full">
          <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
          <span className="font-mono text-xs text-green-400">MAINNET</span>
        </div>
      )}
    </header>
  )
}

