'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

interface AnimatedTextProps {
  text: string;
  className?: string;
  delay?: number;
}

const AnimatedText = ({ text, className = '', delay = 0 }: AnimatedTextProps) => {
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (textRef.current) {
      const chars = textRef.current.querySelectorAll('.char');
      
      // Set initial state
      gsap.set(chars, {
        opacity: 0,
        y: 50,
        rotationX: -90,
      });

      // Animate characters
      gsap.to(chars, {
        opacity: 1,
        y: 0,
        rotationX: 0,
        duration: 0.8,
        ease: 'back.out(1.7)',
        stagger: 0.05,
        delay: delay,
      });
    }
  }, [delay]);

  const splitText = text.split('').map((char, index) => (
    <span key={index} className="char inline-block">
      {char === ' ' ? '\u00A0' : char}
    </span>
  ));

  return (
    <div ref={textRef} className={`perspective-1000 ${className}`}>
      {splitText}
    </div>
  );
};

export default AnimatedText;