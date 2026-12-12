/** @type {import('tailwindcss').Config} */
globalThis.tailwind = globalThis.tailwind || {};
globalThis.tailwind.config = {
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'matte-black': '#111111',
        'warm-off-white': '#F5F2ED',
        'charcoal-gray': '#292929',
        'metallic-gold': '#C5A059',
        'champagne-gold': '#E9C176',
        'bronze-deep': '#775A19',
        'light-primary': '#111111',
        'light-on-primary': '#F5F2ED',
        'light-secondary': '#292929',
        'light-on-secondary': '#F5F2ED',
        'light-tertiary': '#775A19',
        'light-on-tertiary': '#FFFFFF',
        'light-surface': '#F5F2ED',
        'light-on-surface': '#111111',
        'light-surface-container-low': '#FEFCFA',
        'light-surface-container': '#E5E2DD',
        'light-surface-container-high': '#C9C6C2',
        'light-on-surface-variant': '#474743',
        'light-outline': '#787773',
        'light-outline-variant': '#C9C6C2',
      },
      borderRadius: {
        'none': '0px',
        'sm': '2px',
        'DEFAULT': '4px',
        'md': '6px',
        'lg': '8px',
        'full': '9999px',
      },
      spacing: {
        'gutter-xs': '4px',
        'gutter-sm': '8px',
        'gutter-md': '16px',
        'gutter-lg': '24px',
        'gutter-xl': '32px',
        'section-sm': '48px',
        'section-lg': '80px',
        'page-margin': '24px',
      },
      fontFamily: {
        'display': ['"Jost"', 'sans-serif'],
        'headline': ['"Jost"', 'sans-serif'],
        'title': ['"Jost"', 'sans-serif'],
        'body': ['"Instrument Sans"', 'sans-serif'],
        'label': ['"Jost"', 'sans-serif'],
      },
      fontSize: {
        'display-lg': ['64px', { lineHeight: '68px', letterSpacing: '-1.5px', fontWeight: '700' }],
        'display-lg-mobile': ['32px', { lineHeight: '36px', letterSpacing: '-0.5px', fontWeight: '700' }],
        'display-md': ['48px', { lineHeight: '52px', letterSpacing: '-1px', fontWeight: '700' }],
        'display-md-mobile': ['28px', { lineHeight: '32px', letterSpacing: '-0.5px', fontWeight: '700' }],
        'headline-lg': ['36px', { lineHeight: '42px', letterSpacing: '-0.5px', fontWeight: '700' }],
        'headline-lg-mobile': ['26px', { lineHeight: '30px', letterSpacing: '-0.25px', fontWeight: '700' }],
        'headline-md': ['28px', { lineHeight: '34px', letterSpacing: '-0.25px', fontWeight: '600' }],
        'headline-sm': ['22px', { lineHeight: '28px', letterSpacing: '0px', fontWeight: '600' }],
        'title-lg': ['18px', { lineHeight: '24px', letterSpacing: '0.25px', fontWeight: '600' }],
        'body-lg': ['18px', { lineHeight: '28px', letterSpacing: '0px', fontWeight: '400' }],
        'body-md': ['16px', { lineHeight: '24px', letterSpacing: '0px', fontWeight: '400' }],
        'body-sm': ['14px', { lineHeight: '20px', letterSpacing: '0px', fontWeight: '400' }],
        'label-lg': ['14px', { lineHeight: '20px', letterSpacing: '1.5px', fontWeight: '600' }],
        'label-md': ['12px', { lineHeight: '16px', letterSpacing: '1.5px', fontWeight: '600' }],
        'label-sm': ['11px', { lineHeight: '16px', letterSpacing: '0.5px', fontWeight: '500' }],
      },
      transitionDuration: {
        'state-change': '150ms',
        'surface-enter': '300ms',
        'image-hover': '400ms',
      },
      transitionDelay: {
        'state-change': '0ms',
        'surface-enter': '0ms',
        'image-hover': '0ms',
      },
      transitionTimingFunction: {
        'state-change': 'ease-out',
        'surface-enter': 'cubic-bezier(0.2, 0, 0, 1)',
        'image-hover': 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
      },
    },
  },
};

if (typeof module !== 'undefined') {
  module.exports = globalThis.tailwind.config;
}
