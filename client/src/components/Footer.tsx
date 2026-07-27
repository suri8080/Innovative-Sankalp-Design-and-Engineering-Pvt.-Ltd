import { Link } from 'wouter';
import { Mail, Phone, MapPin, Linkedin, Twitter } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground mt-20">
      <div className="container py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div className="space-y-4">
            <div>
              <h3 className="font-bold text-lg mb-2">Innovative Sankalp</h3>
              <p className="text-sm text-primary-foreground/80">Design & Engineering Pvt. Ltd</p>
            </div>
            <p className="text-sm text-primary-foreground/80 leading-relaxed">
              Professional CAD modeling, product design, and engineering solutions for global clients.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/">
                  <a className="hover:underline text-primary-foreground/80 hover:text-primary-foreground">
                    Home
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/about">
                  <a className="hover:underline text-primary-foreground/80 hover:text-primary-foreground">
                    About
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/services">
                  <a className="hover:underline text-primary-foreground/80 hover:text-primary-foreground">
                    Services
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/portfolio">
                  <a className="hover:underline text-primary-foreground/80 hover:text-primary-foreground">
                    Portfolio
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/blog">
                  <a className="hover:underline text-primary-foreground/80 hover:text-primary-foreground">
                    Blog
                  </a>
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-sm">
              <li className="text-primary-foreground/80">3D CAD Modeling</li>
              <li className="text-primary-foreground/80">Product Design</li>
              <li className="text-primary-foreground/80">Technical Drawings</li>
              <li className="text-primary-foreground/80">Reverse Engineering</li>
              <li className="text-primary-foreground/80">Design Consultation</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <Mail size={16} />
                <a href="mailto:info@innovativesankalp.com" className="hover:underline">
                  info@innovativesankalp.com
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={16} />
                <a href="tel:+1234567890" className="hover:underline">
                  +1 (234) 567-890
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin size={16} className="mt-1 flex-shrink-0" />
                <span>Your City, Country</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-primary-foreground/20 my-8"></div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-primary-foreground/80">
            © {currentYear} Innovative Sankalp Design & Engineering Pvt. Ltd. All rights reserved.
          </p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-primary-foreground/80 transition-colors">
              <Linkedin size={20} />
            </a>
            <a href="#" className="hover:text-primary-foreground/80 transition-colors">
              <Twitter size={20} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
