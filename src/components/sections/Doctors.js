import React from 'react';
import styled from 'styled-components';
import { useTranslation } from 'react-i18next';
import PropTypes from 'prop-types';
import { colors, typography, spacing, layout } from '../../styles/theme';
import Card from '../common/Card';
import Icon from '../common/Icon';
import useLazyLoad from '../../hooks/useLazyLoad';

const DoctorsSection = styled.section`
  padding: ${spacing.xxl} 0;
  background-color: ${colors.cleanWhite};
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

const DoctorsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: ${spacing.lg};
  margin-top: ${spacing.xl};
`;

const DoctorCard = styled(Card)`
  display: flex;
  flex-direction: column;
  height: 100%;
  text-align: center;
`;

const DoctorImage = styled.div`
  width: 120px;
  height: 120px;
  border-radius: 50%;
  background-color: ${colors.softGray};
  margin: 0 auto ${spacing.md};
  display: flex;
  align-items: center;
  justify-content: center;
  
  svg {
    color: ${colors.gray400};
  }
`;

const DoctorName = styled.h3`
  font-family: ${typography.fonts.heading};
  font-size: ${typography.fontSizes.h3};
  font-weight: ${typography.fontWeights.bold};
  line-height: ${typography.lineHeights.heading};
  color: ${colors.deepNavy};
  margin-bottom: ${spacing.xxs};
`;

const DoctorSpecialty = styled.p`
  font-family: ${typography.fonts.body};
  font-size: ${typography.fontSizes.small};
  color: ${colors.primaryBlue};
  font-weight: ${typography.fontWeights.bold};
  margin-bottom: ${spacing.md};
`;

const DoctorCredentials = styled.p`
  font-family: ${typography.fonts.body};
  font-size: ${typography.fontSizes.small};
  color: ${colors.deepNavy};
  margin-bottom: ${spacing.sm};
`;

const DoctorAchievements = styled.p`
  font-family: ${typography.fonts.body};
  font-size: ${typography.fontSizes.small};
  line-height: ${typography.lineHeights.body};
  color: ${colors.deepNavy};
  flex-grow: 1;
  margin-bottom: ${spacing.lg};
`;

// Loading skeleton for doctor cards
const DoctorCardSkeleton = styled.div`
  background-color: ${colors.cleanWhite};
  border-radius: ${layout.radii?.md || '12px'};
  padding: ${spacing.lg};
  height: 350px;
  animation: pulse 1.5s ease-in-out infinite alternate;
  
  @keyframes pulse {
    from { opacity: 0.7; }
    to { opacity: 1; }
  }
`;

const Doctors = () => {
  const { t } = useTranslation();
  const { ref, inView } = useLazyLoad();

  // Get doctors data from translation file
  const doctorsData = t('homepage.doctors.items', { returnObjects: true });

  return (
    <DoctorsSection ref={ref}>
      <Container>
        <SectionHeader>
          <Title>{t('homepage.doctors.title')}</Title>
          <Description>{t('homepage.doctors.description')}</Description>
        </SectionHeader>
        {inView ? (
          <DoctorsGrid>
            {Array.isArray(doctorsData) && doctorsData.map((doctor, index) => (
              <DoctorCard key={index} padding="lg">
                <DoctorImage>
                  <Icon name="User" size={48} />
                </DoctorImage>
                <DoctorName>{doctor.name}</DoctorName>
                <DoctorSpecialty>{doctor.specialty}</DoctorSpecialty>
                <DoctorCredentials>{doctor.credentials}</DoctorCredentials>
                <DoctorAchievements>{doctor.achievements}</DoctorAchievements>
              </DoctorCard>
            ))}
          </DoctorsGrid>
        ) : (
          // Show loading skeletons while not in view
          <DoctorsGrid>
            {Array.isArray(doctorsData) && doctorsData.map((_, index) => (
              <DoctorCardSkeleton key={index} />
            ))}
          </DoctorsGrid>
        )}
      </Container>
    </DoctorsSection>
  );
};

Doctors.propTypes = {
  // No props needed for this component
};

export default Doctors;