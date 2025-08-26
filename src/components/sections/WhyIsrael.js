import React from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';
import { useTranslation } from 'react-i18next';
import { colors, typography, spacing, layout } from '../../styles/theme';
import Card from '../common/Card';
import Icon from '../common/Icon';
import useLazyLoad from '../../hooks/useLazyLoad';

const WhyIsraelSection = styled.section`
  background-color: ${colors.softGray};
  padding: ${spacing.xxl} ${spacing.md};
  text-align: center;
  
  @media (min-width: 768px) {
    padding: ${spacing.xxl} ${spacing.lg};
  }
`;

const SectionWrapper = styled.div`
  max-width: ${layout.maxWidth};
  margin: 0 auto;
`;

const SectionTitle = styled.h2`
  font-family: ${typography.fonts.heading};
  font-size: ${typography.fontSizes.h2};
  font-weight: ${typography.fontWeights.bold};
  line-height: ${typography.lineHeights.heading};
  color: ${colors.deepNavy};
  margin: 0 0 ${spacing.xl} 0;
  
  @media (min-width: 768px) {
    margin: 0 0 ${spacing.xxl} 0;
  }
`;

const BenefitsGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: ${spacing.lg};
  
  @media (min-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
    gap: ${spacing.xl};
  }
  
  @media (min-width: 1024px) {
    grid-template-columns: repeat(4, 1fr);
  }
`;

const BenefitCard = styled(Card)`
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  height: 100%;
`;

const BenefitIcon = styled.div`
  margin-bottom: ${spacing.md};
`;

const BenefitTitle = styled.h3`
  font-family: ${typography.fonts.heading};
  font-size: ${typography.fontSizes.h3};
  font-weight: ${typography.fontWeights.bold};
  line-height: ${typography.lineHeights.heading};
  color: ${colors.deepNavy};
  margin: 0 0 ${spacing.sm} 0;
`;

const BenefitDescription = styled.p`
  font-family: ${typography.fonts.body};
  font-size: ${typography.fontSizes.small};
  line-height: ${typography.lineHeights.body};
  color: ${colors.deepNavy};
  margin: 0;
`;

// Loading skeleton for benefit cards
const BenefitCardSkeleton = styled.div`
  background-color: ${colors.cleanWhite};
  border-radius: ${layout.radii?.md || '12px'};
  padding: ${spacing.lg};
  height: 200px;
  animation: pulse 1.5s ease-in-out infinite alternate;
  
  @keyframes pulse {
    from { opacity: 0.7; }
    to { opacity: 1; }
  }
`;

// Map benefit titles to appropriate icons
const getIconForBenefit = (title) => {
  if (title.includes('Expertise') || title.includes('기술')) {
    return 'Award';
  } else if (title.includes('Healthcare System') || title.includes('의료 시스템')) {
    return 'Heart';
  } else if (title.includes('Personalized') || title.includes('개인')) {
    return 'User';
  } else if (title.includes('Cost-Effective') || title.includes('비용')) {
    return 'DollarSign';
  }
  return 'Plus'; // Default icon
};

const WhyIsrael = () => {
  const { t } = useTranslation();
  const { ref, inView } = useLazyLoad();
  const benefits = t('homepage.whyIsrael.benefits', { returnObjects: true });
  
  return (
    <WhyIsraelSection ref={ref}>
      <SectionWrapper>
        <SectionTitle>{t('homepage.whyIsrael.title')}</SectionTitle>
        {inView ? (
          <BenefitsGrid>
            {Array.isArray(benefits) && benefits.map((benefit, index) => (
              <BenefitCard key={index} padding="lg">
                <BenefitIcon>
                  <Icon 
                    name={getIconForBenefit(benefit.title)} 
                    size={48} 
                    color={colors.accentGreen} 
                  />
                </BenefitIcon>
                <BenefitTitle>{benefit.title}</BenefitTitle>
                <BenefitDescription>{benefit.description}</BenefitDescription>
              </BenefitCard>
            ))}
          </BenefitsGrid>
        ) : (
          // Show loading skeletons while not in view
          <BenefitsGrid>
            {Array.isArray(benefits) && benefits.map((_, index) => (
              <BenefitCardSkeleton key={index} />
            ))}
          </BenefitsGrid>
        )}
      </SectionWrapper>
    </WhyIsraelSection>
  );
};

WhyIsrael.propTypes = {
  // No props required for this component
};

export default WhyIsrael;