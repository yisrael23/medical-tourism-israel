import React from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';
import { useTranslation } from 'react-i18next';
import { colors, typography, spacing, layout } from '../../styles/theme';
import Button from '../common/Button';

const HeroSection = styled.section`
  background-color: ${colors.cleanWhite};
  padding: ${spacing.xxl} ${spacing.md};
  text-align: center;
  position: relative;
  overflow: hidden;
  
  @media (min-width: 768px) {
    padding: ${spacing.xxl} ${spacing.lg};
  }
`;

const HeroContent = styled.div`
  max-width: ${layout.maxWidth};
  margin: 0 auto;
  position: relative;
  z-index: 2;
`;

const HeroTitle = styled.h1`
  font-family: ${typography.fonts.heading};
  font-size: ${typography.fontSizes.h1};
  font-weight: ${typography.fontWeights.bold};
  line-height: ${typography.lineHeights.heading};
  color: ${colors.deepNavy};
  margin: 0 0 ${spacing.md} 0;
  
  @media (min-width: 768px) {
    margin: 0 0 ${spacing.lg} 0;
  }
`;

const HeroSubtitle = styled.p`
  font-family: ${typography.fonts.body};
  font-size: ${typography.fontSizes.body};
  line-height: ${typography.lineHeights.body};
  color: ${colors.deepNavy};
  margin: 0 auto ${spacing.xl} auto;
  max-width: 700px;
  
  @media (min-width: 768px) {
    font-size: ${typography.fontSizes.h2};
    margin: 0 auto ${spacing.xxl} auto;
  }
`;

const Hero = () => {
  const { t } = useTranslation();
  
  return (
    <HeroSection>
      <HeroContent>
        <HeroTitle>{t('homepage.hero.title')}</HeroTitle>
        <HeroSubtitle>{t('homepage.hero.subtitle')}</HeroSubtitle>
        <Button size="lg" variant="primary">
          {t('homepage.hero.cta')}
        </Button>
      </HeroContent>
    </HeroSection>
  );
};

Hero.propTypes = {
  // No props required for this component
};

export default Hero;