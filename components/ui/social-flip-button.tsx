'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { Twitter, Github, Linkedin, Instagram, Facebook, Disc, Mail } from 'lucide-react'

export interface SocialItem {
  letter: string
  icon: React.ReactNode
  href?: string
  onClick?: () => void
}

const defaultItems: SocialItem[] = [
  { letter: 'C', icon: <Twitter className="w-5 h-5" />, href: '#' },
  { letter: 'O', icon: <Github className="w-5 h-5" />, href: '#' },
  { letter: 'N', icon: <Linkedin className="w-5 h-5" />, href: '#' },
  { letter: 'T', icon: <Instagram className="w-5 h-5" />, href: '#' },
  { letter: 'A', icon: <Facebook className="w-5 h-5" />, href: '#' },
  { letter: 'C', icon: <Disc className="w-5 h-5" />, href: '#' },
  { letter: 'T', icon: <Mail className="w-5 h-5" />, href: '#' },
]

interface SocialFlipButtonProps {
  items?: SocialItem[]
  className?: string
  itemClassName?: string
  frontClassName?: string
  backClassName?: string
}

export default function SocialFlipButton({
  items = defaultItems,
  className,
  itemClassName,
  frontClassName,
  backClassName,
}: SocialFlipButtonProps) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div
      className={cn('relative flex items-center justify-center gap-2 p-4', className)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Animated Top Border Line */}
      <div className="absolute -inset-[1px] overflow-hidden rounded-2xl pointer-events-none">
        <motion.div
          className="absolute top-0 left-0 h-[1px] w-full bg-gradient-to-r from-transparent via-black/50 to-transparent dark:via-white/50"
          animate={{ x: ['-100%', '100%'] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
        />
      </div>

      {items.map((item, index) => {
        const Wrapper = item.href ? 'a' : 'button'
        const wrapperProps = item.href
          ? { href: item.href, target: '_blank', rel: 'noopener noreferrer' }
          : { onClick: item.onClick }

        return (
          <Wrapper
            key={index}
            {...wrapperProps}
            className={cn('relative h-12 w-12 cursor-pointer group', itemClassName)}
            style={{ perspective: '1000px' }}
          >
            <motion.div
              className="relative h-full w-full rounded-lg"
              style={{ transformStyle: 'preserve-3d' }}
              animate={{ rotateY: isHovered ? 180 : 0 }}
              transition={{
                duration: 0.4,
                delay: index * 0.05,
                ease: [0.4, 0.0, 0.2, 1],
              }}
            >
              {/* Front Face - Letter */}
              <div
                className={cn(
                  'absolute inset-0 flex items-center justify-center rounded-lg bg-neutral-100 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-lg font-bold text-neutral-900 dark:text-white',
                  frontClassName
                )}
                style={{ backfaceVisibility: 'hidden' }}
              >
                {item.letter}
              </div>

              {/* Back Face - Icon */}
              <div
                className={cn(
                  'absolute inset-0 flex items-center justify-center rounded-lg bg-black text-white dark:bg-white dark:text-black',
                  backClassName
                )}
                style={{
                  backfaceVisibility: 'hidden',
                  transform: 'rotateY(180deg)',
                }}
              >
                {item.icon}
              </div>
            </motion.div>
          </Wrapper>
        )
      })}
    </div>
  )
}
