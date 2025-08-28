import React, { useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, ZoomIn, Download, Share2, Heart, ExternalLink } from 'lucide-react';
import { useInView } from 'react-intersection-observer';

interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  title?: string;
  description?: string;
  category?: string;
}

interface EnhancedImageGalleryProps {
  images: GalleryImage[];
  columns?: number;
  aspectRatio?: string;
  showCategories?: boolean;
  enableLightbox?: boolean;
  className?: string;
}

const EnhancedImageGallery: React.FC<EnhancedImageGalleryProps> = ({
  images,
  columns = 3,
  aspectRatio = 'aspect-[4/3]',
  showCategories = true,
  enableLightbox = true,
  className = ''
}) => {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [filter, setFilter] = useState<string>('all');
  const [isLoading, setIsLoading] = useState(true);
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  const [viewMode, setViewMode] = useState<'masonry' | 'grid'>('grid');

  // Get unique categories (filter out undefined values)
  const categories = ['all', ...Array.from(new Set(images.map(img => img.category).filter((category): category is string => Boolean(category))))];
  
  // Filter images based on selected category
  const filteredImages = filter === 'all' 
    ? images 
    : images.filter(img => img.category === filter);

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => setIsLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  // Keyboard navigation for lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedImage === null) return;
      
      switch (e.key) {
        case 'Escape':
          setSelectedImage(null);
          break;
        case 'ArrowLeft':
          setSelectedImage(prev => prev === null ? null : Math.max(0, prev - 1));
          break;
        case 'ArrowRight':
          setSelectedImage(prev => prev === null ? null : Math.min(filteredImages.length - 1, prev + 1));
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedImage, filteredImages.length]);

  const openLightbox = useCallback((index: number) => {
    if (enableLightbox) {
      setSelectedImage(index);
      document.body.style.overflow = 'hidden';
    }
  }, [enableLightbox]);

  const closeLightbox = useCallback(() => {
    setSelectedImage(null);
    document.body.style.overflow = 'unset';
  }, []);

  const navigateImage = useCallback((direction: 'prev' | 'next') => {
    if (selectedImage === null) return;
    
    if (direction === 'prev') {
      setSelectedImage(Math.max(0, selectedImage - 1));
    } else {
      setSelectedImage(Math.min(filteredImages.length - 1, selectedImage + 1));
    }
  }, [selectedImage, filteredImages.length]);

  const toggleFavorite = useCallback((imageId: string) => {
    setFavorites(prev => {
      const newFavorites = new Set(prev);
      if (newFavorites.has(imageId)) {
        newFavorites.delete(imageId);
      } else {
        newFavorites.add(imageId);
      }
      return newFavorites;
    });
  }, []);

  return (
    <div className={`w-full ${className}`}>
      {/* Enhanced Header with Filters and View Options */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-12">
        {/* Category Filter */}
        {showCategories && categories.length > 1 && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-wrap justify-center lg:justify-start gap-3"
          >
            {categories.map((category) => (
              <motion.button
                key={category}
                onClick={() => setFilter(category)}
                className={`px-6 py-3 text-sm tracking-[0.1em] font-light transition-all duration-300 rounded-full ${
                  filter === category
                    ? 'bg-black text-white shadow-lg'
                    : 'bg-white text-gray-600 hover:text-black border border-gray-200 hover:border-gray-400 hover:shadow-md'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {category.toUpperCase()}
              </motion.button>
            ))}
          </motion.div>
        )}

        {/* View Mode Toggle */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex items-center space-x-3"
        >
          <span className="text-sm text-gray-600 font-light">View:</span>
          <div className="flex bg-gray-100 rounded-full p-1">
            {[
              { mode: 'grid' as const, label: 'Grid' },
              { mode: 'masonry' as const, label: 'Masonry' }
            ].map(({ mode, label }) => (
              <motion.button
                key={mode}
                onClick={() => setViewMode(mode)}
                className={`px-4 py-2 text-sm rounded-full transition-all duration-200 ${
                  viewMode === mode
                    ? 'bg-white shadow-sm text-black'
                    : 'text-gray-600 hover:text-gray-800'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {label}
              </motion.button>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Gallery Grid */}
      <motion.div 
        layout
        className={`${viewMode === 'masonry' ? 'columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6' : `grid gap-6 ${
          columns === 2 ? 'grid-cols-1 md:grid-cols-2' :
          columns === 3 ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' :
          columns === 4 ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' :
          'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
        }`}`}
      >
        <AnimatePresence mode="popLayout">
          {filteredImages.map((image, index) => (
            <GalleryItem
              key={image.id}
              image={image}
              index={index}
              aspectRatio={viewMode === 'masonry' ? 'aspect-auto' : aspectRatio}
              onClick={() => openLightbox(index)}
              isLoading={isLoading}
              isFavorite={favorites.has(image.id)}
              onToggleFavorite={() => toggleFavorite(image.id)}
              viewMode={viewMode}
            />
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage !== null && enableLightbox && (
          <Lightbox
            image={filteredImages[selectedImage]}
            currentIndex={selectedImage}
            totalImages={filteredImages.length}
            onClose={closeLightbox}
            onNavigate={navigateImage}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

// Gallery Item Component
interface GalleryItemProps {
  image: GalleryImage;
  index: number;
  aspectRatio: string;
  onClick: () => void;
  isLoading: boolean;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  viewMode: 'masonry' | 'grid';
}

const GalleryItem: React.FC<GalleryItemProps> = ({ 
  image, 
  index, 
  aspectRatio, 
  onClick, 
  isLoading,
  isFavorite,
  onToggleFavorite,
  viewMode
}) => {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true
  });

  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <motion.div
      ref={ref}
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={`group cursor-pointer ${viewMode === 'masonry' ? 'break-inside-avoid mb-6' : ''}`}
      onClick={onClick}
    >
      <div className={`relative overflow-hidden ${aspectRatio} bg-cream-100 rounded-lg shadow-sm hover:shadow-xl transition-shadow duration-300`}>
        {/* Loading Skeleton */}
        {(!imageLoaded || isLoading) && (
          <div className="absolute inset-0 bg-gradient-to-br from-cream-100 via-cream-200 to-cream-300 animate-pulse">
            <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent" />
          </div>
        )}

        {/* Image */}
        {inView && (
          <motion.img
            src={image.src}
            alt={image.alt}
            className={`w-full h-full object-cover transition-all duration-700 ${
              imageLoaded ? 'opacity-100' : 'opacity-0'
            }`}
            onLoad={() => setImageLoaded(true)}
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.6 }}
          />
        )}

        {/* Enhanced Overlay with Actions */}
        <motion.div
          className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center"
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
        >
          {/* Favorite Button */}
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.2 }}
            className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-2 rounded-full hover:bg-white transition-colors z-10"
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite();
            }}
          >
            <Heart 
              size={16} 
              className={`transition-colors ${isFavorite ? 'text-red-500 fill-red-500' : 'text-gray-600'}`} 
            />
          </motion.button>

          {/* Zoom Icon */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.2, delay: 0.1 }}
            className="bg-white/90 backdrop-blur-sm p-3 rounded-full"
          >
            <ZoomIn size={20} className="text-black" />
          </motion.div>

          {/* Quick Actions */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.2, delay: 0.2 }}
            className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm p-2 rounded-full"
          >
            <ExternalLink size={16} className="text-gray-600" />
          </motion.div>
        </motion.div>

        {/* Image Info */}
        {(image.title || image.category) && (
          <motion.div
            className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            initial={{ y: 20, opacity: 0 }}
            whileHover={{ y: 0, opacity: 1 }}
          >
            {image.category && (
              <p className="text-xs tracking-[0.1em] text-white/80 mb-1">
                {image.category.toUpperCase()}
              </p>
            )}
            {image.title && (
              <h3 className="text-sm font-medium">{image.title}</h3>
            )}
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

// Lightbox Component
interface LightboxProps {
  image: GalleryImage;
  currentIndex: number;
  totalImages: number;
  onClose: () => void;
  onNavigate: (direction: 'prev' | 'next') => void;
}

const Lightbox: React.FC<LightboxProps> = ({
  image,
  currentIndex,
  totalImages,
  onClose,
  onNavigate
}) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      {/* Action Buttons */}
      <div className="absolute top-6 right-6 z-10 flex space-x-3">
        {/* Download Button */}
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="bg-white/10 backdrop-blur-sm p-3 rounded-full text-white hover:bg-white/20 transition-colors group"
          onClick={(e) => {
            e.stopPropagation();
            // Download functionality
            const link = document.createElement('a');
            link.href = image.src;
            link.download = image.title || 'image';
            link.click();
          }}
        >
          <Download size={20} className="group-hover:scale-110 transition-transform" />
        </motion.button>

        {/* Share Button */}
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-white/10 backdrop-blur-sm p-3 rounded-full text-white hover:bg-white/20 transition-colors group"
          onClick={(e) => {
            e.stopPropagation();
            if (navigator.share) {
              navigator.share({
                title: image.title || 'Beautiful Interior Design',
                text: image.description || 'Check out this amazing interior design',
                url: window.location.href
              });
            } else {
              // Fallback: copy to clipboard
              navigator.clipboard.writeText(window.location.href);
            }
          }}
        >
          <Share2 size={20} className="group-hover:scale-110 transition-transform" />
        </motion.button>

        {/* Close Button */}
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="bg-white/10 backdrop-blur-sm p-3 rounded-full text-white hover:bg-white/20 transition-colors group"
          onClick={onClose}
        >
          <X size={20} className="group-hover:scale-110 transition-transform" />
        </motion.button>
      </div>

      {/* Navigation Buttons */}
      {totalImages > 1 && (
        <>
          <motion.button
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="absolute left-6 top-1/2 -translate-y-1/2 z-10 bg-white/10 backdrop-blur-sm p-3 rounded-full text-white hover:bg-white/20 transition-colors disabled:opacity-50"
            onClick={(e) => {
              e.stopPropagation();
              onNavigate('prev');
            }}
            disabled={currentIndex === 0}
          >
            <ChevronLeft size={24} />
          </motion.button>

          <motion.button
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="absolute right-6 top-1/2 -translate-y-1/2 z-10 bg-white/10 backdrop-blur-sm p-3 rounded-full text-white hover:bg-white/20 transition-colors disabled:opacity-50"
            onClick={(e) => {
              e.stopPropagation();
              onNavigate('next');
            }}
            disabled={currentIndex === totalImages - 1}
          >
            <ChevronRight size={24} />
          </motion.button>
        </>
      )}

      {/* Image Container */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        className="relative max-w-7xl max-h-full"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={image.src}
          alt={image.alt}
          className="max-w-full max-h-[80vh] object-contain"
        />

        {/* Image Info */}
        {(image.title || image.description) && (
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 text-white"
          >
            {image.title && (
              <h3 className="text-xl font-medium mb-2">{image.title}</h3>
            )}
            {image.description && (
              <p className="text-white/80">{image.description}</p>
            )}
          </motion.div>
        )}

        {/* Enhanced Counter and Info */}
        <div className="absolute top-4 left-4 bg-black/50 backdrop-blur-sm px-4 py-2 rounded-full text-white text-sm flex items-center space-x-2">
          <span>{currentIndex + 1} / {totalImages}</span>
          {image.category && (
            <>
              <span className="w-1 h-1 bg-white/60 rounded-full"></span>
              <span className="text-white/80 text-xs tracking-wider">{image.category.toUpperCase()}</span>
            </>
          )}
        </div>

        {/* Zoom Controls */}
        <div className="absolute top-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
          <motion.button
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white/10 backdrop-blur-sm p-2 rounded-full text-white hover:bg-white/20 transition-colors text-sm"
            onClick={(e) => {
              e.stopPropagation();
              // Zoom functionality could be implemented here
            }}
          >
            Zoom
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default EnhancedImageGallery;