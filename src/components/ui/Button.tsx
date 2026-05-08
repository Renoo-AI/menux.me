import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className = '', variant = 'primary', size = 'md', ...props }, ref) => {
    const baseStyles = 'inline-flex items-center justify-center font-medium rounded-full transition-colors focus:outline-none disabled:opacity-50 disabled:pointer-events-none';

    const variants = {
      primary: 'bg-[#3A322D] text-white hover:bg-[#2A2420]',
      secondary: 'bg-[#EFE4D8] text-[#3A322D] hover:bg-[#E3D5C5]',
      outline: 'border border-[#C9A07E] text-[#C9A07E] hover:bg-[#FDF8F3]',
      ghost: 'bg-transparent text-[#3A322D] hover:bg-[#F4F3F1]',
    };

    const sizes = {
      sm: 'h-8 px-4 text-sm',
      md: 'h-12 px-6 text-base',
      lg: 'h-14 px-8 text-lg',
    };

    return (
      <button
        ref={ref}
        className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';