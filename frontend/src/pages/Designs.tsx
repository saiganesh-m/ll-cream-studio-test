import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, MapPin, Eye, Heart, Bookmark, Share2, ArrowDown } from 'lucide-react';
import SmartFilter, { FilterOptions } from '../components/SmartFilter';
import { LoadingScreen, GallerySkeleton } from '../components/LoadingComponents';
import { PageTransition } from '../components/UIEnhancements';
import EnhancedConsultationBooking from '../components/EnhancedConsultationBooking';

// Comprehensive gallery data with enhanced information
const galleryImages = [
  {
    id: '1',
    src: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1400',
    alt: 'Serene Living Sanctuary',
    title: 'Serene Living Sanctuary',
    description: 'Clean lines meet comfort in this contemporary Manhattan penthouse space featuring custom millwork and curated art pieces',
    category: 'Living Room',
    year: '2024',
    location: 'Manhattan, NY',
    style: 'Contemporary',
    featured: true,
    views: 2847,
    likes: 156
  },
  {
    id: '2',
    src: 'https://images.pexels.com/photos/2089698/pexels-photo-2089698.jpeg?auto=compress&cs=tinysrgb&w=1400',
    alt: 'Culinary Artistry Kitchen',
    title: 'Culinary Artistry Kitchen',
    description: 'Function and beauty in perfect harmony in this Brooklyn townhouse with professional-grade appliances and marble countertops',
    category: 'Kitchen',
    year: '2024',
    location: 'Brooklyn, NY',
    style: 'Modern',
    featured: false,
    views: 1923,
    likes: 89
  },
  {
    id: '3',
    src: 'https://images.pexels.com/photos/271618/pexels-photo-271618.jpeg?auto=compress&cs=tinysrgb&w=1400',
    alt: 'Wabi-Sabi Bedroom Retreat',
    title: 'Wabi-Sabi Bedroom Retreat',
    description: 'Embracing imperfection and natural beauty in this SoHo loft with organic textures and calming earth tones',
    category: 'Bedroom',
    year: '2024',
    location: 'SoHo, NY',
    style: 'Minimalist',
    featured: true,
    views: 3156,
    likes: 203
  },
  {
    id: '4',
    src: 'https://images.pexels.com/photos/667838/pexels-photo-667838.jpeg?auto=compress&cs=tinysrgb&w=1400',
    alt: 'Executive Productivity Suite',
    title: 'Executive Productivity Suite',
    description: 'Productivity meets sophisticated style in this Midtown office with custom built-ins and premium materials',
    category: 'Office',
    year: '2023',
    location: 'Midtown, NY',
    style: 'Luxury',
    featured: false,
    views: 1456,
    likes: 67
  },
  {
    id: '5',
    src: 'https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=1400',
    alt: 'Spa-Inspired Bathroom',
    title: 'Spa-Inspired Bathroom',
    description: 'Transform daily routines into rituals in this Upper East Side space with natural stone and ambient lighting',
    category: 'Bathroom',
    year: '2023',
    location: 'Upper East Side, NY',
    style: 'Luxury',
    featured: false,
    views: 2234,
    likes: 134
  },
  {
    id: '6',
    src: 'https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=1400',
    alt: 'Nordic Living Essence',
    title: 'Nordic Living Essence',
    description: 'Nordic simplicity with warm textures in this West Village apartment featuring sustainable materials',
    category: 'Living Room',
    year: '2023',
    location: 'West Village, NY',
    style: 'Scandinavian',
    featured: false,
    views: 1789,
    likes: 98
  },
  {
    id: '7',
    src: 'https://images.pexels.com/photos/2062426/pexels-photo-2062426.jpeg?auto=compress&cs=tinysrgb&w=1400',
    alt: 'Modern Dining Experience',
    title: 'Modern Dining Experience',
    description: 'Elegant dining space designed for memorable gatherings with statement lighting and custom furniture',
    category: 'Dining Room',
    year: '2024',
    location: 'Chelsea, NY',
    style: 'Contemporary',
    featured: false,
    views: 1567,
    likes: 76
  },
  {
    id: '8',
    src: 'https://images.pexels.com/photos/1571453/pexels-photo-1571453.jpeg?auto=compress&cs=tinysrgb&w=1400',
    alt: 'Luxury Master Suite',
    title: 'Luxury Master Suite',
    description: 'Opulent bedroom design with rich textures, custom headboard, and sophisticated color palette',
    category: 'Bedroom',
    year: '2023',
    location: 'Tribeca, NY',
    style: 'Luxury',
    featured: true,
    views: 2678,
    likes: 187
  },
  {
    id: '9',
    src: 'https://images.pexels.com/photos/2724749/pexels-photo-2724749.jpeg?auto=compress&cs=tinysrgb&w=1400',
    alt: 'Contemporary Kitchen Island',
    title: 'Contemporary Kitchen Island',
    description: 'Sleek kitchen design with waterfall island, premium appliances, and integrated storage solutions',
    category: 'Kitchen',
    year: '2024',
    location: 'Williamsburg, NY',
    style: 'Contemporary',
    featured: false,
    views: 2145,
    likes: 112
  },
  {
    id: '10',
    src: 'https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=1400',
    alt: 'Industrial Chic Loft',
    title: 'Industrial Chic Loft',
    description: 'Raw materials meet refined aesthetics in this converted warehouse space with exposed brick and steel',
    category: 'Living Room',
    year: '2024',
    location: 'DUMBO, NY',
    style: 'Industrial',
    featured: false,
    views: 1834,
    likes: 94
  },
  {
    id: '11',
    src: 'https://images.pexels.com/photos/2029667/pexels-photo-2029667.jpeg?auto=compress&cs=tinysrgb&w=1400',
    alt: 'Zen Garden Bathroom',
    title: 'Zen Garden Bathroom',
    description: 'Tranquil bathroom design inspired by Japanese aesthetics with natural materials and minimalist fixtures',
    category: 'Bathroom',
    year: '2024',
    location: 'Greenwich Village, NY',
    style: 'Minimalist',
    featured: false,
    views: 1923,
    likes: 145
  },
  {
    id: '12',
    src: 'https://images.pexels.com/photos/1571468/pexels-photo-1571468.jpeg?auto=compress&cs=tinysrgb&w=1400',
    alt: 'Parisian Elegance Suite',
    title: 'Parisian Elegance Suite',
    description: 'Classic French design elements reimagined for modern living with ornate details and luxurious fabrics',
    category: 'Bedroom',
    year: '2023',
    location: 'Upper West Side, NY',
    style: 'Classic',
    featured: true,
    views: 3456,
    likes: 234
  }
];

