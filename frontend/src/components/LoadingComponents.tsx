import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Loader2 } from 'lucide-react';

// Enhanced Loading Screen
export const LoadingScreen: React.FC<{ isLoading: boolean }> = ({ isLoading }) => (
  <motion.div
    initial={{ opacity: 1 }}
    animate={{ opacity: isLoading ? 1 : 0 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.8 }}
    className={`fixed inset-0 z-50 bg-gradient-to-br from-cream-50 via-white to-cream-100 flex items-center justify-center ${
      isLoading ? 'pointer-events-auto' : 'pointer-events-none'
    }`}
  >
    <div className="text-center">
      {/* Animated Logo */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="relative mb-8"
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          className="w-20 h-20 border-2 border-cream-300 border-t-black rounded-full mx-auto"
        />
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.3, duration: 0.4 }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <Sparkles size={24} className="text-black" />
        </motion.div>
      </motion.div>

      {/* Brand Text */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.6 }}
      >
        <h1 className="font-serif text-2xl tracking-[0.2em] text-gray-800 mb-2">
          LL CREAM STUDIO
        </h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.4 }}
          className="text-sm text-gray-600 tracking-[0.1em]"
        >
          CRAFTING ELEGANT INTERIORS
        </motion.p>
      </motion.div>

      {/* Progress Dots */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.4 }}
        className="flex justify-center space-x-2 mt-8"
      >
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 1, 0.3]
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              delay: i * 0.2
            }}
            className="w-2 h-2 bg-black rounded-full"
          />
        ))}
      </motion.div>
    </div>
  </motion.div>
);

// Skeleton Loader for Cards
export const CardSkeleton: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`animate-pulse ${className}`}>
    <div className="bg-gradient-to-br from-cream-100 via-cream-200 to-cream-300 rounded-lg aspect-[4/3] mb-4">
      <div className="w-full h-full bg-gradient-to-r from-transparent via-white/50 to-transparent animate-shimmer" />
    </div>
    <div className="space-y-2">
      <div className="h-4 bg-cream-200 rounded w-3/4" />
      <div className="h-3 bg-cream-200 rounded w-1/2" />
    </div>
  </div>
);

// Gallery Skeleton
export const GallerySkeleton: React.FC<{ count?: number; columns?: number }> = ({ 
  count = 6, 
  columns = 3 
}) => (
  <div className={`grid gap-6 ${
    columns === 2 ? 'grid-cols-1 md:grid-cols-2' :
    columns === 3 ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' :
    columns === 4 ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' :
    'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
  }`}>
    {Array.from({ length: count }).map((_, i) => (
      <CardSkeleton key={i} />
    ))}
  </div>
);

// Text Skeleton
export const TextSkeleton: React.FC<{ lines?: number; className?: string }> = ({ 
  lines = 3, 
  className = '' 
}) => (
  <div className={`animate-pulse space-y-2 ${className}`}>
    {Array.from({ length: lines }).map((_, i) => (
      <div
        key={i}
        className={`h-4 bg-cream-200 rounded ${
          i === lines - 1 ? 'w-2/3' : 'w-full'
        }`}
      />
    ))}
  </div>
);

// Button Loading State
export const LoadingButton: React.FC<{
  isLoading: boolean;
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  disabled?: boolean;
}> = ({ isLoading, children, className = '', onClick, disabled = false }) => (
  <motion.button
    onClick={onClick}
    disabled={disabled || isLoading}
    className={`relative overflow-hidden transition-all duration-300 ${className} ${
      disabled || isLoading ? 'opacity-50 cursor-not-allowed' : ''
    }`}
    whileHover={!disabled && !isLoading ? { scale: 1.02 } : {}}
    whileTap={!disabled && !isLoading ? { scale: 0.98 } : {}}
  >
    <motion.div
      initial={false}
      animate={{ opacity: isLoading ? 0 : 1 }}
      transition={{ duration: 0.2 }}
    >
      {children}
    </motion.div>
    
    <motion.div
      initial={false}
      animate={{ opacity: isLoading ? 1 : 0 }}
      transition={{ duration: 0.2 }}
      className="absolute inset-0 flex items-center justify-center"
    >
      <Loader2 size={20} className="animate-spin" />
    </motion.div>
  </motion.button>
);

// Image Loading Placeholder
export const ImagePlaceholder: React.FC<{ 
  aspectRatio?: string; 
  className?: string;
  showIcon?: boolean;
}> = ({ 
  aspectRatio = 'aspect-[4/3]', 
  className = '',
  showIcon = true 
}) => (
  <div className={`relative overflow-hidden bg-gradient-to-br from-cream-100 via-cream-200 to-cream-300 ${aspectRatio} ${className}`}>
    {/* Shimmer Effect */}
    <div className="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-white/30 to-transparent" />
    
    {/* Icon */}
    {showIcon && (
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-cream-400"
        >
          📷
        </motion.div>
      </div>
    )}
  </div>
);

// Progress Bar
export const ProgressBar: React.FC<{ 
  progress: number; 
  className?: string;
  showPercentage?: boolean;
}> = ({ progress, className = '', showPercentage = false }) => (
  <div className={`w-full ${className}`}>
    <div className="flex justify-between items-center mb-2">
      <span className="text-sm text-gray-600">Loading...</span>
      {showPercentage && (
        <span className="text-sm text-gray-600">{Math.round(progress)}%</span>
      )}
    </div>
    <div className="w-full bg-cream-200 rounded-full h-2 overflow-hidden">
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${progress}%` }}
        transition={{ duration: 0.3 }}
        className="h-full bg-gradient-to-r from-black to-gray-700 rounded-full"
      />
    </div>
  </div>
);

// Pulse Loader
export const PulseLoader: React.FC<{ size?: 'sm' | 'md' | 'lg'; className?: string }> = ({ 
  size = 'md', 
  className = '' 
}) => {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12'
  };

  return (
    <div className={`flex justify-center items-center ${className}`}>
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.7, 1, 0.7]
        }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className={`bg-black rounded-full ${sizeClasses[size]}`}
      />
    </div>
  );
};

// Dots Loader
export const DotsLoader: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`flex space-x-1 justify-center items-center ${className}`}>
    {[0, 1, 2].map((i) => (
      <motion.div
        key={i}
        animate={{
          y: [0, -10, 0],
          opacity: [0.4, 1, 0.4]
        }}
        transition={{
          duration: 0.8,
          repeat: Infinity,
          delay: i * 0.1
        }}
        className="w-2 h-2 bg-black rounded-full"
      />
    ))}
  </div>
);

// Spinner
export const Spinner: React.FC<{ size?: number; className?: string }> = ({ 
  size = 24, 
  className = '' 
}) => (
  <motion.div
    animate={{ rotate: 360 }}
    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
    className={className}
  >
    <Loader2 size={size} />
  </motion.div>
);

export default {
  LoadingScreen,
  CardSkeleton,
  GallerySkeleton,
  TextSkeleton,
  LoadingButton,
  ImagePlaceholder,
  ProgressBar,
  PulseLoader,
  DotsLoader,
  Spinner
};