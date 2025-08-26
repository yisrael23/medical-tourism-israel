import React from 'react';
import styled from 'styled-components';
import { useTranslation } from 'react-i18next';
import PropTypes from 'prop-types';
import { colors, typography, spacing, layout } from '../../styles/theme';
import Card from '../common/Card';
import Button from '../common/Button';
import Icon from '../common/Icon';
import useLazyLoad from '../../hooks/useLazyLoad';

const ServicesSection = styled.section`
  padding: ${spacing.xxl} 0;
  background-color: ${colors.softGray};
`;

const Container = styled.div`
  max-width: ${layout.maxWidth};
  margin: 0 auto;
  padding: 0 ${spacing.lg};
`;

const SectionHeader = styled.div`
  text-align: center;
  margin-bottom: ${spacing.xl};
`;

const Title = styled.h2`
  font-family: ${typography.fonts.heading};
  font-size: ${typography.fontSizes.h2};
  font-weight: ${typography.fontWeights.bold};
  line-height: ${typography.lineHeights.heading};
  color: ${colors.deepNavy};
  margin-bottom: ${spacing.sm};
`;

const Description = styled.p`
  font-family: ${typography.fonts.body};
  font-size: ${typography.fontSizes.body};
  line-height: ${typography.lineHeights.body};
  color: ${colors.deepNavy};
  max-width: 700px;
  margin: 0 auto;
`;

const ServicesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: ${spacing.lg};
  margin-top: ${spacing.xl};
`;

const ServiceCard = styled(Card)`
  display: flex;
  flex-direction: column;
  height: 100%;
`;

const ServiceIcon = styled.div`
  margin-bottom: ${spacing.md};
`;

const ServiceTitle = styled.h3`
  font-family: ${typography.fonts.heading};
  font-size: ${typography.fontSizes.h3};
  font-weight: ${typography.fontWeights.bold};
  line-height: ${typography.lineHeights.heading};
  color: ${colors.deepNavy};
  margin-bottom: ${spacing.xs};
`;

const ServiceDescription = styled.p`
  font-family: ${typography.fonts.body};
  font-size: ${typography.fontSizes.body};
  line-height: ${typography.lineHeights.body};
  color: ${colors.deepNavy};
  flex-grow: 1;
  margin-bottom: ${spacing.lg};
`;

// Loading skeleton for service cards
const ServiceCardSkeleton = styled.div`
  background-color: ${colors.cleanWhite};
  border-radius: ${layout.radii?.md || '12px'};
  padding: ${spacing.lg};
  height: 300px;
  animation: pulse 1.5s ease-in-out infinite alternate;
  
  @keyframes pulse {
    from { opacity: 0.7; }
    to { opacity: 1; }
  }
`;

const Services = () => {
  const { t } = useTranslation();
  const { ref, inView } = useLazyLoad();

  // Get services data from translation file
  const servicesData = t('homepage.services.items', { returnObjects: true });

  return (
    <ServicesSection ref={ref}>
      <Container>
        <SectionHeader>
          <Title>{t('homepage.services.title')}</Title>
          <Description>{t('homepage.services.description')}</Description>
        </SectionHeader>
        {inView ? (
          <ServicesGrid>
            {Array.isArray(servicesData) && servicesData.map((service, index) => (
              <ServiceCard key={index} padding="lg">
                <ServiceIcon>
                  <Icon name="PlusCircle" size={48} />
                </ServiceIcon>
                <ServiceTitle>{service.title}</ServiceTitle>
                <ServiceDescription>{service.description}</ServiceDescription>
                <Button variant="secondary" size="md">
                  {t('header.nav.contact')}
                </Button>
              </ServiceCard>
            ))}
          </ServicesGrid>
        ) : (
          // Show loading skeletons while not in view
          <ServicesGrid>
            {Array.isArray(servicesData) && servicesData.map((_, index) => (
              <ServiceCardSkeleton key={index} />
            ))}
          </ServicesGrid>
        )}
      </Container>
    </ServicesSection>
  );
};

Services.propTypes = {
  // No props needed for this component
};

export default Services;