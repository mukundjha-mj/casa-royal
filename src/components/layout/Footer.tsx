import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Youtube } from "lucide-react";

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "Halls & Capacity", href: "/#venues" },
  { name: "Services", href: "/#services" },
  { name: "Gallery", href: "/gallery" },
  { name: "Contact Us", href: "/#contact" },
];

const services = [
  "Wedding Ceremonies",
  "Reception Parties",
  "Corporate Events",
  "Birthday Celebrations",
  "Anniversary Parties",
];

export const Footer = () => {
  const handleNavClick = (href: string) => {
    if (href.startsWith("/#")) {
      const elementId = href.slice(2);
      const element = document.getElementById(elementId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <footer className="bg-secondary text-secondary-foreground">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gold-gradient flex items-center justify-center">
                <span className="text-primary-foreground font-heading font-bold text-2xl">
                  CR
                </span>
              </div>
              <div className="flex flex-col">
                <span className="text-primary-foreground font-heading font-semibold text-xl leading-tight">
                  Casa Royal
                </span>
                <span className="text-primary text-xs tracking-widest uppercase">
                  Banquet
                </span>
              </div>
            </div>
            <p className="text-secondary-foreground/70 text-sm leading-relaxed">
              Celebrate your most memorable moments at Casa Royal Banquet. 
              Premium venues, exceptional service, unforgettable experiences.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 border border-secondary-foreground/20 flex items-center justify-center text-secondary-foreground/60 hover:border-primary hover:text-primary transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 border border-secondary-foreground/20 flex items-center justify-center text-secondary-foreground/60 hover:border-primary hover:text-primary transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 border border-secondary-foreground/20 flex items-center justify-center text-secondary-foreground/60 hover:border-primary hover:text-primary transition-colors"
                aria-label="Youtube"
              >
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-semibold text-lg mb-6 text-primary-foreground">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href.startsWith("/#") ? "/" : link.href}
                    onClick={() => handleNavClick(link.href)}
                    className="text-secondary-foreground/70 hover:text-primary transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading font-semibold text-lg mb-6 text-primary-foreground">
              Our Services
            </h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <span className="text-secondary-foreground/70 text-sm">
                    {service}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading font-semibold text-lg mb-6 text-primary-foreground">
              Contact Us
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <span className="text-secondary-foreground/70 text-sm">
                  C-102, Mayapuri Industrial Area Phase II, Mayapuri, Delhi 110064
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary flex-shrink-0" />
                <a
                  href="tel:+911234567890"
                  className="text-secondary-foreground/70 hover:text-primary transition-colors text-sm"
                >
                  +91 123 456 7890
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary flex-shrink-0" />
                <a
                  href="mailto:info@casaroyal.in"
                  className="text-secondary-foreground/70 hover:text-primary transition-colors text-sm"
                >
                  info@casaroyal.in
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-primary flex-shrink-0" />
                <span className="text-secondary-foreground/70 text-sm">
                  Mon - Sun: 10:00 AM - 10:00 PM
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-secondary-foreground/10">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-secondary-foreground/50 text-sm">
              © {new Date().getFullYear()} Casa Royal Banquet. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-secondary-foreground/50 hover:text-primary text-sm transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-secondary-foreground/50 hover:text-primary text-sm transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
