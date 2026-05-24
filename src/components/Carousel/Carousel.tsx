import React, { useState, useEffect, useRef, useCallback } from 'react';
import { cn } from '@/lib/utils';
import { CarouselProps } from '@/types';

const Carousel = React.forwardRef<HTMLDivElement, CarouselProps>(
  ({
    className,
    autoplay = false,
    autoplayInterval = 3000,
    showArrows = true,
    showDots = true,
    children,
    initialSlide = 0,
    onSlideChange,
    ...props
  }, ref) => {
    const [currentIndex, setCurrentIndex] = useState(initialSlide);
    const childrenArray = React.Children.toArray(children);
    const totalSlides = childrenArray.length;
    const intervalRef = useRef<NodeJS.Timeout | null>(null);

    const goToSlide = useCallback((index: number) => {
      let newIndex = index;
      if (newIndex < 0) newIndex = totalSlides - 1;
      if (newIndex >= totalSlides) newIndex = 0;
      setCurrentIndex(newIndex);
      onSlideChange?.(newIndex);
    }, [totalSlides, onSlideChange]);

    const nextSlide = useCallback(() => {
      goToSlide(currentIndex + 1);
    }, [currentIndex, goToSlide]);

    const prevSlide = useCallback(() => {
      goToSlide(currentIndex - 1);
    }, [currentIndex, goToSlide]);

    useEffect(() => {
      if (autoplay && totalSlides > 1) {
        intervalRef.current = setInterval(nextSlide, autoplayInterval);
      }
      return () => {
        if (intervalRef.current) {
          clearInterval(intervalRef.current);
        }
      };
    }, [autoplay, autoplayInterval, nextSlide, totalSlides]);

    const handleMouseEnter = () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };

    const handleMouseLeave = () => {
      if (autoplay && totalSlides > 1) {
        intervalRef.current = setInterval(nextSlide, autoplayInterval);
      }
    };

    return (
      <div
        ref={ref}
        className={cn('relative w-full overflow-hidden rounded-xl', className)}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        {...props}
      >
        <div
          className="flex transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {childrenArray.map((child, index) => (
            <div key={index} className="w-full flex-shrink-0">
              {child}
            </div>
          ))}
        </div>

        {showArrows && totalSlides > 1 && (
          <>
            <button
              type="button"
              onClick={prevSlide}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 hover:bg-white rounded-full shadow-lg flex items-center justify-center transition-all duration-200 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-pokemon-blue"
            >
              <svg className="w-5 h-5 text-pokemon-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              type="button"
              onClick={nextSlide}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 hover:bg-white rounded-full shadow-lg flex items-center justify-center transition-all duration-200 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-pokemon-blue"
            >
              <svg className="w-5 h-5 text-pokemon-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </>
        )}

        {showDots && totalSlides > 1 && (
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
            {childrenArray.map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => goToSlide(index)}
                className={cn(
                  'w-3 h-3 rounded-full transition-all duration-200',
                  index === currentIndex
                    ? 'bg-pokemon-blue w-8 scale-110'
                    : 'bg-white/70 hover:bg-white'
                )}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        )}
      </div>
    );
  }
);

Carousel.displayName = 'Carousel';

export { Carousel };
