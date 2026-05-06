import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/_core/hooks/useAuth";
import { Menu, X } from "lucide-react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSchool, faBookOpen, faUserGraduate, faNewspaper, faEnvelope } from "@fortawesome/free-solid-svg-icons";

export default function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { isAuthenticated } = useAuth();
  const [location] = useLocation();

  const navItems = [
    { label: "Notre École", href: "/about", icon: faSchool },
    { label: "Offre Pédagogique", href: "/programs", icon: faBookOpen },
    { label: "Admissions", href: "/admissions", icon: faUserGraduate },
    { label: "Actualités", href: "/news", icon: faNewspaper },
    { label: "Contact", href: "/contact", icon: faEnvelope },
  ];

  const isActive = (href: string) => location === href;

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="container flex items-center justify-between py-4">
        {/* Logo */}
        <Link href="/">
          <a className="flex items-center gap-2 cursor-pointer">
            <div className="w-10 h-10 cosba-emerald rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">C</span>
            </div>
            <div>
              <div className="font-bold text-emerald text-lg">COSBA</div>
              <div className="text-xs text-gray-600">Arthur Bilingual</div>
            </div>
          </a>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map(item => (
            <Link key={item.href} href={item.href}>
              <a className={`flex items-center gap-2 transition-smooth ${
                isActive(item.href)
                  ? "text-emerald font-semibold"
                  : "text-gray-700 hover:text-emerald"
              }`}>
                <FontAwesomeIcon icon={item.icon} className="text-lg" />
                {item.label}
              </a>
            </Link>
          ))}
          {isAuthenticated && (
            <Link href="/family">
              <a className="cosba-emerald px-4 py-2 rounded-lg text-white hover:bg-emerald-light transition-smooth">
                Espace Famille
              </a>
            </Link>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 hover:bg-light-gray rounded-lg transition-smooth"
          aria-label={mobileMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? (
            <X size={32} className="text-emerald" />
          ) : (
            <Menu size={32} className="text-emerald" />
          )}
        </button>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <div className="container py-4 space-y-3">
            {navItems.map(item => (
              <Link key={item.href} href={item.href}>
                <a
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-3 px-4 py-2 rounded-lg transition-smooth ${
                    isActive(item.href)
                      ? "cosba-emerald text-white"
                      : "text-gray-700 hover:bg-light-gray"
                  }`}
                >
                  <FontAwesomeIcon icon={item.icon} className="text-lg" />
                  {item.label}
                </a>
              </Link>
            ))}
            {isAuthenticated && (
              <Link href="/family">
                <a
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-4 py-2 rounded-lg cosba-emerald text-white hover:bg-emerald-light transition-smooth"
                >
                  Espace Famille
                </a>
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
