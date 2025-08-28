import React, { useEffect, useState, useRef } from 'react';
// Hero carousel images and content
const heroSlides = [
  {
    image: '/hero-section-1.JPG',
    headline: 'Transforming Spaces. Elevating Lifestyles.',
    tagline: 'Luxury. Innovation. Personalization.'
  },
  {
    image: '/beds-overview.jpg',
    headline: 'Ready-to-Move-In Perfection.',
    tagline: 'Turnkey interiors for modern living.'
  },
  {
    image: '/lights-1.jpg',
    headline: 'Inspired by Light. Defined by Detail.',
    tagline: 'Ambience, artistry, and atmosphere.'
  }
];
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowDown, Instagram, MessageCircle, Phone, Star, Sparkles } from 'lucide-react';
import { LoadingScreen } from '../components/LoadingComponents';
import EnhancedConsultationBooking from '../components/EnhancedConsultationBooking';

const Home: React.FC = () => {
  const [scrollY, setScrollY] = useState(0);
  const [heroIndex, setHeroIndex] = useState(0);
  const [showHeadline, setShowHeadline] = useState(true);
  // Hero carousel auto-advance
  useEffect(() => {
    const timer = setInterval(() => {
      setShowHeadline(false);
      setTimeout(() => {
        setHeroIndex((prev) => (prev + 1) % heroSlides.length);
        setShowHeadline(true);
      }, 400); // fade out headline before switching
    }, 6000);
    return () => clearInterval(timer);
  }, []);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isLoading, setIsLoading] = useState(true);
  const [activeSection, setActiveSection] = useState('hero');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);
  const signatureSpacesRef = useRef<HTMLDivElement>(null);
  const whatWeBelieveRef = useRef<HTMLDivElement>(null);
  const visualJourneyRef = useRef<HTMLDivElement>(null);
  const testimonialsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
      
      // Calculate scroll progress
      const scrolled = window.scrollY;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progress = Math.min(scrolled / maxScroll, 1);
      setScrollProgress(progress);
    };
    
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('mousemove', handleMouseMove);
    
    // Simulate loading
    setTimeout(() => setIsLoading(false), 2000);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  // Section navigation with improved detection
  useEffect(() => {
    const sections = [
      { id: 'hero', ref: heroRef },
      { id: 'signature-spaces', ref: signatureSpacesRef },
      { id: 'what-we-believe', ref: whatWeBelieveRef },
      { id: 'visual-journey', ref: visualJourneyRef },
      { id: 'testimonials', ref: testimonialsRef }
    ];

    const observer = new IntersectionObserver(
      (entries) => {
        // Find the section with the highest intersection ratio
        let maxRatio = 0;
        let activeSectionId = 'hero';
        
        entries.forEach((entry) => {
          if (entry.intersectionRatio > maxRatio) {
            const sectionId = entry.target.getAttribute('data-section');
            if (sectionId) {
              maxRatio = entry.intersectionRatio;
              activeSectionId = sectionId;
            }
          }
        });
        
        // Only update if we have a significant intersection
        if (maxRatio > 0.1) {
          setActiveSection(activeSectionId);
        }
      },
      {
        threshold: [0, 0.1, 0.25, 0.5, 0.75, 1],
        rootMargin: '-10% 0px -10% 0px'
      }
    );

    sections.forEach(({ ref }) => {
      if (ref.current) {
        observer.observe(ref.current);
      }
    });

    return () => {
      sections.forEach(({ ref }) => {
        if (ref.current) {
          observer.unobserve(ref.current);
        }
      });
    };
  }, []);

  const scrollToSection = (sectionId: string) => {
    const sectionMap = {
      'hero': heroRef,
      'signature-spaces': signatureSpacesRef,
      'what-we-believe': whatWeBelieveRef,
      'visual-journey': visualJourneyRef,
      'testimonials': testimonialsRef
    };
    
    const targetRef = sectionMap[sectionId as keyof typeof sectionMap];
    if (targetRef?.current) {
      targetRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  const signatureSpaces = [
    {
      title: 'LIVING',
      image: '/sofas-1.jpg',
      path: '/designs?category=living',
      headline: 'Luxury Living Spaces',
      description: 'Sophisticated sanctuaries where life unfolds in comfort and style.',
      size: 'large'
    },
    {
      title: 'KITCHEN',
      image: '/kitchen-overview-1.jpg',
      path: '/designs?category=kitchen',
      headline: 'Modern Kitchens',
      description: 'Culinary theaters where gastronomy meets excellence.',
      size: 'small'
    },
    {
      title: 'WARDROBE',
      image: '/wardrobe-complete-desgin.jpg',
      path: '/designs?category=wardrobe',
      headline: 'Designer Wardrobes',
      description: 'Personalized storage solutions that blend form and function.',
      size: 'small'
    },
    {
      title: 'BEDROOM',
      image: '/beds-2.jpg',
      path: '/designs?category=bedroom',
      headline: 'Serene Bedrooms',
      description: 'Private retreats for rest and renewal.',
      size: 'large'
    },
    {
      title: 'OFFICE',
      image: '/studio-outdoor-2.jpg',
      path: '/designs?category=office',
      headline: 'Inspiring Offices',
      description: 'Environments that fuel creativity and productivity.',
      size: 'large'
    },
    {
      title: 'LIGHTING',
      image: '/lights-12.JPG',
      path: '/designs?category=lighting',
      headline: 'Ambient Lighting',
      description: 'Innovative lighting solutions that transform spaces.',
      size: 'small'
    }
  ];

  const lookbookImages = [
    {
      title: 'Modern Stainless Kitchen',
      description: 'Modular, hygienic, and smart kitchens for modern living.',
      image: '/kitchen_with_shelves.jpg',
      category: 'Kitchen Design'
    },
    {
      title: 'Elegant Living Room',
      description: 'Sophisticated sanctuaries where life unfolds in comfort and style.',
      image: '/sofas-1.jpg',
      category: 'Living Room'
    },
    {
      title: 'Serene Bedroom Retreat',
      description: 'A sanctuary for rest and reflection.',
      image: '/beds-2.jpg',
      category: 'Bedroom Design'
    },
    {
      title: 'Contemporary Office',
      description: 'Inspiring environments that fuel creativity and productivity.',
      image: '/studio-outdoor-2.jpg',
      category: 'Office Space'
    },
    {
      title: 'Designer Wardrobe',
      description: 'Customizable wardrobes with premium materials and finishes.',
      image: '/wardrobe-1.jpg',
      category: 'Wardrobe Design'
    },
    {
      title: 'Luxury Dining',
      description: 'Solid wood dining for elegant gatherings.',
      image: '/kitchen-10.jpg',
      category: 'Dining Room'
    }
  ];

  const testimonials = [
    {
      quote: "Every corner reflects elegance. LL Cream made our dream home a reality with such attention to detail.",
      author: "Priya Sharma",
      location: "Mumbai"
    },
    {
      quote: "The transformation was beyond our expectations. They understood our vision and elevated it beautifully.",
      author: "David Chen",
      location: "New York"
    }
  ];

  // Auto-advance carousel
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % lookbookImages.length);
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(timer);
  }, [lookbookImages.length]);

  // Touch/swipe functionality
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe) {
      setCurrentSlide((prev) => (prev + 1) % lookbookImages.length);
    }
    if (isRightSwipe) {
      setCurrentSlide((prev) => (prev - 1 + lookbookImages.length) % lookbookImages.length);
    }
  };



  return (
    <div className="min-h-screen relative">
      <LoadingScreen isLoading={isLoading} />
      
      
      {/* Revolutionary Hero Section */}
      <section ref={heroRef} data-section="hero" className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Enhanced Dynamic Background Particles */}
  <div className="absolute inset-0">
          {[...Array(40)].map((_, i) => (
            <div
              key={i}
              className="absolute bg-white/20 rounded-full animate-pulse"
              style={{
                width: `${Math.random() * 6 + 2}px`,
                height: `${Math.random() * 6 + 2}px`,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${3 + Math.random() * 6}s`
              }}
            />
          ))}
        </div>
        
        {/* Professional Floating Geometric Elements */}
  {/* Soft overlay gradient for text contrast */}
  <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-black/30 to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-0 pointer-events-none">
          {/* Large Floating Orbs with visible animations */}
          <div 
            className="absolute top-1/6 left-1/12 w-32 h-32 bg-gradient-to-br from-white/15 to-white/8 rounded-full blur-xl animate-bounce"
            style={{
              animationDelay: '0s',
              animationDuration: '3s',
              transform: `translate(${mousePosition.x * 0.02}px, ${mousePosition.y * 0.02}px)`
            }}
          />
          <div 
            className="absolute bottom-1/4 right-1/8 w-48 h-48 bg-gradient-to-br from-white/12 to-white/6 rounded-full blur-2xl animate-pulse"
            style={{
              animationDelay: '1s',
              animationDuration: '4s',
              transform: `translate(${mousePosition.x * -0.015}px, ${mousePosition.y * -0.015}px)`
            }}
          />
          <div 
            className="absolute top-1/2 right-1/4 w-24 h-24 bg-gradient-to-br from-white/20 to-white/10 rounded-full blur-lg animate-ping"
            style={{
              animationDelay: '2s',
              animationDuration: '2s',
              transform: `translate(${mousePosition.x * 0.025}px, ${mousePosition.y * 0.025}px)`
            }}
          />
          
          {/* Geometric Shapes with visible animations */}
          <div 
            className="absolute top-1/3 left-1/6 w-16 h-16 border-2 border-white/30 animate-spin"
            style={{
              animationDuration: '8s',
              animationDelay: '0s',
              transform: `translate(${mousePosition.x * 0.01}px, ${mousePosition.y * 0.01}px)`
            }}
          />
          <div 
            className="absolute bottom-1/3 right-1/5 w-20 h-20 border-2 border-white/25 rounded-xl animate-bounce"
            style={{
              animationDelay: '1s',
              animationDuration: '3s',
              transform: `translate(${mousePosition.x * -0.012}px, ${mousePosition.y * -0.012}px)`
            }}
          />
          <div 
            className="absolute top-2/3 left-1/3 w-12 h-12 bg-white/15 animate-pulse"
            style={{
              clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)',
              animationDelay: '2s',
              animationDuration: '3s',
              transform: `translate(${mousePosition.x * 0.008}px, ${mousePosition.y * 0.008}px)`
            }}
          />
          
          {/* Additional Floating Elements */}
          <div 
            className="absolute top-1/5 right-1/6 w-8 h-8 bg-white/25 rounded-full animate-bounce"
            style={{
              animationDelay: '0.5s',
              animationDuration: '2.5s'
            }}
          />
          <div 
            className="absolute bottom-1/5 left-1/8 w-6 h-6 bg-white/20 rounded-full animate-ping"
            style={{
              animationDelay: '1.5s',
              animationDuration: '2s'
            }}
          />
          <div 
            className="absolute top-3/4 right-1/3 w-10 h-10 border border-white/30 rotate-45 animate-spin"
            style={{
              animationDuration: '6s',
              animationDelay: '1s'
            }}
          />
          
          {/* Sophisticated Light Rays */}
          <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-white/15 to-transparent animate-pulse" style={{ animationDelay: '0s', animationDuration: '3s' }} />
          <div className="absolute top-0 right-1/3 w-px h-full bg-gradient-to-b from-transparent via-white/12 to-transparent animate-pulse" style={{ animationDelay: '1s', animationDuration: '4s' }} />
          <div className="absolute top-0 left-2/3 w-px h-full bg-gradient-to-b from-transparent via-white/10 to-transparent animate-pulse" style={{ animationDelay: '2s', animationDuration: '5s' }} />
        </div>
        
        {/* Enhanced Background with Advanced Parallax */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat will-change-transform transition-all duration-1000"
          style={{
            backgroundImage: `url(${heroSlides[heroIndex].image})`,
            transform: `translateY(${scrollY * 0.5}px) scale(1.1)`,
            filter: 'brightness(0.7) contrast(1.1)'
          }}
        >
          {/* Multi-layer gradient overlays */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-black/30"></div>
          <div className="absolute inset-0 bg-gradient-to-br from-transparent via-black/20 to-black/50"></div>
        </div>
        
        {/* Advanced Geometric Floating Elements */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Primary floating orbs */}
          <div 
            className="absolute top-1/4 left-1/6 w-40 h-40 bg-white/10 rounded-full blur-2xl animate-pulse"
            style={{
              transform: `translate(${mousePosition.x * 0.03}px, ${mousePosition.y * 0.03}px)`,
              animationDuration: '4s'
            }}
          />
          <div 
            className="absolute bottom-1/3 right-1/5 w-32 h-32 bg-cream-200/15 rounded-full blur-xl animate-pulse"
            style={{
              transform: `translate(${mousePosition.x * -0.02}px, ${mousePosition.y * -0.02}px)`,
              animationDelay: '2s',
              animationDuration: '6s'
            }}
          />
          {/* Geometric shapes */}
          <div 
            className="absolute top-1/2 left-1/12 w-16 h-16 border border-white/20 rotate-45 animate-pulse"
            style={{
              transform: `rotate(${scrollY * 0.1}deg) translate(${mousePosition.x * 0.01}px, ${mousePosition.y * 0.01}px)`,
              animationDelay: '3s'
            }}
          />
          <div 
            className="absolute bottom-1/4 right-1/12 w-12 h-12 bg-white/10 rotate-12 animate-pulse blur-sm"
            style={{
              transform: `rotate(${scrollY * -0.1}deg) translate(${mousePosition.x * -0.01}px, ${mousePosition.y * -0.01}px)`,
              animationDelay: '1s'
            }}
          />
        </div>
        
        {/* Enhanced Side Navigation Panel - Adaptive Colors */}
        <div className="fixed top-1/2 right-8 transform -translate-y-1/2 z-50 hidden lg:flex flex-col items-center space-y-8">
          {/* Section Navigation Dots */}
          <div className="flex flex-col items-center space-y-6">
            {[
              { id: 'hero', name: 'HOME', isDark: true },
              { id: 'signature-spaces', name: 'SPACES', isDark: false },
              { id: 'what-we-believe', name: 'PHILOSOPHY', isDark: true },
              { id: 'visual-journey', name: 'PORTFOLIO', isDark: false },
              { id: 'testimonials', name: 'TESTIMONIALS', isDark: false }
            ].map((section) => {
              const isActive = activeSection === section.id;
              // Use current active section to determine contrast, not individual section's isDark property
              const shouldUseDarkStyle = activeSection === 'hero' || activeSection === 'what-we-believe';
              
              return (
                <button
                  key={section.id}
                  onClick={() => scrollToSection(section.id)}
                  className="group relative flex items-center focus:outline-none"
                  aria-label={`Navigate to ${section.name} section`}
                >
                  {/* Main Dot - Universal Visibility */}
                  <div className={`w-3 h-3 rounded-full border-2 transition-all duration-500 shadow-lg backdrop-blur-sm ${
                    isActive 
                      ? shouldUseDarkStyle
                        ? 'bg-white border-white scale-125 shadow-white/80 drop-shadow-lg ring-1 ring-white/30' 
                        : 'bg-gray-900 border-gray-900 scale-125 shadow-gray-900/80 drop-shadow-lg ring-1 ring-gray-900/30'
                      : shouldUseDarkStyle
                        ? 'bg-white/15 border-white/90 hover:bg-white/25 hover:border-white hover:scale-110 shadow-white/60 ring-1 ring-white/20'
                        : 'bg-gray-900/15 border-gray-900/90 hover:bg-gray-900/25 hover:border-gray-900 hover:scale-110 shadow-gray-900/60 ring-1 ring-gray-900/30'
                  }`}>
                    {/* Active indicator inner dot */}
                    {isActive && (
                      <div className={`absolute inset-0 rounded-full animate-pulse ${
                        shouldUseDarkStyle ? 'bg-white' : 'bg-gray-900'
                      }`} />
                    )}
                  </div>

                  {/* Progress Ring for Active Section - Adaptive Colors */}
                  {isActive && (
                    <svg 
                      className="absolute -inset-2 w-7 h-7" 
                      viewBox="0 0 28 28"
                    >
                      <circle
                        cx="14"
                        cy="14"
                        r="12"
                        fill="none"
                        stroke={shouldUseDarkStyle ? "rgba(255,255,255,0.4)" : "rgba(0,0,0,0.4)"}
                        strokeWidth="1.5"
                      />
                      <circle
                        cx="14"
                        cy="14"
                        r="12"
                        fill="none"
                        stroke={shouldUseDarkStyle ? "white" : "#111827"}
                        strokeWidth="1.5"
                        filter={shouldUseDarkStyle ? "drop-shadow(0 0 2px rgba(255,255,255,0.5))" : "drop-shadow(0 0 2px rgba(0,0,0,0.3))"}
                        strokeOpacity={shouldUseDarkStyle ? "0.9" : "0.9"}
                        strokeLinecap="round"
                        strokeDasharray="75.4"
                        strokeDashoffset={75.4 - (scrollProgress * 75.4)}
                        className="transition-all duration-300"
                        style={{
                          transform: 'rotate(-90deg)',
                          transformOrigin: '14px 14px'
                        }}
                      />
                    </svg>
                  )}
                  
                  {/* Section Label - Adaptive Colors */}
                  <div className={`absolute right-8 px-4 py-2 backdrop-blur-sm text-sm tracking-[0.1em] font-light rounded-lg whitespace-nowrap transition-all duration-300 ${
                    shouldUseDarkStyle 
                      ? 'bg-black/90 text-white border border-white/10'
                      : 'bg-white/90 text-gray-900 border border-gray-900/10 shadow-lg'
                  } ${
                    isActive
                      ? 'opacity-100 translate-x-0'
                      : 'opacity-0 translate-x-4 group-hover:opacity-100 group-hover:translate-x-0'
                  }`}>
                    <span>{section.name}</span>
                    
                    {/* Arrow pointing to dot - Adaptive Colors */}
                    <div className="absolute left-full top-1/2 transform -translate-y-1/2">
                      <div className={`w-0 h-0 border-l-4 border-y-4 border-y-transparent ${
                        shouldUseDarkStyle 
                          ? 'border-l-black/90'
                          : 'border-l-white/90'
                      }`} />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
          
          {/* Connecting Line - Adaptive Colors */}
          <div className="relative w-px h-24">
            {/* Background line */}
            <div className={`absolute inset-0 bg-gradient-to-b transition-all duration-500 ${
              activeSection === 'hero' || activeSection === 'what-we-believe'
                ? 'from-white/40 via-white/20 to-transparent'
                : 'from-gray-900/40 via-gray-900/20 to-transparent'
            }`} />
            
            {/* Progress line */}
            <div 
              className={`absolute inset-x-0 top-0 bg-gradient-to-b transition-all duration-300 ease-out ${
                activeSection === 'hero' || activeSection === 'what-we-believe'
                  ? 'from-white to-white/60'
                  : 'from-gray-900 to-gray-900/60'
              }`}
              style={{ 
                height: `${Math.min(scrollProgress * 100, 100)}%` 
              }}
            />
          </div>
          
          {/* Social Links - Adaptive Colors */}
          <div className="flex flex-col items-center space-y-4">
            {[
              { icon: Instagram, label: 'Instagram', href: '#' },
              { icon: Phone, label: 'Contact', href: '/contact' },
              { icon: MessageCircle, label: 'Message', href: '/contact' }
            ].map((social) => {
              const Icon = social.icon;
              const shouldUseDarkSocialStyle = activeSection === 'hero' || activeSection === 'what-we-believe';
              
              return (
                social.href.startsWith('/') ? (
                  <Link 
                    key={social.label}
                    to={social.href}
                    className={`group relative p-2 transition-all duration-300 hover:scale-110 ${
                      shouldUseDarkSocialStyle
                        ? 'text-white/40 hover:text-white/80'
                        : 'text-gray-900/40 hover:text-gray-900/80'
                    }`}
                    aria-label={social.label}
                  >
                    <Icon size={16} className="transition-transform duration-300 group-hover:rotate-12" />
                    
                    {/* Hover background - Adaptive Colors */}
                    <div className={`absolute inset-0 rounded-full scale-0 group-hover:scale-100 transition-transform duration-300 ${
                      shouldUseDarkSocialStyle ? 'bg-white/10' : 'bg-gray-900/10'
                    }`} />
                    
                    {/* Tooltip - Adaptive Colors */}
                    <div className={`absolute right-12 top-1/2 transform -translate-y-1/2 px-3 py-1 backdrop-blur-sm text-xs tracking-wider rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap ${
                      shouldUseDarkSocialStyle
                        ? 'bg-black/90 text-white border border-white/10'
                        : 'bg-white/90 text-gray-900 border border-gray-900/10 shadow-lg'
                    }`}>
                      {social.label}
                      <div className="absolute left-full top-1/2 transform -translate-y-1/2">
                        <div className={`w-0 h-0 border-l-3 border-y-2 border-y-transparent ${
                          shouldUseDarkSocialStyle
                            ? 'border-l-black/90'
                            : 'border-l-white/90'
                        }`} />
                      </div>
                    </div>
                  </Link>
                ) : (
                  <a 
                    key={social.label}
                    href={social.href}
                    className={`group relative p-2 transition-all duration-300 hover:scale-110 ${
                      shouldUseDarkSocialStyle
                        ? 'text-white/40 hover:text-white/80'
                        : 'text-gray-900/40 hover:text-gray-900/80'
                    }`}
                    aria-label={social.label}
                  >
                  <Icon size={16} className="transition-transform duration-300 group-hover:rotate-12" />
                  
                  {/* Hover background - Adaptive Colors */}
                  <div className={`absolute inset-0 rounded-full scale-0 group-hover:scale-100 transition-transform duration-300 ${
                    shouldUseDarkSocialStyle ? 'bg-white/10' : 'bg-gray-900/10'
                  }`} />
                  
                  {/* Tooltip - Adaptive Colors */}
                  <div className={`absolute right-12 top-1/2 transform -translate-y-1/2 px-3 py-1 backdrop-blur-sm text-xs tracking-wider rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap ${
                    shouldUseDarkSocialStyle
                      ? 'bg-black/90 text-white border border-white/10'
                      : 'bg-white/90 text-gray-900 border border-gray-900/10 shadow-lg'
                  }`}>
                    {social.label}
                    <div className="absolute left-full top-1/2 transform -translate-y-1/2">
                      <div className={`w-0 h-0 border-l-3 border-y-2 border-y-transparent ${
                        shouldUseDarkSocialStyle
                          ? 'border-l-black/90'
                          : 'border-l-white/90'
                      }`} />
                    </div>
                  </div>
                </a>
                )
              );
            })}
          </div>
        </div>
        
        {/* Main Hero Content with Modern Typography */}
  <div className="relative z-20 w-full max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Left side - Main content */}
            <div className="text-white w-full">
              {/* Brand mark / Studio identifier */}
              <div className="overflow-hidden mb-6">
                <div className="flex items-center space-x-4 transform animate-slide-up" style={{ animationDelay: '0.1s' }}>
                  <div className="w-10 h-px bg-white/60" />
                  <span className="text-white/80 text-xs md:text-sm tracking-[0.3em] font-light uppercase">LL Cream Studio</span>
                </div>
              </div>
              {/* Elegant tagline */}
              <div className="mb-4 min-h-[1.5em]">
                <span
                  className={`block text-white/70 text-base md:text-lg font-light tracking-widest uppercase transition-opacity duration-500 ${showHeadline ? 'opacity-100' : 'opacity-0'}`}
                  style={{ letterSpacing: '0.2em', animationDelay: '0.15s' }}
                >
                  {heroSlides[heroIndex].tagline}
                </span>
              </div>
              
              {/* Enhanced Main Title with modern typography */}
              <div className="mb-8 w-full min-h-[5.5em]">
                <h1 className="font-serif font-semibold leading-[1.05] transform animate-slide-up w-full">
                  <span
                    className={`block text-3xl md:text-6xl xl:text-7xl tracking-tight mb-2 drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)] transition-opacity duration-500 ${showHeadline ? 'opacity-100' : 'opacity-0'}`}
                    style={{ animationDelay: '0.2s' }}
                  >
                    {heroSlides[heroIndex].headline}
                  </span>
                  <span className="block text-lg md:text-2xl lg:text-3xl text-white/90 font-light tracking-tight mb-2 drop-shadow-[0_2px_12px_rgba(0,0,0,0.35)]" style={{ animationDelay: '0.3s' }}>
                    Full-service interior design studio for turnkey, ready-to-move-in homes & offices.
                  </span>
                </h1>
              </div>
              
              {/* Enhanced Description */}
              <div className="overflow-hidden mb-10">
                <p className="text-base md:text-lg lg:text-xl text-white/80 font-light leading-relaxed max-w-xl transform animate-slide-up drop-shadow-[0_2px_8px_rgba(0,0,0,0.25)]" style={{ animationDelay: '0.5s' }}>
                  Where innovation, quality, and your vision meet.
                </p>
              </div>
              
              {/* Modern CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-6 transform animate-slide-up" style={{ animationDelay: '0.6s' }}>
                <Link
                  to="/designs"
                  className="group relative inline-flex items-center justify-center px-8 py-4 bg-white text-black transition-all duration-500 tracking-[0.15em] text-sm font-medium overflow-hidden border-2 border-transparent focus:outline-none focus:ring-2 focus:ring-white/80"
                  onClick={() => {
                    setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 100);
                  }}
                >
                  <span className="relative z-10">PORTFOLIO</span>
                  <ArrowRight size={16} className="ml-3 transition-transform duration-300 group-hover:translate-x-2 group-hover:scale-110" />
                  {/* Glowing border on hover */}
                  <div className="absolute inset-0 rounded bg-gradient-to-r from-gray-100 to-white opacity-0 group-hover:opacity-100 group-hover:shadow-[0_0_16px_4px_rgba(255,255,255,0.25)] transition-all duration-500 pointer-events-none" />
                </Link>
                <Link
                  to="/about"
                  className="group relative inline-flex items-center justify-center px-8 py-4 border-2 border-white/80 text-white transition-all duration-500 tracking-[0.15em] text-sm font-light overflow-hidden focus:outline-none focus:ring-2 focus:ring-white/80"
                >
                  <span className="relative z-10 transition-colors duration-500 group-hover:text-black">ABOUT US</span>
                  <ArrowRight size={16} className="ml-3 transition-transform duration-300 group-hover:translate-x-2 group-hover:scale-110 group-hover:text-black" />
                  {/* Glowing border on hover */}
                  <div className="absolute inset-0 rounded bg-white opacity-0 group-hover:opacity-100 group-hover:shadow-[0_0_16px_4px_rgba(255,255,255,0.25)] transition-all duration-500 pointer-events-none" />
                </Link>
              </div>
            </div>
            
            {/* Right side - Modern info panel */}
            <div className="hidden lg:flex flex-col justify-end h-full relative">
              {/* Floating info cards */}
              <div className="space-y-6 transform animate-slide-up" style={{ animationDelay: '0.7s' }}>
                {/* Stats card */}
                {/* <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center">
                      <div className="text-2xl font-serif font-medium text-white mb-1">150+</div>
                      <div className="text-white/70 text-xs tracking-[0.15em] uppercase">Projects</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-serif font-medium text-white mb-1">5+</div>
                      <div className="text-white/70 text-xs tracking-[0.15em] uppercase">Years</div>
                    </div>
                  </div>
                </div> */}
                
                {/* Quick contact */}
                <div className="bg-black/20 backdrop-blur-md rounded-2xl p-6 border border-white/10">
                  <h3 className="text-white font-medium mb-3 tracking-[0.1em]">Get In Touch</h3>
                  <p className="text-white/80 text-sm font-light mb-4 leading-relaxed">
                    Ready to transform your space? Let's discuss your vision.
                  </p>
                  <div className="flex flex-col gap-3">
                    <button
                      onClick={() => setIsBookingOpen(true)}
                      className="inline-flex items-center text-white/90 hover:text-white text-sm font-light tracking-[0.1em] group transition-colors duration-300"
                    >
                      <span>BOOK CONSULTATION</span>
                      <ArrowRight size={14} className="ml-2 transition-transform duration-300 group-hover:translate-x-1" />
                    </button>
                    <Link 
                      to="/contact" 
                      className="inline-flex items-center text-white/60 hover:text-white/90 text-xs font-light tracking-[0.1em] group transition-colors duration-300"
                    >
                      <span>Or get in touch</span>
                      <ArrowRight size={12} className="ml-2 transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Scroll Indicator */}
        {/* Hero carousel indicators */}
        <div className="absolute bottom-24 left-1/2 transform -translate-x-1/2 flex gap-3 z-30">
          {heroSlides.map((slide, idx) => (
            <button
              key={idx}
              onClick={() => { setHeroIndex(idx); setShowHeadline(false); setTimeout(() => setShowHeadline(true), 400); }}
              className={`w-3 h-3 rounded-full border-2 ${heroIndex === idx ? 'bg-white border-white' : 'bg-white/30 border-white/40'} transition-all duration-300`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white/70">
          <div className="flex flex-col items-center animate-bounce">
            <span className="text-xs tracking-[0.2em] mb-2 font-light">SCROLL TO DISCOVER</span>
            <div className="relative">
              <ArrowDown size={20} className="animate-pulse" />
              <div className="absolute -inset-2 bg-white/10 rounded-full animate-ping"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Signature Spaces - Luxury Gallery Section */}
      <section ref={signatureSpacesRef} data-section="signature-spaces" className="relative py-20 md:py-32 bg-gradient-to-b from-gray-50 to-white overflow-hidden">
        {/* Artistic Background Elements */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-gray-100/30 to-transparent"></div>
          <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-gradient-to-tr from-gray-50/50 to-transparent"></div>
          <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-gray-300 rounded-full animate-pulse"></div>
          <div className="absolute bottom-1/3 right-1/3 w-1 h-1 bg-gray-400 rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
        </div>
        
        <div className="max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 relative z-10">
          {/* Sophisticated Header */}
          <div className="text-center mb-24 relative">
            <div className="mb-8">
              <div className="inline-flex items-center gap-6 mb-6">
                <div className="w-16 h-px bg-gradient-to-r from-transparent via-gray-400 to-transparent"></div>
                <span className="text-gray-500 text-sm font-light tracking-[0.3em] uppercase">Interior Excellence</span>
                <div className="w-16 h-px bg-gradient-to-r from-transparent via-gray-400 to-transparent"></div>
              </div>
            </div>
            
            <h2 className="text-5xl md:text-7xl lg:text-8xl font-serif font-light text-gray-900 mb-8 tracking-tight relative">
              Signature
              <br className="md:hidden" />
              <span className="relative">
                Spaces
                <div className="absolute -bottom-2 left-0 w-full h-px bg-gradient-to-r from-gray-300 via-gray-600 to-gray-300 opacity-30"></div>
              </span>
            </h2>
            
            <p className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto font-light leading-relaxed mb-12">
              Where artistry meets functionality. Each space is a carefully orchestrated symphony of form, 
              <br className="hidden md:block" />
              texture, and light, designed to elevate the human experience.
            </p>
          </div>

          {/* Outstanding Collage-Style Showcase */}
          <div className="relative mb-24">
            {/* Masonry-inspired Collage Container */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {signatureSpaces.map((space, index) => {
                // Card size calculations
                const isLarge = space.size === 'large';
                const aspectRatio = isLarge ? 'aspect-[16/10]' : 'aspect-[4/3]'; // Adjusted ratio for large cards
                const spanClass = isLarge ? 'md:col-span-2' : 'md:col-span-1';
                
                // Format the index number for display
                const numberDisplay = String(index + 1).padStart(2, '0');
                const titleSize = 'text-3xl md:text-4xl lg:text-5xl';
                
                // Create subtle rotation variation based on index
                const rotation = index % 2 === 0 ? 'rotate-1' : '-rotate-1';
                const hoverRotation = 'hover:rotate-0';
                
                return (
                  <div
                    key={space.title}
                    className={`group relative transform transition-all duration-1000 hover:scale-[1.02] hover:z-10 ${spanClass}`}
                    style={{
                      animationDelay: `${index * 0.2 + 0.3}s`,
                      opacity: 0,
                      animation: 'slideInUp 1.6s cubic-bezier(0.16, 1, 0.3, 1) forwards'
                    }}
                  >
                    <Link to={space.path} className="block relative overflow-hidden shadow-xl group-hover:shadow-2xl transition-all duration-700 h-full">
                      {/* Card Container */}
                      <div className={`relative h-full overflow-hidden bg-gray-200 ${aspectRatio} rounded-2xl`}>
                        {/* Background Image */}
                        <img 
                          src={space.image}
                          alt={space.title}
                          className="absolute inset-0 w-full h-full object-cover object-center transform transition-transform duration-700 group-hover:scale-110"
                          style={{
                            objectPosition: space.title === 'KITCHEN' ? 'center 35%' : 
                                         space.title === 'OFFICE' ? 'center 60%' : 'center'
                          }}
                        />
                        
                        {/* Dynamic Gradient Overlays */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
                        <div className="absolute inset-0 bg-gradient-to-br from-black/40 via-transparent to-transparent group-hover:from-black/50 transition-all duration-500"></div>
                        
                        {/* Content Layout */}
                        <div className="absolute inset-0 flex flex-col justify-between p-6 md:p-8 z-20">
                          {/* Top Section */}
                          <div className="flex justify-between items-start">
                            {/* Category Badge */}
                            <div className="transform translate-y-0 opacity-100 transition-all duration-500">
                              <span className="inline-block px-3 py-1.5 bg-white/10 backdrop-blur-sm text-white/90 font-light tracking-[0.2em] uppercase text-sm rounded-full">
                                {space.title}
                              </span>
                            </div>
                            
                            {/* Number Badge */}
                            <div className="text-white/90 font-light text-sm tracking-widest">
                              {numberDisplay}
                            </div>
                          </div>
                          
                          {/* Bottom Section */}
                          <div>
                            <h3 className={`font-playfair text-white mb-3 ${titleSize}`}>
                              {space.headline}
                            </h3>
                            <p className="text-white/90 text-base md:text-lg mb-6 max-w-md">
                              {space.description}
                            </p>
                            <div className="flex items-center text-white group/btn">
                              <span className="text-sm tracking-[0.2em] uppercase mr-3">Explore</span>
                              <div className="w-8 h-8 rounded-full border border-white/60 flex items-center justify-center group-hover/btn:bg-white/10 transition-all duration-300">
                                <ArrowRight size={14} className="transform group-hover/btn:translate-x-0.5 transition-transform duration-300" />
                              </div>
                            </div>
                          </div>
                        </div>
                        
                        {/* Decorative Elements Container */}
                        <div className="pointer-events-none">
                          {/* Border Accent */}
                          <div className={`absolute inset-0 border-2 border-white/0 group-hover:border-white/20 transition-all duration-500 ${
                            isLarge ? 'rounded-3xl' : 'rounded-2xl'
                          }`}></div>
                          
                          {/* Corner Accent */}
                          <div className={`absolute top-0 right-0 border-r-2 border-t-2 border-white/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${
                            isLarge ? 'w-24 h-24 rounded-tr-3xl' : 'w-16 h-16 rounded-tr-2xl'
                          }`}></div>
                          
                          {/* Shadow Effect */}
                          <div className="absolute -inset-1 bg-gradient-to-br from-black/20 via-transparent to-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 blur-xl"></div>
                          
                          {/* Premium Shadow */}
                          <div className={`absolute -bottom-8 left-8 right-8 bg-black/20 blur-2xl opacity-0 group-hover:opacity-70 transition-opacity duration-700 rounded-full ${
                            isLarge ? 'h-8' : 'h-6'
                          }`}></div>
                        </div>
                      </div>
                    </Link>
                  </div>
                );
              })}
              
              {/* Floating Decorative Elements for Collage */}
              <div className="absolute -top-4 -left-4 w-8 h-8 bg-cream-200/30 rounded-full animate-pulse" style={{ animationDelay: '2s' }}></div>
              <div className="absolute top-1/3 -right-6 w-6 h-6 bg-gray-400/20 rounded-full animate-bounce" style={{ animationDelay: '3s' }}></div>
              <div className="absolute -bottom-6 left-1/3 w-4 h-4 bg-black/10 rounded-full animate-pulse" style={{ animationDelay: '4s' }}></div>
              <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-white/40 rounded-full animate-ping" style={{ animationDelay: '5s' }}></div>
            </div>
          </div>
          
          {/* Luxury Stats & Credentials */}
          <div className="relative mb-20">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gray-100/50 to-transparent"></div>
            <div className="relative grid grid-cols-2 lg:grid-cols-4 gap-12 py-16">
              {[
                { number: '200+', label: 'Luxury Projects', subtitle: 'Completed Worldwide' },
                { number: '15+', label: 'Years of Excellence', subtitle: 'In Premium Design' },
                { number: '98%', label: 'Client Satisfaction', subtitle: 'Exceeding Expectations' },
                { number: '40+', label: 'Design Awards', subtitle: 'International Recognition' }
              ].map((stat, index) => (
                <div key={index} className="text-center group cursor-default">
                  <div className="text-4xl md:text-5xl font-serif font-light text-gray-900 mb-2 group-hover:text-gray-700 transition-colors duration-300">
                    {stat.number}
                  </div>
                  <div className="text-sm font-medium text-gray-700 tracking-[0.15em] uppercase mb-1">
                    {stat.label}
                  </div>
                  <div className="text-xs text-gray-500 font-light">
                    {stat.subtitle}
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Elegant Call-to-Action */}
          <div className="text-center">
            <div className="inline-flex flex-col items-center">
              <Link
                to="/designs"
                className="group inline-flex items-center gap-4 px-12 py-5 bg-gray-900 hover:bg-black text-white transition-all duration-500 tracking-[0.15em] text-sm font-light uppercase relative overflow-hidden"
                onClick={() => {
                  // Scroll to top after navigation
                  setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 100);
                }}
              >
                <span className="relative z-10">View Complete Portfolio</span>
                <div className="relative z-10 w-8 h-8 border border-white/30 rounded-full flex items-center justify-center transition-all duration-300 group-hover:border-white group-hover:rotate-45">
                  <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-0.5" />
                </div>
                
                {/* Hover Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-gray-800 to-gray-900 transform scale-x-0 origin-left transition-transform duration-500 group-hover:scale-x-100"></div>
              </Link>
              
              <p className="text-gray-500 text-sm font-light mt-6 tracking-[0.05em]">
                Discover {signatureSpaces.length} meticulously crafted design categories
              </p>
            </div>
          </div>
        </div>
        
        {/* Enhanced CSS Animations */}
        <style>{`
          @keyframes slideInUp {
            from {
              opacity: 0;
              transform: translateY(60px) scale(0.95);
            }
            to {
              opacity: 1;
              transform: translateY(0) scale(1);
            }
          }
          
          .group:hover .animate-pulse {
            animation-play-state: paused;
          }
          
          /* Professional Hero Section Animations */
          @keyframes float-slow {
            0%, 100% {
              transform: translateY(0px) rotate(0deg);
            }
            50% {
              transform: translateY(-20px) rotate(3deg);
            }
          }
          
          @keyframes float-medium {
            0%, 100% {
              transform: translateY(0px) scale(1) rotate(0deg);
            }
            33% {
              transform: translateY(-15px) scale(1.05) rotate(-2deg);
            }
            66% {
              transform: translateY(10px) scale(0.95) rotate(2deg);
            }
          }
          
          @keyframes float-fast {
            0%, 100% {
              transform: translateY(0px) rotate(0deg);
            }
            25% {
              transform: translateY(-10px) rotate(1deg);
            }
            75% {
              transform: translateY(15px) rotate(-1deg);
            }
          }
          
          @keyframes float-rotate {
            0% {
              transform: rotate(45deg) translateY(0px);
            }
            25% {
              transform: rotate(50deg) translateY(-8px);
            }
            50% {
              transform: rotate(40deg) translateY(-12px);
            }
            75% {
              transform: rotate(55deg) translateY(-5px);
            }
            100% {
              transform: rotate(45deg) translateY(0px);
            }
          }
          
          @keyframes float-rotate-reverse {
            0% {
              transform: rotate(-30deg) translateY(0px) scale(1);
            }
            33% {
              transform: rotate(-25deg) translateY(-10px) scale(1.1);
            }
            66% {
              transform: rotate(-35deg) translateY(8px) scale(0.9);
            }
            100% {
              transform: rotate(-30deg) translateY(0px) scale(1);
            }
          }
          
          @keyframes float-subtle {
            0%, 100% {
              transform: translateY(0px) rotate(12deg) scale(1);
            }
            50% {
              transform: translateY(-5px) rotate(15deg) scale(1.05);
            }
          }
          
          @keyframes pulse-slow {
            0%, 100% {
              opacity: 0.3;
            }
            50% {
              opacity: 0.8;
            }
          }
          
          @keyframes slide-up {
            from {
              opacity: 0;
              transform: translateY(40px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          
          @keyframes zoom-in {
            from {
              opacity: 0;
              transform: scale(0.8) rotateY(10deg);
            }
            to {
              opacity: 1;
              transform: scale(1) rotateY(0deg);
            }
          }
          
          @keyframes fade-in {
            from {
              opacity: 0;
            }
            to {
              opacity: 1;
            }
          }
          
          /* Apply animations */
          .animate-float-slow {
            animation: float-slow 6s ease-in-out infinite;
          }
          
          .animate-float-medium {
            animation: float-medium 8s ease-in-out infinite;
          }
          
          .animate-float-fast {
            animation: float-fast 4s ease-in-out infinite;
          }
          
          .animate-float-rotate {
            animation: float-rotate 10s ease-in-out infinite;
          }
          
          .animate-float-rotate-reverse {
            animation: float-rotate-reverse 12s ease-in-out infinite;
          }
          
          .animate-float-subtle {
            animation: float-subtle 5s ease-in-out infinite;
          }
          
          .animate-pulse-slow {
            animation: pulse-slow 4s ease-in-out infinite;
          }
          
          .animate-slide-up {
            animation: slide-up 1s ease-out forwards;
          }
          
          .animate-zoom-in {
            animation: zoom-in 1.2s ease-out forwards;
          }
          
          .animate-fade-in {
            animation: fade-in 1s ease-out forwards;
          }
          
          /* Enhanced entrance animations for hero content */
          .hero-content {
            animation-fill-mode: forwards;
            opacity: 0;
          }
          
          .hero-content.animate {
            animation: slide-up 1.2s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          }
          
          /* Staggered animation delays */
          .stagger-1 { animation-delay: 0.1s; }
          .stagger-2 { animation-delay: 0.2s; }
          .stagger-3 { animation-delay: 0.3s; }
          .stagger-4 { animation-delay: 0.4s; }
          .stagger-5 { animation-delay: 0.5s; }
          .stagger-6 { animation-delay: 0.6s; }
          .stagger-7 { animation-delay: 0.7s; }
        `}</style>
      </section>

      {/* Enhanced What We Believe */}
      <section ref={whatWeBelieveRef} data-section="what-we-believe" className="relative min-h-screen py-32 overflow-hidden bg-black">
        {/* Dark Background with Parallax */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat will-change-transform"
          style={{
            backgroundImage: 'url(/kitchen-10.jpg)',
            transform: `translateY(${scrollY * 0.2}px) scale(1.05)`,
            filter: 'brightness(0.3) contrast(1.2)'
          }}
        >
          {/* Multi-layer gradient overlays */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/70 to-black/50"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-black/50"></div>
        </div>
        
        {/* Dynamic Background Particles */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(15)].map((_, i) => (
            <div
              key={i}
              className="absolute bg-white/8 rounded-full animate-pulse"
              style={{
                width: `${Math.random() * 4 + 2}px`,
                height: `${Math.random() * 4 + 2}px`,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 4}s`,
                animationDuration: `${3 + Math.random() * 5}s`
              }}
            />
          ))}
        </div>
        
        {/* Floating Elements */}
        <div className="absolute inset-0 pointer-events-none">
          <div 
            className="absolute top-1/4 right-1/6 w-40 h-40 bg-white/10 rounded-full blur-2xl animate-pulse"
            style={{
              transform: `translate(${mousePosition.x * 0.025}px, ${mousePosition.y * 0.025}px)`,
              animationDuration: '5s'
            }}
          />
          <div 
            className="absolute bottom-1/3 left-1/5 w-28 h-28 bg-white/6 rounded-full blur-xl animate-pulse"
            style={{
              transform: `translate(${mousePosition.x * -0.02}px, ${mousePosition.y * -0.02}px)`,
              animationDelay: '3s',
              animationDuration: '7s'
            }}
          />
        </div>
        
        <div className="max-w-[1600px] mx-auto px-6 lg:px-8 xl:px-12 relative z-10">
          <div className="grid lg:grid-cols-2 xl:grid-cols-5 gap-16 lg:gap-20 xl:gap-24 items-center">
            {/* Hero-Style Text Content */}
            <div className="relative xl:col-span-3">
              {/* Brand mark */}
              <div className="overflow-hidden mb-8">
                <div className="flex items-center space-x-4 transform animate-slide-up" style={{ animationDelay: '0.1s' }}>
                  <div className="w-12 h-px bg-white/60" />
                  <span className="text-white/80 text-sm tracking-[0.3em] font-light uppercase">Our Philosophy</span>
                </div>
              </div>
              
              <div className="overflow-hidden mb-12">
                <h2 className="font-serif text-4xl md:text-6xl lg:text-7xl font-medium tracking-tight text-white leading-[0.9] transform animate-slide-up" style={{ animationDelay: '0.2s' }}>
                  What We Believe
                </h2>
              </div>
              
              <div className="space-y-8">
                {[
                  "LL Cream Studio crafts experiences through design, believing that every space should tell a story that resonates with the soul of its inhabitants.",
                  "We don't just arrange furniture or select colors—we curate environments that reflect your essence, enhance your daily rituals, and create lasting memories.",
                  "Our approach is rooted in the philosophy that true luxury lies not in excess, but in the perfect balance of beauty, function, and personal meaning."
                ].map((text, index) => (
                  <div key={index} className="overflow-hidden">
                    <p className="text-lg md:text-xl leading-relaxed text-white/90 font-light transform animate-slide-up" style={{ animationDelay: `${0.3 + index * 0.1}s` }}>
                      {text}
                    </p>
                  </div>
                ))}
              </div>
              
              {/* Hero-style CTA */}
              <div className="mt-12 transform animate-slide-up" style={{ animationDelay: '0.7s' }}>
                <Link
                  to="/about"
                  className="group relative inline-flex items-center justify-center px-8 py-4 border-2 border-white/80 text-white hover:border-white transition-all duration-500 tracking-[0.15em] text-sm font-light overflow-hidden"
                >
                  <span className="relative z-10 transition-colors duration-500 group-hover:text-black">LEARN MORE</span>
                  <ArrowRight size={16} className="ml-3 relative z-10 transition-all duration-500 group-hover:translate-x-1 group-hover:text-black" />
                  
                  {/* Fill effect */}
                  <div className="absolute inset-0 bg-white transform scale-y-0 origin-bottom transition-transform duration-500 group-hover:scale-y-100" />
                </Link>
              </div>
              
              {/* Decorative Element */}
              <div className="mt-12 transform animate-slide-up" style={{ animationDelay: '0.8s' }}>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-px bg-gradient-to-r from-white/60 to-transparent" />
                  <Sparkles size={16} className="text-white/60" />
                  <div className="w-12 h-px bg-gradient-to-l from-white/60 to-transparent" />
                </div>
              </div>
            </div>
            
            {/* Enhanced Image with Floating Effects */}
            <div className="relative transform animate-zoom-in xl:col-span-2" style={{ animationDelay: '0.3s' }}>
              {/* Floating Frame */}
              <div className="absolute -inset-4 bg-gradient-to-r from-white to-cream-200 rounded-3xl transform rotate-1 shadow-xl" />
              <div className="absolute -inset-2 bg-white rounded-2xl transform -rotate-1 shadow-lg" />
              
              {/* Main Image Container */}
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-2xl group">
                <img
                  src="/shelves-design.jpg"
                  alt="Studio philosophy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                
                {/* Glassmorphism Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Floating Quote */}
                <div className="absolute top-6 left-6 right-6 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-100">
                  <div className="bg-white/90 backdrop-blur-sm rounded-xl p-4 shadow-lg">
                    <p className="text-sm font-light text-gray-700 italic">
                      "Design is the silent ambassador of your brand."
                    </p>
                  </div>
                </div>
              </div>
              
              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 w-8 h-8 bg-cream-300 rounded-full animate-bounce" style={{ animationDelay: '1s' }} />
              <div className="absolute -bottom-6 -left-6 w-12 h-12 bg-white/80 rounded-full animate-pulse" style={{ animationDelay: '2s' }} />
            </div>
          </div>
        </div>
      </section>

      {/* Stunning Visual Journey Section */}
      <section ref={visualJourneyRef} data-section="visual-journey" className="py-20 md:py-32 bg-gradient-to-b from-gray-50 via-white to-cream-50/30 relative overflow-hidden">
        {/* Sophisticated Background Elements */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Geometric patterns */}
          <div className="absolute top-0 left-0 w-full h-full opacity-[0.02]">
            <div className="absolute top-1/4 left-1/6 w-96 h-96 border border-black rounded-full" />
            <div className="absolute bottom-1/4 right-1/6 w-64 h-64 border border-black rotate-45" style={{ borderRadius: '30%' }} />
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 border border-black rotate-12" />
          </div>
          
          {/* Floating elements */}
          <div className="absolute top-1/5 left-1/12 w-3 h-3 bg-black/10 rounded-full animate-pulse" style={{ animationDelay: '0s', animationDuration: '3s' }} />
          <div className="absolute bottom-1/4 right-1/12 w-2 h-2 bg-gray-400/20 rounded-full animate-pulse" style={{ animationDelay: '1.5s', animationDuration: '4s' }} />
          <div className="absolute top-2/3 left-1/4 w-1.5 h-1.5 bg-black/15 rounded-full animate-pulse" style={{ animationDelay: '3s', animationDuration: '5s' }} />
          
          {/* Gradient orbs */}
          <div className="absolute top-1/6 right-1/5 w-80 h-80 bg-gradient-to-r from-cream-100/30 to-gray-100/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '0s', animationDuration: '12s' }} />
          <div className="absolute bottom-1/5 left-1/8 w-60 h-60 bg-gradient-to-r from-gray-50/40 to-cream-200/10 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '6s', animationDuration: '10s' }} />
        </div>
        
        <div className="max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 relative z-10">
          {/* Luxurious Header */}
          <div className="text-center mb-16 md:mb-24">
            {/* Sophisticated brand mark */}
            <div className="mb-8">
              <div className="inline-flex items-center gap-8 mb-6">
                <div className="w-20 h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent" />
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-black rounded-full" />
                  <span className="text-gray-500 text-sm font-light tracking-[0.4em] uppercase">Portfolio Showcase</span>
                  <div className="w-2 h-2 bg-black rounded-full" />
                </div>
                <div className="w-20 h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent" />
              </div>
            </div>
            
            {/* Enhanced main title */}
            <div className="overflow-hidden mb-8">
              <h2 className="font-serif text-4xl md:text-6xl lg:text-7xl xl:text-8xl font-light text-gray-900 mb-6 tracking-tight leading-[0.9] transform animate-slide-up relative">
                <span className="relative z-10 inline-block">
                  A Visual
                  {/* Elegant accent */}
                  <div className="absolute -top-4 -right-6 w-8 h-8 border border-gray-200 rotate-45 opacity-30" />
                </span>
                <br />
                <span className="relative z-10 inline-block">
                  Journey
                  {/* Decorative underline */}
                  <div className="absolute -bottom-3 left-0 w-full h-px bg-gradient-to-r from-transparent via-gray-400 to-transparent opacity-40" />
                  <div className="absolute -bottom-4 left-1/4 w-1/2 h-px bg-gradient-to-r from-transparent via-black to-transparent opacity-60" />
                </span>
              </h2>
            </div>
            
            {/* Enhanced description */}
            <div className="overflow-hidden mb-12">
              <p className="text-lg md:text-xl lg:text-2xl text-gray-600 max-w-4xl mx-auto font-light leading-relaxed transform animate-slide-up" style={{ animationDelay: '0.2s' }}>
                Discover the artistry behind each space we create, where every detail tells a story 
                <br className="hidden md:block" />
                of refined living and timeless elegance.
              </p>
            </div>
            
            {/* Sophisticated stats counter */}
            <div className="transform animate-slide-up" style={{ animationDelay: '0.4s' }}>
              <div className="inline-flex items-center gap-8 px-8 py-4 bg-white/80 backdrop-blur-md rounded-2xl shadow-lg border border-gray-100/50">
                <div className="text-center group cursor-default">
                  <div className="text-2xl md:text-3xl font-serif font-medium text-black mb-1 group-hover:text-gray-600 transition-colors duration-300">06</div>
                  <div className="text-xs tracking-[0.2em] text-gray-500 uppercase font-medium">Featured Projects</div>
                </div>
                <div className="w-px h-12 bg-gradient-to-b from-transparent via-gray-200 to-transparent" />
                <div className="text-center group cursor-default">
                  <div className="text-2xl md:text-3xl font-serif font-medium text-black mb-1 group-hover:text-gray-600 transition-colors duration-300">150+</div>
                  <div className="text-xs tracking-[0.2em] text-gray-500 uppercase font-medium">Total Designs</div>
                </div>
                <div className="w-px h-12 bg-gradient-to-b from-transparent via-gray-200 to-transparent" />
                <div className="text-center group cursor-default">
                  <div className="text-2xl md:text-3xl font-serif font-medium text-black mb-1 group-hover:text-gray-600 transition-colors duration-300">5</div>
                  <div className="text-xs tracking-[0.2em] text-gray-500 uppercase font-medium">Years Excellence</div>
                </div>
              </div>
            </div>
          </div>

          {/* Enhanced Carousel Container */}
          <div className="relative max-w-[1400px] mx-auto">
            {/* Navigation Arrows */}
            <button 
              onClick={() => setCurrentSlide((prev) => (prev - 1 + lookbookImages.length) % lookbookImages.length)}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 z-20 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-110 flex items-center justify-center group"
            >
              <ArrowRight size={20} className="text-gray-800 rotate-180 transition-transform group-hover:-translate-x-0.5" />
            </button>
            <button 
              onClick={() => setCurrentSlide((prev) => (prev + 1) % lookbookImages.length)}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 z-20 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-110 flex items-center justify-center group"
            >
              <ArrowRight size={20} className="text-gray-800 transition-transform group-hover:translate-x-0.5" />
            </button>

            {/* Main Carousel - Enhanced */}
            <div 
              className="relative overflow-hidden rounded-3xl shadow-2xl hover:shadow-3xl transition-all duration-500 cursor-grab active:cursor-grabbing group bg-black/5"
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
            >
              {/* Enhanced border glow effect */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-white/10 via-transparent to-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              {/* Premium frame effect */}
              <div className="absolute inset-2 rounded-2xl border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div 
                className="flex transition-transform duration-1000 ease-out"
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
              >
                {lookbookImages.map((item, index) => (
                  <div
                    key={index}
                    className="w-full flex-shrink-0 relative group/slide"
                  >
                    <div className="relative aspect-[21/9] overflow-hidden">
                      {/* Enhanced image with multiple layers */}
                      <div className="absolute inset-0">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-cover transition-all duration-1000 group-hover/slide:scale-105 group-hover:scale-[1.02]"
                        />
                        {/* Image overlay for depth */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10" />
                      </div>
                      
                      {/* Enhanced Gradient Overlays for Better Text Readability */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                      <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/20 to-transparent" />
                      <div className="absolute inset-0 bg-gradient-to-br from-transparent via-black/10 to-black/30" />
                      
                      {/* Enhanced Content Area - Fixed Positioning */}
                      <div className="absolute inset-0 flex items-end p-8 md:p-16">
                        <div className="max-w-4xl">
                          {/* Category Badge - Always Visible */}
                          <div className="mb-6">
                            <span className="inline-flex items-center gap-2 px-6 py-3 bg-white/20 backdrop-blur-md text-white text-sm tracking-[0.2em] font-medium rounded-full border border-white/30 shadow-lg">
                              <Star size={12} className="opacity-80" />
                              {item.category}
                            </span>
                          </div>
                          
                          {/* Enhanced Title - Always Visible */}
                          <div className="mb-6">
                            <h3 className="font-serif text-4xl md:text-6xl lg:text-7xl font-medium text-white tracking-tight leading-[0.85] drop-shadow-lg">
                              {item.title}
                            </h3>
                          </div>
                          
                          {/* Enhanced Description - Always Visible */}
                          <div className="mb-8">
                            <p className="text-lg md:text-2xl text-white/95 font-light leading-relaxed max-w-3xl drop-shadow-sm">
                              {item.description}
                            </p>
                          </div>
                          
                          {/* Interactive CTA - Always Visible */}
                          <div>
                            <Link 
                              to="/designs" 
                              className="inline-flex items-center gap-4 px-8 py-4 bg-white/20 backdrop-blur-md hover:bg-white/30 text-white transition-all duration-300 rounded-full border border-white/30 hover:border-white/50 group/cta shadow-lg hover:shadow-xl"
                            >
                              <span className="text-lg font-light tracking-[0.1em]">Explore This Design</span>
                              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center transition-all duration-300 group-hover/cta:bg-white/30 group-hover/cta:rotate-45">
                                <ArrowRight size={16} className="transition-transform duration-300" />
                              </div>
                            </Link>
                          </div>
                        </div>
                      </div>

                      {/* Enhanced Slide Number */}
                      <div className="absolute top-8 right-8 flex items-center gap-4">
                        <div className="px-4 py-2 bg-black/30 backdrop-blur-sm rounded-full text-white/80 font-light text-sm tracking-[0.2em] border border-white/20">
                          {String(index + 1).padStart(2, '0')} / {String(lookbookImages.length).padStart(2, '0')}
                        </div>
                      </div>
                      
                      {/* Enhanced Decorative Elements */}
                      <div className="absolute top-0 left-0 w-20 h-20 border-l-2 border-t-2 border-white/30 rounded-tl-3xl" />
                      <div className="absolute bottom-0 right-0 w-20 h-20 border-r-2 border-b-2 border-white/30 rounded-br-3xl" />
                      <div className="absolute top-8 left-8 w-2 h-2 bg-white/40 rounded-full animate-pulse" />
                      <div className="absolute bottom-8 right-8 w-2 h-2 bg-white/40 rounded-full animate-pulse" style={{ animationDelay: '1s' }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Enhanced Carousel Controls */}
            <div className="flex justify-center items-center mt-12 gap-8">
              {/* Stylized Indicators */}
              <div className="flex items-center gap-2">
                {lookbookImages.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`transition-all duration-500 hover:scale-110 ${
                      index === currentSlide 
                        ? 'w-12 h-3 bg-black rounded-full shadow-lg' 
                        : 'w-3 h-3 bg-gray-300 rounded-full hover:bg-gray-500'
                    }`}
                  />
                ))}
              </div>
              
              {/* Vertical divider */}
              <div className="w-px h-8 bg-gray-200" />
              
              {/* Enhanced Progress Display */}
              <div className="flex items-center gap-4">
                <div className="text-sm text-gray-500 font-light tracking-[0.1em]">
                  {String(currentSlide + 1).padStart(2, '0')} of {String(lookbookImages.length).padStart(2, '0')}
                </div>
                <div className="w-24 bg-gray-200 rounded-full h-1 overflow-hidden">
                  <div 
                    className="bg-gradient-to-r from-black to-gray-600 h-full rounded-full transition-all duration-1000 ease-out"
                    style={{ width: `${((currentSlide + 1) / lookbookImages.length) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Enhanced CTA Section */}
          <div className="text-center mt-20">
            <div className="transform animate-slide-up" style={{ animationDelay: '0.6s' }}>
              <Link
                to="/designs"
                className="group inline-flex items-center gap-4 px-12 py-5 bg-gradient-to-r from-black to-gray-800 text-white hover:from-gray-800 hover:to-black transition-all duration-500 tracking-[0.15em] text-sm font-medium rounded-full shadow-xl hover:shadow-2xl hover:scale-105"
                onClick={() => {
                  // Scroll to top after navigation
                  setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 100);
                }}
              >
                <span>VIEW FULL COLLECTION</span>
                <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center transition-all duration-300 group-hover:bg-white/30 group-hover:rotate-45">
                  <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-0.5" />
                </div>
              </Link>
            </div>
            
            {/* Additional info */}
            <p className="text-gray-500 text-sm font-light mt-6 tracking-[0.1em]">
              Discover all {lookbookImages.length} featured projects in our complete portfolio
            </p>
          </div>
        </div>
      </section>

      {/* Step Into Our Space */}
      <section className="relative py-32 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(/beds-overview.jpg)'
          }}
        >
          <div className="absolute inset-0 bg-black/50"></div>
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center text-white">
          <h2 className="font-serif text-4xl md:text-5xl font-medium mb-6 tracking-tight animate-fade-in">
            Step Into Our Space
          </h2>
          <p className="text-xl mb-12 font-light tracking-wide opacity-90 animate-slide-up">
            Visit our studio and experience design come to life
          </p>
          <Link
            to="/studio"
            className="inline-flex items-center px-10 py-4 bg-white text-black hover:bg-gray-100 transition-all duration-300 tracking-[0.15em] text-sm font-medium"
          >
            PLAN A VISIT
          </Link>
        </div>
      </section>

      {/* Enhanced Client Testimonials */}
      <section ref={testimonialsRef} data-section="testimonials" className="py-32 bg-gradient-to-b from-white to-cream-50 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23000000' fill-opacity='0.05'%3E%3Cpolygon points='50 0 60 40 100 50 60 60 50 100 40 60 0 50 40 40'/%3E%3C/g%3E%3C/svg%3E")`
          }} />
        </div>
        
        <div className="max-w-[1400px] mx-auto px-6 lg:px-8 xl:px-12 relative">
          <div className="text-center mb-20">
            <div className="overflow-hidden mb-6">
              <h2 className="font-serif text-3xl md:text-5xl font-medium tracking-tight transform animate-slide-up">
                Our Clients Say...
              </h2>
            </div>
            <div className="overflow-hidden">
              <p className="text-lg text-gray-600 max-w-2xl mx-auto font-light transform animate-slide-up" style={{ animationDelay: '0.2s' }}>
                Words from those who've experienced our design philosophy firsthand
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-10 lg:gap-12 xl:gap-16">
            {testimonials.map((testimonial, index) => (
              <div 
                key={index} 
                className="group relative transform animate-slide-up" 
                style={{ animationDelay: `${index * 0.2}s` }}
                onMouseEnter={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const x = mousePosition.x - rect.left;
                  const y = mousePosition.y - rect.top;
                  e.currentTarget.style.transform = `translate(${(x - rect.width/2) * 0.01}px, ${(y - rect.height/2) * 0.01}px)`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translate(0, 0)';
                }}
              >
                {/* Card Background with Glassmorphism */}
                <div className="absolute inset-0 bg-white/60 backdrop-blur-sm rounded-3xl shadow-lg group-hover:shadow-2xl transition-all duration-500 transform group-hover:-translate-y-2" />
                <div className="absolute inset-0 bg-gradient-to-br from-white/80 to-cream-50/80 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Content */}
                <div className="relative p-8 lg:p-10">
                  {/* Quote Icon */}
                  <div className="absolute -top-4 left-8">
                    <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300">
                      <span className="text-white text-lg font-serif">"</span>
                    </div>
                  </div>
                  
                  {/* Quote */}
                  <blockquote className="font-serif text-xl md:text-2xl font-light italic leading-relaxed text-gray-800 mb-8 pt-4">
                    {testimonial.quote}
                  </blockquote>
                  
                  {/* Author Info */}
                  <div className="flex items-center gap-4">
                    {/* Avatar Placeholder */}
                    <div className="w-12 h-12 bg-gradient-to-br from-cream-200 to-cream-300 rounded-full flex items-center justify-center">
                      <span className="text-sm font-medium text-gray-600">
                        {testimonial.author.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    
                    {/* Author Details */}
                    <div>
                      <cite className="text-gray-800 font-medium not-italic block">
                        {testimonial.author}
                      </cite>
                      <span className="text-gray-500 text-sm tracking-[0.1em]">
                        {testimonial.location}
                      </span>
                    </div>
                    
                    {/* Star Rating */}
                    <div className="ml-auto flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={14} className="text-yellow-400 fill-current" />
                      ))}
                    </div>
                  </div>
                  
                  {/* Floating Decoration */}
                  <div className="absolute top-4 right-4 w-2 h-2 bg-cream-300 rounded-full animate-pulse" style={{ animationDelay: `${index * 0.5}s` }} />
                </div>
                
                {/* Bottom Glow */}
                <div className="absolute -bottom-2 left-4 right-4 h-4 bg-black/10 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-cream-100 border-t border-gray-200 py-16">
        <div className="max-w-[1600px] mx-auto px-6 lg:px-8 xl:px-12">
          <div className="grid md:grid-cols-2 gap-12 mb-12">
            <div>
              <h3 className="font-serif text-xl font-medium tracking-[0.15em] mb-4">
                LL CREAM STUDIO
              </h3>
              <p className="text-gray-600 font-light leading-relaxed max-w-md">
                Crafting timeless interiors that reflect your essence through thoughtful design and personal curation.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-4 gap-6 lg:gap-8 xl:gap-10">
              <div>
                <h4 className="font-medium tracking-[0.1em] text-sm mb-4">EXPLORE</h4>
                <div className="space-y-3">
                  <Link to="/designs" className="block text-gray-600 hover:text-black transition-colors text-sm font-light">Designs</Link>
                  <Link to="/studio" className="block text-gray-600 hover:text-black transition-colors text-sm font-light">Studio</Link>
                  <Link to="/about" className="block text-gray-600 hover:text-black transition-colors text-sm font-light">About</Link>
                  <Link to="/contact" className="block text-gray-600 hover:text-black transition-colors text-sm font-light">Contact</Link>
                </div>
              </div>
              
              <div>
                <h4 className="font-medium tracking-[0.1em] text-sm mb-4">CONNECT</h4>
                <div className="flex space-x-4">
                  <a href="#" className="text-gray-600 hover:text-black transition-colors">
                    <Instagram size={20} />
                  </a>
                  <a href="#" className="text-gray-600 hover:text-black transition-colors">
                    <MessageCircle size={20} />
                  </a>
                  <a href="tel:+1234567890" className="text-gray-600 hover:text-black transition-colors">
                    <Phone size={20} />
                  </a>
                </div>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-300 pt-8 text-center">
            <p className="text-gray-500 text-sm font-light tracking-[0.1em]">
              © 2024 LL CREAM STUDIO. ALL RIGHTS RESERVED.
            </p>
          </div>
        </div>
      </footer>

      {/* Enhanced Consultation Booking Modal */}
      <EnhancedConsultationBooking
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
      />

    </div>
  );
};

export default Home;