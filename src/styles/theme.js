export const colors = {
  primaryBlue: '#2A628F',    // Main headlines, primary CTAs, links
  deepNavy: '#1A2F4B',       // ALL body text
  cleanWhite: '#FFFFFF',     // Main background, card backgrounds
  accentGreen: '#66BB6A',    // Icons, secondary buttons, success indicators
  softGray: '#F0F0F0',       // Section backgrounds for separation
  warmPeach: '#FFAB91',      // Backgrounds for personal sections (Testimonials)
  // Grayscale
  gray100: '#F7FAFC',
  gray400: '#A0AEC0',
  gray800: '#1A202C',
};

export const typography = {
  fonts: {
    heading: "'Proxima Nova', -apple-system, BlinkMacSystemFont, sans-serif",
    body: "'Verdana', -apple-system, BlinkMacSystemFont, sans-serif",
  },
  fontSizes: {
    h1: 'clamp(2.25rem, 5vw, 4rem)',      // ~36px to 64px
    h2: 'clamp(1.75rem, 4vw, 2.5rem)',    // ~28px to 40px
    h3: '1.25rem',                         // 20px
    body: '1rem',                          // 16px
    small: '0.875rem',                     // 14px
  },
  lineHeights: {
    body: 1.7,     // Non-negotiable for readability
    heading: 1.2,
  },
  fontWeights: {
    regular: 400,
    bold: 700,
  },
};

export const spacing = {
  xxs: '4px',
  xs: '8px',
  sm: '16px',
  md: '24px',
  lg: '32px',
  xl: '48px',
  xxl: '80px', // Standard section padding
};

export const layout = {
  maxWidth: '1200px', // Max width for main content
};

export const radii = {
  sm: '6px',  // For buttons
  md: '12px', // For cards
};

export const shadows = {
  sm: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
  md: '0 10px 30px rgba(26, 47, 75, 0.08)', // Standard for Cards
  lg_hover: '0 15px 30px rgba(26, 47, 75, 0.12)', // Hover for Cards
};