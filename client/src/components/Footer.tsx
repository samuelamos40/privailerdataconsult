import { Link } from 'wouter';
import { Mail, Phone, Linkedin, Twitter } from 'lucide-react';

/**
 * Footer Component
 * 
 * Design Philosophy: Modern Minimalist
 * - Clean footer with navy background
 * - Social media links and contact information
 * - Organized layout with clear sections
 */
export default function Footer() {
  return (
    <footer className="bg-[#003366] text-white py-16">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand Section */}
          <div className="flex items-center gap-2 mb-4">
              <img 
                src="/images/Logo.jpg" 
                alt="Privailers Logo" 
                className="h-10 w-auto object-contain" 
              />
              <span className="font-bold text-lg">Privailers Data Consult</span>
            </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-[#b8b8b8] hover:text-[#17A2B8] transition-colors text-sm">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-[#b8b8b8] hover:text-[#17A2B8] transition-colors text-sm">
                  About
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-[#b8b8b8] hover:text-[#17A2B8] transition-colors text-sm">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/bootcamp" className="text-[#b8b8b8] hover:text-[#17A2B8] transition-colors text-sm">
                  Bootcamp
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold mb-4">Services</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-[#b8b8b8] hover:text-[#17A2B8] transition-colors text-sm">
                  Data Analysis
                </a>
              </li>
              <li>
                <a href="#" className="text-[#b8b8b8] hover:text-[#17A2B8] transition-colors text-sm">
                  Bootcamps
                </a>
              </li>
              <li>
                <a href="#" className="text-[#b8b8b8] hover:text-[#17A2B8] transition-colors text-sm">
                  Training
                </a>
              </li>
              <li>
                <a href="#" className="text-[#b8b8b8] hover:text-[#17A2B8] transition-colors text-sm">
                  Consulting
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold mb-4">Contact</h4>
            <div className="space-y-3">
              <a
                href="privailerdataconsult@gmail.com"
                className="flex items-center gap-2 text-[#b8b8b8] hover:text-[#17A2B8] transition-colors text-sm"
              >
                <Mail className="w-4 h-4" />
                privailerdataconsult@gmail.com
              </a>
              <a
                href="tel:+2348143635859"
                className="flex items-center gap-2 text-[#b8b8b8] hover:text-[#17A2B8] transition-colors text-sm"
              >
                <Phone className="w-4 h-4" />
                +2348143635859
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-[#17A2B8]/20 pt-8 mb-8"></div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[#b8b8b8] text-sm">
            © 2026 Privailers Data Consult. All rights reserved.
          </p>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#b8b8b8] hover:text-[#17A2B8] transition-colors"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#b8b8b8] hover:text-[#17A2B8] transition-colors"
            >
              <Twitter className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