const availableRoomTypes = ['Living Room', 'Kitchen', 'Bedroom', 'Office', 'Bathroom', 'Dining Room'];
const availableStyles = ['Minimalist', 'Modern', 'Scandinavian', 'Rustic', 'Luxury', 'Contemporary'];

const Designs: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [filteredImages, setFilteredImages] = useState<any[]>([]);
  const [scrollY, setScrollY] = useState(0);

  // Simulate loading
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
      setFilteredImages(galleryImages);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleFilterChange = (newFilters: FilterOptions) => {
    // Apply filtering logic to galleryImages
    let filtered = galleryImages;

    // Filter by room type
    if (newFilters.roomType.length > 0) {
      filtered = filtered.filter(img =>
        newFilters.roomType.includes(img.category)
      );
    }

    // Filter by search query
    if (newFilters.searchQuery) {
      const query = newFilters.searchQuery.toLowerCase();
      filtered = filtered.filter(img =>
        img.title.toLowerCase().includes(query) ||
        img.description.toLowerCase().includes(query) ||
        img.category.toLowerCase().includes(query)
      );
    }

    setFilteredImages(filtered);
  };

  return (
    <PageTransition>
      <div className="min-h-screen bg-white">
        <LoadingScreen isLoading={isLoading} />



        {/* Elegant Hero Section - Matching Homepage Style */}
        <section className="relative h-screen flex items-center justify-center overflow-hidden">
          {/* Sophisticated Background with Parallax */}
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat will-change-transform"
            style={{
              backgroundImage: 'url(https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1600)',
              transform: `translateY(${scrollY * 0.5}px) scale(1.1)`,
              filter: 'brightness(0.4) contrast(1.1)'
            }}
          >
            {/* Multi-layer gradient overlays */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-black/30"></div>
          </div>

          {/* Floating Geometric Elements - Matching Homepage */}
          <div className="absolute inset-0 pointer-events-none">
            {[...Array(20)].map((_, i) => (
              <div
                key={i}
                className="absolute bg-white/10 rounded-full animate-pulse"
                style={{
                  width: `${Math.random() * 4 + 2}px`,
                  height: `${Math.random() * 4 + 2}px`,
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 5}s`,
                  animationDuration: `${3 + Math.random() * 4}s`
                }}
              />
            ))}
          </div>

          {/* Main Hero Content */}
          <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-12">
            <div className="text-center text-white">
              {/* Brand mark */}
              <div className="overflow-hidden mb-8">
                <div className="flex items-center justify-center space-x-4 transform animate-slide-up" style={{ animationDelay: '0.1s' }}>
                  <div className="w-12 h-px bg-white/60" />
                  <span className="text-white/80 text-sm tracking-[0.3em] font-light uppercase">Design Portfolio</span>
                  <div className="w-12 h-px bg-white/60" />
                </div>
              </div>

              {/* Main Title - Matching Homepage Typography */}
              <div className="mb-8">
                <h1 className="font-serif font-medium leading-[0.85] transform animate-slide-up">
                  <div className="mb-2">
                    <span className="block text-4xl md:text-6xl lg:text-7xl xl:text-8xl tracking-tight" style={{ animationDelay: '0.2s' }}>OUR</span>
                  </div>
                  <div className="mb-2">
                    <span className="block text-4xl md:text-6xl lg:text-7xl xl:text-8xl tracking-tight" style={{ animationDelay: '0.3s' }}>PORTFOLIO</span>
                  </div>
                </h1>
              </div>

              {/* Description */}
              <div className="overflow-hidden mb-12">
                <p className="text-lg md:text-xl lg:text-2xl text-white/90 font-light leading-relaxed max-w-3xl mx-auto transform animate-slide-up" style={{ animationDelay: '0.4s' }}>
                  Discover our collection of thoughtfully designed spaces that blend
                  <br className="hidden md:block" />
                  timeless elegance with contemporary functionality.
                </p>
              </div>

              {/* Scroll Indicator */}
              <div className="transform animate-slide-up" style={{ animationDelay: '0.5s' }}>
                <div className="flex flex-col items-center space-y-4">
                  <span className="text-white/60 text-sm tracking-[0.2em] uppercase">Explore Designs</span>
                  <ArrowDown size={20} className="text-white/60 animate-bounce" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Filter Section */}
        <section className="py-20 px-6 bg-cream-50 border-y border-cream-200">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-serif font-medium mb-4">Find Your Style</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto font-light">
                Use our filters to discover designs that resonate with your vision
              </p>
            </div>

            <SmartFilter
              onFilterChange={handleFilterChange}
              availableRoomTypes={availableRoomTypes}
              availableStyles={availableStyles}
            />
          </div>
        </section>

        {/* Revolutionary Floating Gallery */}
        <section className="py-20 bg-white relative overflow-hidden">
          {/* Subtle Background Pattern */}
          <div className="absolute inset-0 opacity-5">
            <div className="absolute inset-0" style={{
              backgroundImage: `radial-gradient(circle at 25% 25%, #000 2px, transparent 2px),
                               radial-gradient(circle at 75% 75%, #000 2px, transparent 2px)`,
              backgroundSize: '50px 50px'
            }}></div>
          </div>

          <div className="relative max-w-7xl mx-auto px-6">
            {/* Results Header with Animated Counter */}
            <div className="flex items-center justify-between mb-16">
              <div>
                <h3 className="text-2xl md:text-3xl font-serif font-medium mb-2">Featured Work</h3>
                <div className="flex items-center space-x-4">
                  <p className="text-gray-600">Showcasing</p>
                  <div className="px-4 py-2 bg-gradient-to-r from-gray-900 to-black text-white rounded-full text-sm font-medium shadow-lg">
                    {filteredImages.length}
                  </div>
                  <p className="text-gray-600">exceptional designs</p>
                </div>
              </div>
            </div>

            {isLoading ? (
              <GallerySkeleton count={12} columns={3} />
            ) : (
              <>
                <style>{`
                  /* Floating Cards Grid */
                  .floating-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(380px, 1fr));
                    gap: 2.5rem;
                    padding: 2rem 0;
                  }
                  
                  @media (max-width: 768px) {
                    .floating-grid {
                      grid-template-columns: 1fr;
                      gap: 2rem;
                      padding: 1rem 0;
                    }
                  }
                  
                  .floating-card {
                    position: relative;
                    height: 450px;
                    border-radius: 16px;
                    overflow: hidden;
                    cursor: pointer;
                    background: #fff;
                    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.12);
                    transition: all 0.6s cubic-bezier(0.23, 1, 0.32, 1);
                    transform-style: preserve-3d;
                  }
                  
                  .floating-card:hover {
                    transform: translateY(-16px) scale(1.02);
                    box-shadow: 
                      0 32px 64px rgba(0, 0, 0, 0.25),
                      0 0 0 1px rgba(0, 0, 0, 0.05);
                  }
                  
                  .card-image-container {
                    position: relative;
                    height: 75%;
                    overflow: hidden;
                  }
                  
                  .floating-card-image {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                    transition: all 1s cubic-bezier(0.23, 1, 0.32, 1);
                  }
                  
                  .floating-card:hover .floating-card-image {
                    transform: scale(1.08);
                    filter: brightness(0.85) contrast(1.15);
                  }
                  
                  .card-info {
                    position: absolute;
                    bottom: 0;
                    left: 0;
                    right: 0;
                    height: 25%;
                    background: rgba(255, 255, 255, 0.98);
                    backdrop-filter: blur(20px);
                    padding: 1.25rem;
                    display: flex;
                    flex-direction: column;
                    justify-content: space-between;
                    transition: all 0.5s ease;
                  }
                  
                  .floating-card:hover .card-info {
                    background: rgba(0, 0, 0, 0.92);
                    color: white;
                  }
                  
                  .category-badge {
                    position: absolute;
                    top: 1.5rem;
                    left: 1.5rem;
                    padding: 0.5rem 1rem;
                    background: rgba(255, 255, 255, 0.95);
                    backdrop-filter: blur(10px);
                    border-radius: 50px;
                    font-size: 0.75rem;
                    font-weight: 600;
                    color: #1f2937;
                    border: 1px solid rgba(255, 255, 255, 0.2);
                    transform: translateY(-10px);
                    opacity: 0;
                    animation: badgeSlideIn 0.8s ease-out forwards;
                  }
                  
                  @keyframes badgeSlideIn {
                    to {
                      transform: translateY(0);
                      opacity: 1;
                    }
                  }
                  
                  .floating-card:hover .category-badge {
                    background: rgba(0, 0, 0, 0.8);
                    color: white;
                  }
                  
                  .action-buttons {
                    position: absolute;
                    top: 1.5rem;
                    right: 1.5rem;
                    display: flex;
                    gap: 0.75rem;
                    opacity: 0;
                    transform: translateY(-20px);
                    transition: all 0.6s ease-out 0.2s;
                  }
                  
                  .floating-card:hover .action-buttons {
                    opacity: 1;
                    transform: translateY(0);
                  }
                  
                  .action-btn {
                    width: 44px;
                    height: 44px;
                    background: rgba(255, 255, 255, 0.9);
                    backdrop-filter: blur(10px);
                    border: 1px solid rgba(255, 255, 255, 0.2);
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: #1f2937;
                    transition: all 0.3s ease;
                    cursor: pointer;
                  }
                  
                  .floating-card:hover .action-btn {
                    background: rgba(0, 0, 0, 0.8);
                    color: white;
                  }
                  
                  .action-btn:hover {
                    transform: scale(1.15) rotate(12deg);
                    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.3);
                  }
                  
                  .featured-indicator {
                    position: absolute;
                    top: 1.5rem;
                    right: 1.5rem;
                    width: 16px;
                    height: 16px;
                    background: linear-gradient(45deg, #f59e0b, #f97316);
                    border-radius: 50%;
                    box-shadow: 0 0 20px rgba(245, 158, 11, 0.6);
                    animation: featuredPulse 2s infinite;
                  }
                  
                  @keyframes featuredPulse {
                    0%, 100% { 
                      opacity: 1; 
                      transform: scale(1);
                      box-shadow: 0 0 20px rgba(245, 158, 11, 0.6);
                    }
                    50% { 
                      opacity: 0.8; 
                      transform: scale(1.3);
                      box-shadow: 0 0 30px rgba(245, 158, 11, 0.8);
                    }
                  }
                  
                  .card-title {
                    font-size: 1.125rem;
                    font-weight: 600;
                    margin-bottom: 0.25rem;
                    transition: all 0.3s ease;
                    line-height: 1.3;
                  }
                  
                  .floating-card:hover .card-title {
                    color: white;
                  }
                  
                  .card-location {
                    font-size: 0.8rem;
                    opacity: 0.6;
                    margin-bottom: 0.5rem;
                    transition: all 0.3s ease;
                  }
                  
                  .floating-card:hover .card-location {
                    color: rgba(255, 255, 255, 0.7);
                  }
                  
                  .card-stats {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    font-size: 0.75rem;
                    opacity: 0.6;
                    transition: all 0.3s ease;
                  }
                  
                  .floating-card:hover .card-stats {
                    color: rgba(255, 255, 255, 0.7);
                  }
                  
                  .view-button {
                    position: absolute;
                    bottom: 1rem;
                    right: 1rem;
                    width: 40px;
                    height: 40px;
                    background: rgba(0, 0, 0, 0.8);
                    color: white;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    text-decoration: none;
                    opacity: 0;
                    transform: scale(0.8);
                    transition: all 0.4s ease-out 0.2s;
                  }
                  
                  .floating-card:hover .view-button {
                    opacity: 1;
                    transform: scale(1);
                    background: white;
                    color: #1f2937;
                  }
                  
                  .view-button:hover {
                    transform: scale(1.1);
                    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
                  }
                  
                  /* Card Reveal Animation */
                  .floating-card {
                    opacity: 0;
                    transform: translateY(60px) scale(0.9);
                    animation: cardFloatIn 1s ease-out forwards;
                  }
                  
                  @keyframes cardFloatIn {
                    to {
                      opacity: 1;
                      transform: translateY(0) scale(1);
                    }
                  }
                `}</style>

                {/* Floating Cards Grid */}
                <div className="floating-grid">
                  {filteredImages.map((project, index) => (
                    <div
                      key={project.id}
                      className="floating-card"
                      style={{
                        animationDelay: `${index * 0.1}s`
                      }}
                    >
                      {/* Image Container */}
                      <div className="card-image-container">
                        <img
                          src={project.src}
                          alt={project.alt}
                          className="floating-card-image"
                        />

                        {/* Category Badge */}
                        <div
                          className="category-badge"
                          style={{ animationDelay: `${index * 0.1 + 0.3}s` }}
                        >
                          {project.category}
                        </div>

                        {/* Featured Indicator */}
                        {project.featured && (
                          <div className="featured-indicator"></div>
                        )}

                        {/* Action Buttons */}
                        <div className="action-buttons">
                          <button className="action-btn">
                            <Bookmark size={18} />
                          </button>
                          <button className="action-btn">
                            <Share2 size={18} />
                          </button>
                        </div>
                      </div>

                      {/* Card Info */}
                      <div className="card-info">
                        <div>
                          <h3 className="card-title font-serif">
                            {project.title}
                          </h3>
                          <p className="card-location flex items-center">
                            <MapPin size={12} className="mr-1" />
                            {project.location} • {project.year}
                          </p>
                        </div>

                        <div className="card-stats">
                          <span className="flex items-center">
                            <Eye size={12} className="mr-1" />
                            {project.views?.toLocaleString()}
                          </span>
                          <span className="flex items-center">
                            <Heart size={12} className="mr-1" />
                            {project.likes}
                          </span>
                        </div>

                        {/* View Button */}
                        <Link
                          to={`/room/${project.id}`}
                          className="view-button"
                        >
                          <ArrowRight size={16} />
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </section>

        {/* Immersive Featured Showcase */}
        <section className="py-32 bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white relative overflow-hidden">
          {/* Animated Background Particles */}
          <div className="absolute inset-0">
            {[...Array(50)].map((_, i) => (
              <div
                key={i}
                className="absolute bg-white/5 rounded-full animate-pulse"
                style={{
                  width: `${Math.random() * 6 + 2}px`,
                  height: `${Math.random() * 6 + 2}px`,
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 5}s`,
                  animationDuration: `${3 + Math.random() * 4}s`
                }}
              />
            ))}
          </div>

          <div className="relative max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-6xl font-serif font-bold mb-6">
                Award-Winning
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">
                  Masterpieces
                </span>
              </h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Discover our most celebrated projects that have redefined luxury living
              </p>
            </div>

            {/* Featured Projects Carousel */}
            <div className="grid md:grid-cols-3 gap-8">
              {filteredImages.filter(p => p.featured).slice(0, 3).map((project, index) => (
                <div
                  key={project.id}
                  className="group relative bg-white/5 backdrop-blur-sm rounded-2xl overflow-hidden border border-white/10 hover:border-white/20 transition-all duration-500 transform hover:scale-105"
                  style={{
                    animationDelay: `${index * 0.2}s`
                  }}
                >
                  <div className="aspect-[4/5] overflow-hidden">
                    <img
                      src={project.src}
                      alt={project.alt}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>

                  <div className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <span className="px-3 py-1 bg-yellow-400/20 text-yellow-400 text-xs font-semibold rounded-full">
                        FEATURED
                      </span>
                      <div className="flex items-center space-x-1 text-yellow-400">
                        <Star size={16} className="fill-current" />
                        <Star size={16} className="fill-current" />
                        <Star size={16} className="fill-current" />
                      </div>
                    </div>

                    <h3 className="text-xl font-serif font-bold mb-2">{project.title}</h3>
                    <p className="text-gray-400 text-sm mb-4 line-clamp-2">{project.description}</p>

                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-500">{project.location}</span>
                      <Link
                        to={`/room/${project.id}`}
                        className="text-white hover:text-yellow-400 transition-colors"
                      >
                        <ArrowRight size={20} />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Load More Section */}
        <section className="py-16 px-6 bg-cream-50">
          <div className="max-w-7xl mx-auto text-center">
            <button className="px-12 py-4 border border-gray-300 text-gray-600 hover:border-black hover:text-black transition-all duration-300 tracking-[0.15em] text-sm font-medium">
              LOAD MORE DESIGNS
            </button>
          </div>
        </section>

        {/* CTA Section - Matching Homepage Style */}
        <section className="py-20 bg-black text-white">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 className="font-serif text-3xl md:text-4xl font-medium mb-6">
              Ready to Transform Your Space?
            </h2>
            <p className="text-lg mb-8 text-gray-300 font-light">
              Let's create something extraordinary together.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => setIsBookingOpen(true)}
                className="inline-flex items-center px-8 py-3 bg-white text-black hover:bg-gray-100 transition-all duration-300 tracking-[0.15em] text-sm font-medium"
              >
                BOOK CONSULTATION
              </button>
              <Link
                to="/contact"
                className="inline-flex items-center px-8 py-3 border border-white text-white hover:bg-white hover:text-black transition-all duration-300 tracking-[0.15em] text-sm font-medium"
              >
                GET IN TOUCH
              </Link>
            </div>
          </div>
        </section>

        {/* Enhanced Consultation Booking Modal */}
        <EnhancedConsultationBooking
          isOpen={isBookingOpen}
          onClose={() => setIsBookingOpen(false)}
        />
      </div>
    </PageTransition>
  );
};

export default Designs;