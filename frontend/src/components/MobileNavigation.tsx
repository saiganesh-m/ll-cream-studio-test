import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone, Mail, Instagram, ArrowRight } from 'lucide-react';

interface MobileNavigationProps {
  isScrolled: boolean;
  isHomePage: boolean;
}

const MobileNavigation: React.FC<MobileNavigationProps> = ({ isScrolled, isHomePage }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  const location = useLocation();

  const navLinks = [
    { name: 'HOME', path: '/', icon: '🏠' },
    { name: 'DESIGNS', path: '/designs', icon: '🎨' },
    { name: 'ABOUT', path: '/about', icon: '👥' },
    { name: 'CONTACT', path: '/contact', icon: '📞' },
  ];

  const socialLinks = [
    { name: 'Instagram', icon: Instagram, href: '#', color: 'from-pink-500 to-purple-600' },
    { name: 'Phone', icon: Phone, href: 'tel:+1234567890', color: 'from-green-500 to-blue-600' },
    { name: 'Email', icon: Mail, href: 'mailto:hello@llcreamstudio.com', color: 'from-blue-500 to-indigo-600' },
  ];

  // Close menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  // Handle swipe to close
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    
    if (isLeftSwipe && isOpen) {
      setIsOpen(false);
    }
  };

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const getButtonStyles = () => {
    if (isHomePage && !isScrolled) {
      return 'text-white hover:bg-white/20 border-white/30';
    }
    return 'text-gray-900 hover:bg-gray-100 border-gray-200';
  };

  const menuVariants = {
    closed: {
      x: '100%',
      transition: {
        type: 'spring',
        stiffness: 400,
        damping: 40
      }
    },
    open: {
      x: 0,
      transition: {
        type: 'spring',
        stiffness: 400,
        damping: 40
      }
    }
  };

  const overlayVariants = {
    closed: {
      opacity: 0,
      transition: {
        duration: 0.3
      }
    },
    open: {
      opacity: 1,
      transition: {
        duration: 0.3
      }
    }
  };

  const itemVariants = {
    closed: {
      x: 50,
      opacity: 0
    },
    open: (i: number) => ({
      x: 0,
      opacity: 1,
      transition: {
        delay: i * 0.1,
        type: 'spring',
        stiffness: 300,
        damping: 24
      }
    })
  };

  return (
    <>
      {/* Mobile Menu Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className={`md:hidden relative p-3 rounded-xl transition-all duration-300 backdrop-blur-sm border ${getButtonStyles()}`}
        whileTap={{ scale: 0.95 }}
        whileHover={{ scale: 1.05 }}
      >
        <motion.div
          animate={isOpen ? 'open' : 'closed'}
          className="w-6 h-6 relative"
        >
          <motion.span
            variants={{
              closed: { rotate: 0, y: 0 },
              open: { rotate: 45, y: 8 }
            }}
            className="absolute top-0 left-0 w-full h-0.5 bg-current transform origin-center transition-all duration-300"
          />
          <motion.span
            variants={{
              closed: { opacity: 1 },
              open: { opacity: 0 }
            }}
            className="absolute top-2 left-0 w-full h-0.5 bg-current transition-all duration-300"
          />
          <motion.span
            variants={{
              closed: { rotate: 0, y: 0 },
              open: { rotate: -45, y: -8 }
            }}
            className="absolute top-4 left-0 w-full h-0.5 bg-current transform origin-center transition-all duration-300"
          />
        </motion.div>
      </motion.button>

      {/* Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            variants={overlayVariants}
            initial="closed"
            animate="open"
            exit="closed"
            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm md:hidden"
            onClick={() => setIsOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            variants={menuVariants}
            initial="closed"
            animate="open"
            exit="closed"
            className="fixed top-0 right-0 bottom-0 z-50 w-80 max-w-[85vw] bg-white shadow-2xl md:hidden"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            {/* Header */}
            <div className="relative p-6 bg-gradient-to-br from-cream-50 to-white border-b border-cream-200">
              <motion.button
                onClick={() => setIsOpen(false)}
                className="absolute top-4 right-4 p-2 rounded-full bg-white/80 backdrop-blur-sm shadow-lg hover:bg-white transition-colors"
                whileTap={{ scale: 0.95 }}
              >
                <X size={20} className="text-gray-600" />
              </motion.button>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="pr-12"
              >
                <h2 className="font-serif text-xl text-gray-900 mb-1">LL CREAM STUDIO</h2>
                <p className="text-sm text-gray-600">Interior Design Excellence</p>
              </motion.div>
            </div>

            {/* Navigation Links */}
            <div className="flex-1 overflow-y-auto py-6">
              <nav className="px-6 space-y-2">
                {navLinks.map((link, index) => {
                  const isActive = location.pathname === link.path;
                  return (
                    <motion.div
                      key={link.path}
                      custom={index}
                      variants={itemVariants}
                      initial="closed"
                      animate="open"
                    >
                      <Link
                        to={link.path}
                        className={`group flex items-center space-x-4 p-4 rounded-xl transition-all duration-300 ${
                          isActive
                            ? 'bg-black text-white shadow-lg'
                            : 'text-gray-700 hover:bg-cream-100 hover:text-black'
                        }`}
                      >
                        <span className="text-xl">{link.icon}</span>
                        <span className="font-medium tracking-[0.05em]">{link.name}</span>
                        <ArrowRight 
                          size={16} 
                          className={`ml-auto transition-transform duration-300 ${
                            isActive ? 'translate-x-0' : '-translate-x-2 group-hover:translate-x-0'
                          }`} 
                        />
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>

              {/* CTA Section */}
              <motion.div
                custom={navLinks.length}
                variants={itemVariants}
                initial="closed"
                animate="open"
                className="px-6 mt-8"
              >
                <div className="bg-gradient-to-br from-black to-gray-800 rounded-2xl p-6 text-white">
                  <h3 className="font-serif text-lg mb-2">Start Your Project</h3>
                  <p className="text-white/80 text-sm mb-4">
                    Transform your space with our expert design team
                  </p>
                  <Link
                    to="/contact"
                    className="inline-flex items-center justify-center w-full bg-white text-black py-3 px-4 rounded-xl font-medium hover:bg-cream-100 transition-colors"
                  >
                    Get Free Consultation
                    <ArrowRight size={16} className="ml-2" />
                  </Link>
                </div>
              </motion.div>

              {/* Social Links */}
              <motion.div
                custom={navLinks.length + 1}
                variants={itemVariants}
                initial="closed"
                animate="open"
                className="px-6 mt-6"
              >
                <h4 className="text-sm font-medium text-gray-500 mb-4 tracking-[0.1em]">
                  CONNECT WITH US
                </h4>
                <div className="flex space-x-3">
                  {socialLinks.map((social, index) => {
                    const Icon = social.icon;
                    return (
                      <motion.a
                        key={social.name}
                        href={social.href}
                        className={`flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br ${social.color} text-white shadow-lg hover:shadow-xl transition-all duration-300`}
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        whileTap={{ scale: 0.95 }}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.6 + index * 0.1 }}
                      >
                        <Icon size={18} />
                      </motion.a>
                    );
                  })}
                </div>
              </motion.div>
            </div>

            {/* Footer */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="p-6 border-t border-cream-200 bg-cream-50"
            >
              <p className="text-xs text-gray-500 text-center">
                © 2024 LL Cream Studio. All rights reserved.
              </p>
            </motion.div>

            {/* Swipe Indicator */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1 }}
              className="absolute top-1/2 -left-6 transform -translate-y-1/2"
            >
              <div className="bg-white/90 backdrop-blur-sm p-2 rounded-l-lg shadow-lg">
                <div className="w-1 h-8 bg-gradient-to-b from-gray-300 to-gray-500 rounded-full" />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default MobileNavigation;