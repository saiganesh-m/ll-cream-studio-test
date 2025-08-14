import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const Navigation: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'HOME', path: '/' },
    { name: 'DESIGNS', path: '/designs' },
    // { name: 'STUDIO', path: '/studio' },
    { name: 'ABOUT', path: '/about' },
    { name: 'CONTACT', path: '/contact' },
  ];

  // Dynamic styling based on page and scroll position
  const getNavStyles = () => {
    if (isHomePage) {
      return isScrolled 
        ? 'bg-white/95 backdrop-blur-lg shadow-lg border-b border-white/20 h-16'
        : 'bg-transparent h-20';
    } else {
      return isScrolled 
        ? 'bg-white/98 backdrop-blur-sm shadow-sm h-16'
        : 'bg-white h-20';
    }
  };

  const getTextColor = () => {
    if (isHomePage && !isScrolled) {
      return 'text-white';
    }
    return 'text-gray-900';
  };

  const getLinkStyles = (isActive: boolean) => {
    const baseStyles = 'text-sm tracking-[0.15em] font-light transition-all duration-300 relative group';
    
    if (isHomePage && !isScrolled) {
      return `${baseStyles} ${
        isActive ? 'text-white' : 'text-white/80 hover:text-white'
      }`;
    }
    
    return `${baseStyles} ${
      isActive ? 'text-black' : 'text-gray-600 hover:text-black'
    }`;
  };

  const getUnderlineColor = () => {
    if (isHomePage && !isScrolled) {
      return 'bg-white';
    }
    return 'bg-black';
  };

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ease-out ${
        getNavStyles()
      }`}>
        <div className="max-w-7xl mx-auto px-6 h-full">
          <div className="flex items-center justify-between h-full">
            {/* Logo with enhanced styling */}
            <Link 
              to="/" 
              className={`font-serif text-xl md:text-2xl font-medium tracking-[0.2em] transition-all duration-300 hover:scale-105 ${
                getTextColor()
              } ${isHomePage && !isScrolled ? 'drop-shadow-lg' : ''}`}
            >
              <span className="relative">
                LL CREAM STUDIO
                {/* Subtle glow effect for home page */}
                {isHomePage && !isScrolled && (
                  <div className="absolute inset-0 bg-white/20 blur-xl -z-10 opacity-50"></div>
                )}
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8 lg:space-x-12">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={getLinkStyles(isActive)}
                  >
                    <span className="relative">
                      {link.name}
                      
                      {/* Enhanced underline animation */}
                      <span className={`absolute -bottom-1 left-0 h-px transition-all duration-500 ease-out ${
                        getUnderlineColor()
                      } ${
                        isActive ? 'w-full opacity-100' : 'w-0 group-hover:w-full group-hover:opacity-100 opacity-0'
                      }`}></span>
                      
                      {/* Glow effect for home page */}
                      {isHomePage && !isScrolled && (
                        <span className="absolute inset-0 bg-white/10 blur-md -z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                      )}
                    </span>
                  </Link>
                );
              })}
            </div>

            {/* Enhanced Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`md:hidden p-2 rounded-lg transition-all duration-300 ${
                isHomePage && !isScrolled 
                  ? 'hover:bg-white/20 backdrop-blur-sm border border-white/30' 
                  : 'hover:bg-gray-50'
              }`}
            >
              <div className={`transition-colors duration-300 ${
                isHomePage && !isScrolled ? 'text-white' : 'text-gray-900'
              }`}>
                {isOpen ? <X size={24} /> : <Menu size={24} />}
              </div>
            </button>
          </div>
        </div>

        {/* Enhanced Mobile Navigation */}
        <div className={`md:hidden transition-all duration-500 ease-out ${
          isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        } overflow-hidden ${
          isHomePage 
            ? 'bg-black/95 backdrop-blur-lg border-t border-white/10' 
            : 'bg-white/98 backdrop-blur-sm border-t border-gray-100'
        }`}>
          <div className="px-6 py-8 space-y-8">
            {navLinks.map((link, index) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`block text-sm tracking-[0.15em] font-light transition-all duration-300 transform hover:translate-x-2 ${
                    isHomePage 
                      ? (isActive ? 'text-white' : 'text-white/80 hover:text-white')
                      : (isActive ? 'text-black' : 'text-gray-600 hover:text-black')
                  }`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <span className="relative inline-block">
                    {link.name}
                    {isActive && (
                      <span className={`absolute -bottom-1 left-0 w-full h-px ${
                        isHomePage ? 'bg-white' : 'bg-black'
                      }`}></span>
                    )}
                  </span>
                </Link>
              );
            })}
            
            {/* Mobile CTA Button */}
            <div className="pt-4 mt-8 border-t border-white/20">
              <Link
                to="/contact"
                className={`inline-flex items-center justify-center w-full px-6 py-3 text-sm font-medium tracking-[0.15em] transition-all duration-300 ${
                  isHomePage 
                    ? 'bg-white text-black hover:bg-white/90' 
                    : 'bg-black text-white hover:bg-gray-800'
                } rounded-lg`}
              >
                START PROJECT
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Enhanced Mobile Navigation Overlay */}
      {isOpen && (
        <div 
          className={`fixed inset-0 z-40 md:hidden transition-all duration-300 ${
            isHomePage ? 'bg-black/20' : 'bg-black/10'
          }`}
          onClick={() => setIsOpen(false)}
        />
      )}
      
      {/* Navigation Enhancement Styles */}
      <style>{`
        @keyframes navSlideIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .nav-item {
          animation: navSlideIn 0.3s ease-out forwards;
        }
      `}</style>
    </>
  );
};

export default Navigation;