'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const FloatingElements = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (containerRef.current) {
      const elements = containerRef.current.querySelectorAll('.floating-element');
      
      elements.forEach((element, index) => {
        // Create floating animation
        gsap.to(element, {
          y: -20,
          duration: 2 + index * 0.5,
          ease: 'power2.inOut',
          yoyo: true,
          repeat: -1,
          delay: index * 0.3,
        });

        // Add rotation
        gsap.to(element, {
          rotation: 360,
          duration: 8 + index * 2,
          ease: 'none',
          repeat: -1,
        });

        // Scale animation on hover
        const handleMouseEnter = () => {
          gsap.to(element, {
            scale: 1.2,
            duration: 0.3,
            ease: 'back.out(1.7)',
          });
        };

        const handleMouseLeave = () => {
          gsap.to(element, {
            scale: 1,
            duration: 0.3,
            ease: 'back.out(1.7)',
          });
        };

        element.addEventListener('mouseenter', handleMouseEnter);
        element.addEventListener('mouseleave', handleMouseLeave);

        // Cleanup
        return () => {
          element.removeEventListener('mouseenter', handleMouseEnter);
          element.removeEventListener('mouseleave', handleMouseLeave);
        };
      });
    }
  }, []);

  return (
    <div ref={containerRef} className="absolute inset-0 pointer-events-none">
      <div className="floating-element absolute top-20 left-20 w-4 h-4 bg-blue-400 rounded-full opacity-70 pointer-events-auto cursor-pointer" />
      <div className="floating-element absolute top-40 right-32 w-6 h-6 bg-purple-400 rounded-full opacity-70 pointer-events-auto cursor-pointer" />
      <div className="floating-element absolute bottom-32 left-1/4 w-5 h-5 bg-pink-400 rounded-full opacity-70 pointer-events-auto cursor-pointer" />
      <div className="floating-element absolute bottom-20 right-20 w-3 h-3 bg-green-400 rounded-full opacity-70 pointer-events-auto cursor-pointer" />
      <div className="floating-element absolute top-1/2 left-1/2 w-4 h-4 bg-yellow-400 rounded-full opacity-70 pointer-events-auto cursor-pointer transform -translate-x-1/2 -translate-y-1/2" />
    </div>
  );
};

export default FloatingElements;