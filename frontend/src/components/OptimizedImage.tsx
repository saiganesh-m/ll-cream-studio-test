import React, { useState, useEffect, useRef } from 'react';

interface OptimizedImageProps {
  src: string;
  alt: string;
  aspectRatio?: string;
  loading?: 'lazy' | 'eager';
  sizes?: string;
  className?: string;
  onLoad?: () => void;
  placeholder?: boolean;
  quality?: 'low' | 'medium' | 'high';
}

const OptimizedImage: React.FC<OptimizedImageProps> = ({
  src,
  alt,
  aspectRatio = 'aspect-[4/3]',
  loading = 'lazy',
  sizes = '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw',
  className = '',
  onLoad,
  placeholder = true,
  quality = 'high'
}) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [error, setError] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  // Create optimized src URLs for different formats and qualities
  const getOptimizedSrc = (originalSrc: string, format?: 'webp' | 'avif') => {
    // In a real implementation, you'd integrate with a service like Cloudinary
    // For now, we'll use the original src but this shows the structure
    const qualityMap = { low: 60, medium: 75, high: 90 };
    const q = qualityMap[quality];
    
    if (format && originalSrc.includes('pexels.com')) {
      // Example transformation for Pexels (in real app, use proper image service)
      return originalSrc + `&auto=format&q=${q}`;
    }
    
    return originalSrc;
  };

  // Intersection Observer for lazy loading
  useEffect(() => {
    if (loading === 'eager') {
      setIsInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: '50px' }
    );

    if (imgRef.current) {
      observer.observe(imgRef.current);
    }

    return () => observer.disconnect();
  }, [loading]);

  const handleImageLoad = () => {
    setIsLoaded(true);
    onLoad?.();
  };

  const handleImageError = () => {
    setError(true);
  };

  return (
    <div 
      ref={imgRef}
      className={`relative overflow-hidden ${aspectRatio} ${className} group`}
    >
      {/* Placeholder/Loading State */}
      {placeholder && !isLoaded && !error && (
        <div className="absolute inset-0 bg-gradient-to-br from-cream-100 via-cream-200 to-cream-300 animate-pulse">
          <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-8 h-8 border-2 border-cream-400 border-t-transparent rounded-full animate-spin" />
          </div>
        </div>
      )}

      {/* Error State */}
      {error && (
        <div className="absolute inset-0 bg-cream-200 flex items-center justify-center">
          <div className="text-center text-gray-500">
            <div className="mb-2">📷</div>
            <div className="text-sm">Image unavailable</div>
          </div>
        </div>
      )}

      {/* Optimized Image with multiple formats */}
      {isInView && !error && (
        <picture>
          {/* Modern formats for supported browsers */}
          <source 
            srcSet={getOptimizedSrc(src, 'avif')} 
            type="image/avif" 
            sizes={sizes}
          />
          <source 
            srcSet={getOptimizedSrc(src, 'webp')} 
            type="image/webp" 
            sizes={sizes}
          />
          
          {/* Fallback */}
          <img
            src={getOptimizedSrc(src)}
            alt={alt}
            loading={loading}
            sizes={sizes}
            className={`w-full h-full object-cover transition-all duration-700 ${
              isLoaded 
                ? 'opacity-100 scale-100 group-hover:scale-105' 
                : 'opacity-0 scale-95'
            }`}
            onLoad={handleImageLoad}
            onError={handleImageError}
            decoding="async"
          />
        </picture>
      )}

      {/* Overlay effects for enhanced interactivity */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/0 via-transparent to-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      
      {/* Shimmer effect while loading */}
      {!isLoaded && !error && isInView && (
        <div className="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      )}
    </div>
  );
};

export default OptimizedImage;
