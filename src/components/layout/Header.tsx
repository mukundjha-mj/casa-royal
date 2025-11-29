import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Halls & Capacity", href: "/#venues" },
  { name: "Services", href: "/#services" },
  { name: "Gallery", href: "/gallery" },
  { name: "Contact", href: "/#contact" },
];

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  const handleNavClick = (href: string) => {
    if (href.startsWith("/#")) {
      const elementId = href.slice(2);
      const element = document.getElementById(elementId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-secondary/95 backdrop-blur-sm shadow-elegant-lg"
          : "bg-transparent"
      )}
    >
      <div className="container mx-auto px-4">
        <nav className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-gold-gradient flex items-center justify-center">
              <span className="text-primary-foreground font-heading font-bold text-xl">
                CR
              </span>
            </div>
            <div className="flex flex-col">
              <span className="text-primary-foreground font-heading font-semibold text-lg leading-tight tracking-wide">
                Casa Royal
              </span>
              <span className="text-primary/80 text-xs tracking-widest uppercase">
                Banquet
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href.startsWith("/#") ? "/" : link.href}
                onClick={() => handleNavClick(link.href)}
                className={cn(
                  "text-sm font-medium tracking-wider uppercase transition-colors duration-300",
                  location.pathname === link.href ||
                    (link.href === "/" && location.pathname === "/")
                    ? "text-primary"
                    : "text-primary-foreground/80 hover:text-primary"
                )}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* CTA & Mobile Menu */}
          <div className="flex items-center gap-4">
            <a href="tel:+911234567890" className="hidden md:flex items-center gap-2 text-primary-foreground/80 hover:text-primary transition-colors">
              <Phone className="w-4 h-4" />
              <span className="text-sm font-medium">+91 123 456 7890</span>
            </a>
            <Button
              variant="hero"
              size="default"
              className="hidden sm:flex"
              onClick={() => handleNavClick("/#contact")}
            >
              Book Now
            </Button>

            {/* Mobile Menu Toggle */}
            <button
              className="lg:hidden text-primary-foreground p-2"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-secondary border-t border-charcoal-light"
          >
            <div className="container mx-auto px-4 py-6">
              <div className="flex flex-col gap-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.href.startsWith("/#") ? "/" : link.href}
                    onClick={() => handleNavClick(link.href)}
                    className="text-primary-foreground/80 hover:text-primary py-2 font-medium tracking-wider uppercase transition-colors"
                  >
                    {link.name}
                  </Link>
                ))}
                <Button
                  variant="hero"
                  size="lg"
                  className="mt-4 w-full"
                  onClick={() => handleNavClick("/#contact")}
                >
                  Book Now
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
