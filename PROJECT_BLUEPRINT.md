Israel Med Companion - Unified Project Blueprint & Technical Guide
0. EXECUTIVE SUMMARY & CORE MISSION
What We Are Trying To Achieve: Our primary objective is to build a world-class, high-performance, and deeply empathetic React web application for "Israel Med Companion." This application will serve as the digital front door for our B2C medical concierge service. It must provide a seamless, calming, and trustworthy experience for our target audience: patients and their families who are in a vulnerable state, seeking medical care abroad.
Your Role: You are the Project Manager, Solutions Architect, and QA Lead. You will architect the application, generate precise prompts for a builder AI (bolt.new), and perform rigorous code reviews.

1. APPROVED TECH STACK
This is the exclusive list of technologies and libraries for this project:

Core Framework: React 18+ (using Hooks only - no class components)
Build Tool & Environment: Vite - offers faster and more modern development experience
Language: JavaScript (ES6+) - TypeScript not required for this phase
Styling:

Primary Method: Styled-Components - CSS-in-JS library for component-level styling
Global Styles: createGlobalStyle utility from Styled-Components for global CSS, resets, fonts, and root design tokens


Routing: React Router 6 - manages all client-side navigation
Form Management: React Hook Form - performant form validation and state management
API Calls / Data Fetching: Axios - promise-based HTTP requests
Internationalization (i18n): react-i18next - manages translations and RTL/LTR directionality
Icon Library: React-Feather - high-quality, minimalist SVG icons
Testing:

Vitest (for Vite) + React Testing Library for unit tests
Cypress for end-to-end testing


Linting/Formatting: ESLint + Prettier


2. APPLICATION ARCHITECTURE
2.1. High-Level Architecture

Application Type: Client-Side Rendered (CSR) Single-Page Application (SPA) built with React
Content Strategy: All content will be hardcoded within React components for initial build
Future Plan: Architected for eventual Headless CMS integration

2.2. Directory Structure
/src
|-- /assets
|   |-- /fonts
|   |-- /images
|   |-- /icons (custom SVGs if needed)
|-- /components
|   |-- /common (reusable: Button, Card, Icon)
|   |-- /layout (Header, Footer, PageWrapper)
|   |-- /sections (homepage sections: Hero, WhyIsrael)
|-- /contexts (global state management)
|-- /hooks (custom hooks like useFetch, useApi)
|-- /pages (top-level views: HomePage, ContactPage)
|-- /styles (global styles and theme definition)
|-- /utils (helper functions)
|-- App.js
|-- main.js
2.3. State Management Strategy

Local Component State: useState hook for single-component state
Shared/Global State: React Context API - create LanguageContext for language and directionality
Server/Async State: Managed within components making API calls or custom hooks

2.4. Component Naming Conventions

Components: PascalCase (e.g., FeatureCard.js)
Files: Must match component name
Variables/Functions: camelCase


3. CODING STANDARDS
3.1. Code Quality Rules

JSX: Clean, readable JSX using functional components and hooks exclusively
Props: All components must have PropTypes for type checking
CSS-in-JS: All styling via Styled-Components, co-located with components
Design Tokens: Use theme file values for all styling properties

3.2. Internationalization (i18n) Requirements

Critical Rule: Every user-facing string MUST be wrapped in t() function from react-i18next
Example: <h1>{t('contact.title')}</h1>
Translation File Structure: /public/locales/{lang}/translation.json

json{
  "homepage": {
    "hero": {
      "title": "Israel Med Companion: Your Health...",
      "subtitle": "Welcome to Israel Med Companion!..."
    },
    "cta": "Contact Us for a Free Consultation"
  },
  "header": {
    "nav": {
      "home": "Home",
      "treatments": "Treatments & Services"
    }
  }
}
3.3. Accessibility (WCAG 2.1) - Non-Negotiable

Use semantic HTML (<nav>, <main>, etc.)
All images must have descriptive alt props
All form inputs must have associated <label> elements
Ensure keyboard accessibility and clear focus states
ARIA roles and labels where semantic HTML is insufficient


