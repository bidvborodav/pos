/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // 8pt baseline grid spacing
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
        '2xl': '48px',
        '3xl': '64px',
        '4xl': '80px',
        '5xl': '96px',
      },
      // Apple HIG compliant border radius
      borderRadius: {
        'apple-sm': '4px',
        'apple-md': '8px',
        'apple-lg': '12px',
        'apple-xl': '16px',
        'apple-2xl': '20px',
      },
      // Fluid typography with clamp()
      fontSize: {
        'xs': ['clamp(0.75rem, 2vw, 0.875rem)', { lineHeight: '1.2' }],
        'sm': ['clamp(0.875rem, 2.5vw, 1rem)', { lineHeight: '1.4' }],
        'base': ['clamp(1rem, 3vw, 1.125rem)', { lineHeight: '1.5' }],
        'lg': ['clamp(1.125rem, 3.5vw, 1.25rem)', { lineHeight: '1.6' }],
        'xl': ['clamp(1.25rem, 4vw, 1.5rem)', { lineHeight: '1.6' }],
        '2xl': ['clamp(1.5rem, 5vw, 1.875rem)', { lineHeight: '1.6' }],
      },
      // Touch target sizes
      minHeight: {
        'touch-target': '48px',
        'touch-target-comfortable': '56px',
      },
      minWidth: {
        'touch-target': '48px',
        'touch-target-comfortable': '56px',
      },
      // CSS variables for theming
      colors: {
        'success': 'hsl(var(--success))',
        'warning': 'hsl(var(--warning))',
        'error': 'hsl(var(--error))',
        'info': 'hsl(var(--info))',
      },
      // Shadow system
      boxShadow: {
        'apple-sm': '0 1px 2px rgba(0, 0, 0, 0.05)',
        'apple-md': '0 4px 6px rgba(0, 0, 0, 0.1)',
        'apple-lg': '0 10px 15px rgba(0, 0, 0, 0.1)',
        'apple-xl': '0 20px 25px rgba(0, 0, 0, 0.1)',
      },
      // Transition timing
      transitionDuration: {
        'fast': '150ms',
        'base': '200ms',
        'slow': '300ms',
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
    require('@tailwindcss/forms'),
  ],
}
