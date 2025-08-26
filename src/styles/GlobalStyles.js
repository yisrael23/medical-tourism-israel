import { createGlobalStyle } from 'styled-components';
import { colors, typography, spacing } from './theme';

const GlobalStyles = createGlobalStyle`
  /* CSS Reset */
  *,
  *::before,
  *::after {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    font-family: ${typography.fonts.body};
    font-size: ${typography.fontSizes.body};
    line-height: ${typography.lineHeights.body};
    color: ${colors.deepNavy};
    background-color: ${colors.cleanWhite};
    min-height: 100vh;
    direction: ltr; /* Will be dynamically changed based on language */
  }

  /* Headings */
  h1, h2, h3, h4, h5, h6 {
    font-family: ${typography.fonts.heading};
    line-height: ${typography.lineHeights.heading};
    color: ${colors.primaryBlue};
    font-weight: ${typography.fontWeights.bold};
  }

  h1 {
    font-size: ${typography.fontSizes.h1};
  }

  h2 {
    font-size: ${typography.fontSizes.h2};
  }

  h3 {
    font-size: ${typography.fontSizes.h3};
  }

  /* Links */
  a {
    color: ${colors.primaryBlue};
    text-decoration: none;
    
    &:hover {
      text-decoration: underline;
    }
  }

  /* Images */
  img {
    max-width: 100%;
    height: auto;
    display: block;
  }

  /* Lists */
  ul, ol {
    margin-bottom: ${spacing.md};
    margin-inline-start: ${spacing.lg};
  }

  li {
    margin-bottom: ${spacing.xs};
  }

  /* Paragraphs */
  p {
    margin-bottom: ${spacing.md};
  }

  /* CSS logical properties variables */
  :root {
    --spacing-xxs: ${spacing.xxs};
    --spacing-xs: ${spacing.xs};
    --spacing-sm: ${spacing.sm};
    --spacing-md: ${spacing.md};
    --spacing-lg: ${spacing.lg};
    --spacing-xl: ${spacing.xl};
    --spacing-xxl: ${spacing.xxl};
  }
`;

export default GlobalStyles;