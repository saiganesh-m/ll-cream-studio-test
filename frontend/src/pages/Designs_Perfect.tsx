import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, MapPin, Eye, Heart, Bookmark, Share2 } from 'lucide-react';
import SmartFilter, { FilterOptions } from '../components/SmartFilter';
import { LoadingScreen, GallerySkeleton } from '../components/LoadingComponents';
import { PageTransition } from '../components/UIEnhancements';
import EnhancedConsultationBooking from '../components/EnhancedConsultationBooking';

// Gallery data with enhanced information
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
    description: 'Function and beauty in perfect harmony in this Brooklyn townhouse with professional-grade appliances',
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
  }
];

const availableRoomTypes = ['Living Room', 'Kitchen', 'Bedroom', 'Office', 'Bathroom', 'Dining Room'];
const availableStyles = ['Minimalist', 'Modern', 'Scandinavian', 'Rustic', 'Luxury', 'Contemporary'];

const Designs: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [filteredImages, setFilteredImages] = useState<any[]>([]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
      setFilteredImages(galleryImages);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const handleFilterChange = (newFilters: FilterOptions) => {
    let filtered = galleryImages;

    if (newFilters.roomType.length > 0) {
      filtered = filtered.filter(img =>
        newFilters.roomType.includes(img.category)
      );
    }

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
      <div className="min-h-screen bg-gray-50">
        <LoadingScreen isLoading={isLoading} />

        {/* Minimal Header with Filter */}
        <section className="pt-24 pb-8 px-4 bg-white border-b border-gray-200">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h1 className="text-3xl md:text-4xl font-serif font-medium text-gray-900">Design Portfolio</h1>
                <p className="text-gray-600 mt-2">Discover our latest interior design projects</p>
              </div>
            </div>
            
            <SmartFilter
              onFilterChange={handleFilterChange}
              availableRoomTypes={availableRoomTypes}
              availableStyles={availableStyles}
            />
          </div>
        </section>

        {/* Pinterest-Style Zigzag Gallery */}
        <section className="py-8 px-4 bg-gray-50">
          <div className="max-w-7xl mx-auto">
            <div className="mb-8">
              <p className="text-gray-600 text-center">Showing {filteredImages.length} designs</p>
            </div>

            {isLoading ? (
              <GallerySkeleton count={12} columns={3} />
            ) : (
              <>
                <style>{`
                  .pinterest-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
                    gap: 24px;
                    grid-auto-rows: 10px;
                  }
                  
                  @media (min-width: 640px) {
                    .pinterest-grid {
                      grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
                      gap: 28px;
                    }
                  }
                  
                  @media (min-width: 1024px) {
                    .pinterest-grid {
                      grid-template-columns: repeat(auto-fill, minmax(380px, 1fr));
                      gap: 32px;
                    }
                  }
                  
                  .pinterest-item {
                    grid-row-end: span var(--row-span);
                  }
                  
                  .project-card {
                    opacity: 0;
                    transform: translateY(40px) scale(0.95);
                    animation: cardReveal 0.8s ease-out forwards;
                  }
                  
                  @keyframes cardReveal {
                    to {
                      opacity: 1;
                      transform: translateY(0) scale(1);
                    }
                  }
                  
                  .card-hover-effect:hover {
                    transform: translateY(-12px) scale(1.02);
                    box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
                  }
                `}</style>
                
                <div className="pinterest-grid">
                  {filteredImages.map((project, index) => {
                    const heights = [320, 450, 380, 500, 360, 420, 480, 400, 440, 350, 460, 390];
                    const height = heights[index % heights.length];
                    const rowSpan = Math.ceil((height + 24) / 10);
                    
                    return (
                      <div
                        key={project.id}
                        className="pinterest-item"
                        style={{ '--row-span': rowSpan } as React.CSSProperties}
                      >
                        <div
                          className="project-card card-hover-effect group relative bg-white rounded-2xl overflow-hidden shadow-lg cursor-pointer transition-all duration-500"
                          style={{
                            animationDelay: `${index * 0.15}s`,
                            height: `${height}px`
                          }}
                        >
                          <div className="relative h-full overflow-hidden">
                            <img
                              src={project.src}
                              alt={project.alt}
                              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            
                            {/* Enhanced Hover Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-400">
                              <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-6 group-hover:translate-y-0 transition-transform duration-400">
                                <div className="mb-4">
                                  <h3 className="text-xl font-serif font-medium mb-2 leading-tight">
                                    {project.title}
                                  </h3>
                                  <p className="text-sm text-white/90 mb-3 line-clamp-2 leading-relaxed">
                                    {project.description}
                                  </p>
                                </div>
                                
                                <div className="flex items-center justify-between text-xs text-white/80 mb-4">
                                  <div className="flex items-center space-x-3">
                                    <span className="flex items-center">
                                      <MapPin size={14} className="mr-1" />
                                      {project.location}
                                    </span>
                                    <span className="px-2 py-1 bg-white/20 rounded-full">{project.year}</span>
                                  </div>
                                  <div className="flex items-center space-x-3">
                                    <span className="flex items-center">
                                      <Eye size={14} className="mr-1" />
                                      {project.views?.toLocaleString()}
                                    </span>
                                    <span className="flex items-center">
                                      <Heart size={14} className="mr-1" />
                                      {project.likes}
                                    </span>
                                  </div>
                                </div>
                                
                                <Link
                                  to={`/room/${project.id}`}
                                  className="inline-flex items-center px-6 py-3 bg-white text-black hover:bg-gray-100 transition-all duration-300 text-sm font-medium tracking-wide rounded-full shadow-lg hover:shadow-xl transform hover:scale-105"
                                >
                                  View Project
                                  <ArrowRight size={16} className="ml-2" />
                                </Link>
                              </div>
                              
                              <div className="absolute top-4 right-4 flex space-x-2 opacity-0 group-hover:opacity-100 transition-all duration-400">
                                <button className="p-3 bg-white/25 backdrop-blur-md rounded-full hover:bg-white/35 transition-all duration-300 transform hover:scale-110">
                                  <Bookmark size={18} className="text-white" />
                                </button>
                                <button className="p-3 bg-white/25 backdrop-blur-md rounded-full hover:bg-white/35 transition-all duration-300 transform hover:scale-110">
                                  <Share2 size={18} className="text-white" />
                                </button>
                              </div>
                            </div>
                            
                            <div className="absolute top-4 left-4">
                              <span className="px-4 py-2 bg-white/95 backdrop-blur-sm text-gray-900 text-sm font-medium tracking-wide rounded-full shadow-lg">
                                {project.category}
                              </span>
                            </div>
                            
                            {project.featured && (
                              <div className="absolute top-4 right-4 group-hover:opacity-0 transition-opacity duration-300">
                                <div className="p-2 bg-orange-400 rounded-full shadow-lg">
                                  <Star size={16} className="text-white fill-current" />
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </>
            )}
          </div>
        </section>

        {/* Load More Section */}
        <section className="py-16 px-4 bg-gray-50">
          <div className="max-w-7xl mx-auto text-center">
            <button className="px-12 py-4 bg-white border-2 border-gray-300 text-gray-700 hover:border-black hover:text-black transition-all duration-300 tracking-[0.15em] text-sm font-medium rounded-full shadow-lg hover:shadow-xl transform hover:scale-105">
              LOAD MORE DESIGNS
            </button>
          </div>
        </section>

        {/* CTA Section */}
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
                className="inline-flex items-center px-8 py-3 bg-white text-black hover:bg-gray-100 transition-all duration-300 tracking-[0.15em] text-sm font-medium rounded-full transform hover:scale-105"
              >
                BOOK CONSULTATION
              </button>
              <Link
                to="/contact"
                className="inline-flex items-center px-8 py-3 border border-white text-white hover:bg-white hover:text-black transition-all duration-300 tracking-[0.15em] text-sm font-medium rounded-full transform hover:scale-105"
              >
                GET IN TOUCH
              </Link>
            </div>
          </div>
        </section>

        <EnhancedConsultationBooking
          isOpen={isBookingOpen}
          onClose={() => setIsBookingOpen(false)}
        />
      </div>
    </PageTransition>
  );
};

const availableRoomTypes = ['Living Room', 'Kitchen', 'Bedroom', 'Office', 'Bathroom', 'Dining Room'];
const availableStyles = ['Minimalist', 'Modern', 'Scandinavian', 'Rustic', 'Luxury', 'Contemporary'];

const Designs: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [filteredImages, setFilteredImages] = useState<any[]>([]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
      setFilteredImages(galleryImages);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const handleFilterChange = (newFilters: FilterOptions) => {
    let filtered = galleryImages;

    if (newFilters.roomType.length > 0) {
      filtered = filtered.filter(img =>
        newFilters.roomType.includes(img.category)
      );
    }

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
      <div className="min-h-screen bg-gray-50">
        <LoadingScreen isLoading={isLoading} />

        {/* Minimal Header with Filter */}
        <section className="pt-24 pb-8 px-4 bg-white border-b border-gray-200">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-8">
              <h1 className="text-4xl md:text-5xl font-serif font-medium text-gray-900 mb-4">Design Portfolio</h1>
              <p className="text-lg text-gray-600">Discover our latest interior design projects</p>
            </div>
            
            <SmartFilter
              onFilterChange={handleFilterChange}
              availableRoomTypes={availableRoomTypes}
              availableStyles={availableStyles}
            />
          </div>
        </section>

        {/* Pinterest-Style Zigzag Gallery */}
        <section className="py-8 px-4 bg-gray-50">
          <div className="max-w-7xl mx-auto">
            <div className="mb-8 text-center">
              <p className="text-gray-600">Showing {filteredImages.length} designs</p>
            </div>

            {isLoading ? (
              <GallerySkeleton count={12} columns={3} />
            ) : (
              <>
                <style>{`
                  .pinterest-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
                    gap: 24px;
                    grid-auto-rows: 10px;
                  }
                  
                  @media (min-width: 640px) {
                    .pinterest-grid {
                      grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
                      gap: 28px;
                    }
                  }
                  
                  @media (min-width: 1024px) {
                    .pinterest-grid {
                      grid-template-columns: repeat(auto-fill, minmax(380px, 1fr));
                      gap: 32px;
                    }
                  }
                  
                  .pinterest-item {
                    grid-row-end: span var(--row-span);
                  }
                  
                  .project-card {
                    opacity: 0;
                    transform: translateY(40px) scale(0.95);
                    animation: cardReveal 0.8s ease-out forwards;
                  }
                  
                  @keyframes cardReveal {
                    to {
                      opacity: 1;
                      transform: translateY(0) scale(1);
                    }
                  }
                  
                  .card-hover-effect {
                    transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
                  }
                  
                  .card-hover-effect:hover {
                    transform: translateY(-12px) scale(1.02);
                    box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
                  }
                `}</style>
                
                <div className="pinterest-grid">
                  {filteredImages.map((project, index) => {
                    const heights = [320, 450, 380, 500, 360, 420, 480, 400, 440, 350, 460, 390];
                    const height = heights[index % heights.length];
                    const rowSpan = Math.ceil((height + 24) / 10);
                    
                    return (
                      <div
                        key={project.id}
                        className="pinterest-item"
                        style={{ '--row-span': rowSpan } as React.CSSProperties}
                      >
                        <div
                          className="project-card card-hover-effect group relative bg-white rounded-2xl overflow-hidden shadow-lg cursor-pointer"
                          style={{
                            animationDelay: `${index * 0.15}s`,
                            height: `${height}px`
                          }}
                        >
                          <div className="relative h-full overflow-hidden">
                            <img
                              src={project.src}
                              alt={project.alt}
                              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            
                            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-400">
                              <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-6 group-hover:translate-y-0 transition-transform duration-400">
                                <div className="mb-4">
                                  <h3 className="text-xl font-serif font-medium mb-2 leading-tight">
                                    {project.title}
                                  </h3>
                                  <p className="text-sm text-white/90 mb-3 line-clamp-2 leading-relaxed">
                                    {project.description}
                                  </p>
                                </div>
                                
                                <div className="flex items-center justify-between text-xs text-white/80 mb-4">
                                  <div className="flex items-center space-x-3">
                                    <span className="flex items-center">
                                      <MapPin size={14} className="mr-1" />
                                      {project.location}
                                    </span>
                                    <span className="px-2 py-1 bg-white/20 rounded-full">{project.year}</span>
                                  </div>
                                  <div className="flex items-center space-x-3">
                                    <span className="flex items-center">
                                      <Eye size={14} className="mr-1" />
                                      {project.views?.toLocaleString()}
                                    </span>
                                    <span className="flex items-center">
                                      <Heart size={14} className="mr-1" />
                                      {project.likes}
                                    </span>
                                  </div>
                                </div>
                                
                                <Link
                                  to={`/room/${project.id}`}
                                  className="inline-flex items-center px-6 py-3 bg-white text-black hover:bg-gray-100 transition-all duration-300 text-sm font-medium tracking-wide rounded-full shadow-lg hover:shadow-xl transform hover:scale-105"
                                >
                                  View Project
                                  <ArrowRight size={16} className="ml-2" />
                                </Link>
                              </div>
                              
                              <div className="absolute top-4 right-4 flex space-x-2 opacity-0 group-hover:opacity-100 transition-all duration-400">
                                <button className="p-3 bg-white/25 backdrop-blur-md rounded-full hover:bg-white/35 transition-all duration-300 transform hover:scale-110">
                                  <Bookmark size={18} className="text-white" />
                                </button>
                                <button className="p-3 bg-white/25 backdrop-blur-md rounded-full hover:bg-white/35 transition-all duration-300 transform hover:scale-110">
                                  <Share2 size={18} className="text-white" />
                                </button>
                              </div>
                            </div>
                            
                            <div className="absolute top-4 left-4">
                              <span className="px-4 py-2 bg-white/95 backdrop-blur-sm text-gray-900 text-sm font-medium tracking-wide rounded-full shadow-lg">
                                {project.category}
                              </span>
                            </div>
                            
                            {project.featured && (
                              <div className="absolute top-4 right-4 group-hover:opacity-0 transition-opacity duration-300">
                                <div className="p-2 bg-orange-400 rounded-full shadow-lg">
                                  <Star size={16} className="text-white fill-current" />
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </>
            )}
          </div>
        </section>

        <section className="py-16 px-4 bg-gray-50">
          <div className="max-w-7xl mx-auto text-center">
            <button className="px-12 py-4 bg-white border-2 border-gray-300 text-gray-700 hover:border-black hover:text-black transition-all duration-300 tracking-[0.15em] text-sm font-medium rounded-full shadow-lg hover:shadow-xl transform hover:scale-105">
              LOAD MORE DESIGNS
            </button>
          </div>
        </section>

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
                className="inline-flex items-center px-8 py-3 bg-white text-black hover:bg-gray-100 transition-all duration-300 tracking-[0.15em] text-sm font-medium rounded-full transform hover:scale-105"
              >
                BOOK CONSULTATION
              </button>
              <Link
                to="/contact"
                className="inline-flex items-center px-8 py-3 border border-white text-white hover:bg-white hover:text-black transition-all duration-300 tracking-[0.15em] text-sm font-medium rounded-full transform hover:scale-105"
              >
                GET IN TOUCH
              </Link>
            </div>
          </div>
        </section>

        <EnhancedConsultationBooking
          isOpen={isBookingOpen}
          onClose={() => setIsBookingOpen(false)}
        />
      </div>
    </PageTransition>
  );
};

export default Designs;