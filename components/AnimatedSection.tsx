'use client';

import React, { useState, useEffect } from 'react';
import { motion, Variants } from 'motion/react';

interface AnimatedSectionProps {
  children: React.ReactNode;
  className?: string;
  amount?: number;
  delayChildren?: number;
  staggerChildren?: number;
  id?: string;
  as?: keyof React.JSX.IntrinsicElements;
}

export function AnimatedSection({
  children,
  className = '',
  amount = 0.2,
  staggerChildren = 0.25,
  delayChildren = 0,
  id,
  as = 'section',
}: AnimatedSectionProps) {
  const sectionVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren,
        delayChildren,
      },
    },
  };

  const MotionTag = (motion as unknown as Record<string, React.ElementType>)[as] || motion.section;

  return (
    <MotionTag
      id={id}
      initial="hidden"
      whileInView="visible"
      viewport={{ amount, once: true }}
      variants={sectionVariants}
      className={className}
    >
      {children}
    </MotionTag>
  );
}

interface AnimatedItemProps {
  children: React.ReactNode;
  className?: string;
  duration?: number;
  as?: keyof React.JSX.IntrinsicElements;
  customY?: number;
}

export function AnimatedItem({
  children,
  className = '',
  duration = 0.8,
  as = 'div',
  customY,
}: AnimatedItemProps) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 640);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const slideY = customY ?? (isMobile ? 20 : 60);

  const itemVariants: Variants = {
    hidden: {
      opacity: 0,
      y: slideY,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration,
        ease: [0.25, 0.1, 0.25, 1.0],
      },
    },
  };

  const MotionTag = (motion as unknown as Record<string, React.ElementType>)[as] || motion.div;

  return (
    <MotionTag variants={itemVariants} className={className}>
      {children}
    </MotionTag>
  );
}
