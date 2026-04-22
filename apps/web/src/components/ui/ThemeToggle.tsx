'use client';

import { Moon, Sun } from 'lucide-react';
import { useTheme } from '@/components/providers/ThemeProvider';
import { IconButton } from './IconButton';

/* ============================================
   Best Academy — Theme Toggle Component
   Pinnacle Academic Design System
   ============================================ */

interface ThemeToggleProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function ThemeToggle({ size = 'md', className = '' }: ThemeToggleProps) {
  const { resolvedTheme, toggleTheme } = useTheme();

  const iconSize = size === 'sm' ? 16 : size === 'md' ? 18 : 20;

  return (
    <IconButton
      icon={
        resolvedTheme === 'dark' ? (
          <Sun size={iconSize} />
        ) : (
          <Moon size={iconSize} />
        )
      }
      label={resolvedTheme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
      variant="ghost"
      size={size}
      className={className}
      onClick={toggleTheme}
    />
  );
}
