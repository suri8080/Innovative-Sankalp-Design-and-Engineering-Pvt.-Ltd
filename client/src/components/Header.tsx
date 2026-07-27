import { Link } from 'wouter';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '@/_core/hooks/useAuth';
import { startLogin } from '@/const';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const { isAuthenticated, user } = useAuth();

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About' },
    { href: '/services', label: 'Services' },
    { href: '/portfolio', label: 'Portfolio' },
    { href: '/blog', label: 'Blog' },
    { href: '/contact', label: 'Contact' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-border shadow-sm">
      <div className="container flex items-center justify-between h-16 md:h-20">
        {/* Logo & Company Name */}
        <Link href="/">
          <a className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            <div className="w-10 h-10 md:w-12 md:h-12 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">IS</span>
            </div>
            <div className="hidden md:flex flex-col">
              <span className="font-bold text-primary text-sm">Innovative Sankalp</span>
              <span className="text-xs text-muted-foreground">Design & Engineering</span>
            </div>
          </a>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map(link => (
            <Link key={link.href} href={link.href}>
              <a className="text-foreground hover:text-primary transition-colors font-medium text-sm">
                {link.label}
              </a>
            </Link>
          ))}
        </nav>

        {/* Auth & Mobile Menu */}
        <div className="flex items-center gap-4">
          {isAuthenticated && user?.role === 'admin' && (
            <Link href="/admin">
              <a className="hidden md:inline-block text-primary font-semibold text-sm hover:underline">
                Admin
              </a>
            </Link>
          )}
          
          {isAuthenticated ? (
            <Link href="/admin">
              <a className="md:hidden text-primary font-semibold text-sm">
                Admin
              </a>
            </Link>
          ) : (
            <button
              onClick={() => startLogin()}
              className="hidden md:inline-block btn-primary text-sm"
            >
              Admin Login
            </button>
          )}

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 hover:bg-muted rounded-lg transition-colors"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <nav className="md:hidden border-t border-border bg-white">
          <div className="container py-4 space-y-2">
            {navLinks.map(link => (
              <Link key={link.href} href={link.href}>
                <a
                  onClick={() => setIsOpen(false)}
                  className="block py-2 text-foreground hover:text-primary transition-colors font-medium"
                >
                  {link.label}
                </a>
              </Link>
            ))}
            {!isAuthenticated && (
              <button
                onClick={() => {
                  startLogin();
                  setIsOpen(false);
                }}
                className="w-full mt-4 btn-primary text-sm"
              >
                Admin Login
              </button>
            )}
          </div>
        </nav>
      )}
    </header>
  );
}
