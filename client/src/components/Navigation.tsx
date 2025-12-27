import { useState } from 'react';
import { Link } from 'wouter';
import { Menu, X } from 'lucide-react';

/**
 * Navigation Component
 * 
 * Design Philosophy: Modern Minimalist
 * - Clean, professional header with navy primary color
 * - Responsive mobile menu
 * - Teal accent on active/hover states
 * - Generous whitespace and clear typography
 */
export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About' },
    { href: '/services', label: 'Services' },
    { href: '/bootcamp', label: 'Courses' },
    { href: '/contact', label: 'Contact' },
  ];

  return (
    <nav className="bg-white border-b border-[#e8e8e8] sticky top-0 z-50 shadow-sm">
      <div className="container flex items-center justify-between h-20">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <img 
            src="/images/Logo.jpg" 
            alt="Privailers Logo" 
            className="h-10 w-auto object-contain" 
          />
          <span className="font-bold text-lg text-[#003366] hidden sm:inline">Privailers Data Consult</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[#1A1A1A] hover:text-[#003366] transition-colors font-medium text-sm"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* CTA Button */}
        <div className="hidden md:block">
          <Link href="/contact" className="btn-primary text-sm">
            Get Started
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 hover:bg-[#f5f5f5] rounded-lg transition-colors"
        >
          {isOpen ? (
            <X className="w-6 h-6 text-[#003366]" />
          ) : (
            <Menu className="w-6 h-6 text-[#003366]" />
          )}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden border-t border-[#e8e8e8] bg-white">
          <div className="container py-4 flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-[#1A1A1A] hover:text-[#003366] transition-colors font-medium py-2"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link href="/contact" className="btn-primary text-sm w-full text-center">
              Get Started
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
