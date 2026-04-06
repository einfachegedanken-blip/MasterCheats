import React from 'react';
import { cn } from '../lib/utils';

interface NeonButtonProps extends React.ComponentPropsWithoutRef<'button'> {
  children: React.ReactNode;
  className?: string;
}

export const NeonButton = ({ children, className, ...props }: NeonButtonProps) => (
  <button 
    className={cn(
      "px-8 py-3 bg-primary text-white font-bold uppercase tracking-widest transition-all duration-300 hover:shadow-neon rounded-sm border-none cursor-pointer active:scale-95",
      className
    )}
    {...props}
  >
    {children}
  </button>
);
