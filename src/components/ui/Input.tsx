import React from 'react';

export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className = '', ...props }, ref) => {
    return (
      <input
        ref={ref}
        className={`w-full h-12 px-4 rounded-xl bg-white border border-[#EFE4D8] focus:border-[#C9A07E] focus:outline-none focus:ring-1 focus:ring-[#C9A07E] transition-colors placeholder:text-[#A69A93] ${className}`}
        {...props}
      />
    );
  }
);
Input.displayName = 'Input';