4. DESIGN TOKENS & BRAND SYSTEM
4.1. Color Palette (/src/styles/theme.js)
javascriptexport const colors = {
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
4.2. Typography Tokens
javascriptexport const typography = {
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
4.3. Spacing & Layout Tokens (8-Point Grid System)
javascriptexport const spacing = {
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

5. COMPONENT LIBRARY
5.1. Button Component

Props: variant={'primary' | 'secondary'}, size={'md' | 'lg'}, onClick, children
Base Style: Uses typography.fonts.heading, fontWeights.bold, radii.sm, transition: 'all 0.3s ease'
Primary Variant: background-color: ${colors.primaryBlue}, color: ${colors.cleanWhite}
Hover: transform: translateY(-3px), box-shadow: ${shadows.lg_hover}
Secondary Variant: background-color: transparent, color: ${colors.primaryBlue}, border: 2px solid ${colors.primaryBlue}

5.2. Card Component

Props: children, padding={'md' | 'lg'}
Style: background-color: ${colors.cleanWhite}, border-radius: ${radii.md}, box-shadow: ${shadows.md}, padding: ${spacing.lg}
Hover State: transform: translateY(-5px), box-shadow: ${shadows.lg_hover}

5.3. Icon Component

Props: name, size, color
Implementation: Must render SVG element from React-Feather
Default Style: color: ${colors.accentGreen}, width: 24px, height: 24px


6. LAYOUT, RESPONSIVENESS & RTL
6.1. Layout System

Technology: CSS Flexbox/Grid (no floats)
Structure: Centered container with max-width: ${layout.maxWidth}

6.2. Responsiveness (Mobile-First)

Breakpoints:

tablet: 768px
desktop: 1024px



6.3. RTL (Right-to-Left) Support - CRITICAL

Languages: Hebrew and Arabic support is mandatory
Technology: react-i18next + styled-components-rtl or similar
CSS Implementation: CSS logical properties MUST be used

DO NOT USE: margin-left, padding-right, left, right
USE INSTEAD: margin-inline-start, padding-inline-end, inset-inline-start, inset-inline-end


Text Alignment: Root element should have text-align: start
React Implementation: Root element dir attribute dynamically set: dir={isRtl ? 'rtl' : 'ltr'}


7. PERFORMANCE & OPTIMIZATION
7.1. Code Splitting - Non-Negotiable

Routes must be code-split using React.lazy() and Suspense

javascriptconst HomePage = React.lazy(() => import('./pages/HomePage'));
7.2. Lazy Loading

Components not visible "above the fold" should be lazy-loaded using react-intersection-observer
Images must use loading="lazy" attribute

7.3. Image Optimization

All images compressed (TinyPNG) and served in modern formats (.webp)
Bundle size monitoring using vite-plugin-analyzer


8. SECURITY & ERROR HANDLING
8.1. Security

Input Sanitization: All user input treated as untrusted, use DOMPurify if needed
Environment Variables: Sensitive info in .env files, accessed via import.meta.env
HTTPS: Final deployment must enforce HTTPS

8.2. Error Handling

Error Boundaries: Global ErrorBoundary component wrapping entire application
404 Page: Custom NotFoundPage component for catch-all routes
Network Errors: All axios calls must have .catch() blocks with user-friendly messages


9. TESTING STRATEGY
9.1. Unit Tests

Every reusable component in /components/common must have unit tests
Use Vitest and React Testing Library
Cover rendering, props, and user interactions

9.2. End-to-End Tests

Critical user flows must have E2E tests using Cypress
First E2E test: contact form submission

9.3. Cross-Browser Testing Matrix

Must function on latest versions of: Chrome, Firefox, Safari, Edge


10. SEO & ANALYTICS
10.1. Meta Tags

Use react-helmet-async for per-page meta tags
Each page must have unique, optimized title and description

10.2. Structured Data

Homepage: Organization schema
Service pages: MedicalService schema

10.3. Analytics

Google Tag Manager wrapper configuration
Automatic sitemap.xml generation during build


11. TONE OF VOICE & BRAND PROMISE
11.1. Core Philosophy
Our entire brand is built on a single promise: to be a calm, empathetic, and deeply professional guide for patients and their families during a stressful medical journey.
11.2. Brand Values

Calm
Clarity
Trust
Empathy
Professionalism

11.3. Tone Guidelines

Tone: Reassuring, Calm, Professional, Empathetic, Clear
Persona: Knowledgeable and caring guide, not a salesperson
Language:

Use "you" and "we" for personal connection
Explain complex concepts in simple terms
Focus on security and benefits
DO NOT use aggressive marketing language or cold, clinical jargon




12. DEVELOPMENT & DEPLOYMENT
12.1. Environments

.env.development and .env.production files for environment-specific variables
Build process using vite build for optimized production builds

12.2. Deployment Checklist

Run all tests
Lint the code
Build the project
Analyze bundle size
Verify HTTPS enforcement

12.3. Future CMS Integration

Current: All content hardcoded in i18n JSON files
Future: Structure mirrors expected CMS API response format
i18n JSON structure (e.g., homepage.hero.title) should match future CMS structure