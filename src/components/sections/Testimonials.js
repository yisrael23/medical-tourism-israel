import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { useTranslation } from 'react-i18next';
import PropTypes from 'prop-types';
import { colors, typography, spacing, layout, shadows, radii } from '../../styles/theme';
import Card from '../common/Card';
import Icon from '../common/Icon';
import useLazyLoad from '../../hooks/useLazyLoad';

const TestimonialsSection = styled.section`
  padding: ${spacing.xxl} 0;
  background-color: ${colors.warmPeach};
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

const CarouselContainer = styled.div`
  position: relative;
  max-width: 800px;
  margin: 0 auto;
  overflow: hidden;
`;

const CarouselWrapper = styled.div`
  display: flex;
  transition: transform 0.5s ease-in-out;
`;

const CarouselItem = styled.div`
  min-width: 100%;
  padding: 0 ${spacing.sm};
`;

const TestimonialCard = styled(Card)`
  background-color: ${colors.cleanWhite};
  border-radius: ${radii.md};
  box-shadow: ${shadows.md};
  padding: ${spacing.xl};
  height: 100%;
  display: flex;
  flex-direction: column;
  text-align: center;
`;

const Quote = styled.p`
  font-family: ${typography.fonts.body};
  font-size: ${typography.fontSizes.body};
  line-height: ${typography.lineHeights.body};
  color: ${colors.deepNavy};
  font-style: italic;
  margin-bottom: ${spacing.lg};
  flex-grow: 1;
`;

const Author = styled.div`
  margin-top: auto;
`;

const AuthorName = styled.h4`
  font-family: ${typography.fonts.heading};
  font-size: ${typography.fontSizes.h3};
  font-weight: ${typography.fontWeights.bold};
  color: ${colors.deepNavy};
  margin-bottom: ${spacing.xxs};
`;

const AuthorCountry = styled.p`
  font-family: ${typography.fonts.body};
  font-size: ${typography.fontSizes.small};
  color: ${colors.gray400};
  margin: 0;
`;

const Rating = styled.div`
  display: flex;
  justify-content: center;
  margin: ${spacing.md} 0;
`;

const NavigationButton = styled.button`
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background-color: ${colors.cleanWhite};
  border: none;
  border-radius: 50%;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: ${shadows.sm};
  transition: all 0.3s ease;
  z-index: 2;

  &:hover {
    background-color: ${colors.softGray};
    transform: translateY(-50%) scale(1.1);
  }

  &:focus {
    outline: 2px solid ${colors.primaryBlue};
  }

  @media (max-width: 768px) {
    width: 30px;
    height: 30px;
  }
`;

const PrevButton = styled(NavigationButton)`
  left: 10px;
`;

const NextButton = styled(NavigationButton)`
  right: 10px;
`;

const Indicators = styled.div`
  display: flex;
  justify-content: center;
  margin-top: ${spacing.lg};
`;

const Indicator = styled.button`
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background-color: ${({ active }) => active ? colors.primaryBlue : colors.gray400};
  border: none;
  margin: 0 ${spacing.xs};
  cursor: pointer;
  transition: background-color 0.3s ease;

  &:hover {
    background-color: ${colors.primaryBlue};
  }
`;

// Loading skeleton for testimonials
const TestimonialSkeleton = styled.div`
  background-color: ${colors.cleanWhite};
  border-radius: ${layout.radii?.md || '12px'};
  padding: ${spacing.xl};
  height: 300px;
  animation: pulse 1.5s ease-in-out infinite alternate;
  
  @keyframes pulse {
    from { opacity: 0.7; }
    to { opacity: 1; }
  }
`;

const Testimonials = () => {
  const { t } = useTranslation();
  const { ref, inView } = useLazyLoad();
  const [currentIndex, setCurrentIndex] = useState(0);
  
  // Get testimonials data from translation file
  const testimonialsData = t('homepage.testimonials.items', { returnObjects: true });

  // Auto-advance carousel every 5 seconds (only when in view)
  useEffect(() => {
    if (!inView) return;
    
    const interval = setInterval(() => {
      goToNext();
    }, 5000);
    
    return () => clearInterval(interval);
  }, [currentIndex, testimonialsData, inView]);

  const goToPrev = () => {
    const isFirstSlide = currentIndex === 0;
    const newIndex = isFirstSlide ? testimonialsData.length - 1 : currentIndex - 1;
    setCurrentIndex(newIndex);
  };

  const goToNext = () => {
    const isLastSlide = currentIndex === testimonialsData.length - 1;
    const newIndex = isLastSlide ? 0 : currentIndex + 1;
    setCurrentIndex(newIndex);
  };

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  // Render star ratings
  const renderRating = (rating) => {
    return (
      <Rating>
        {[...Array(5)].map((_, i) => (
          <Icon 
            key={i} 
            name="Star" 
            size={20} 
            color={i < rating ? colors.accentGreen : colors.gray400} 
            fill={i < rating ? colors.accentGreen : 'none'} 
          />
        ))}
      </Rating>
    );
  };

  return (
    <TestimonialsSection ref={ref}>
      <Container>
        <SectionHeader>
          <Title>{t('homepage.testimonials.title')}</Title>
          <Description>{t('homepage.testimonials.description')}</Description>
        </SectionHeader>
        
        {inView ? (
          <CarouselContainer>
            <CarouselWrapper style={{ transform: `translateX(-${currentIndex * 100}%)` }}>
              {Array.isArray(testimonialsData) && testimonialsData.map((testimonial, index) => (
                <CarouselItem key={index}>
                  <TestimonialCard>
                    {renderRating(testimonial.rating)}
                    <Quote>"{testimonial.text}"</Quote>
                    <Author>
                      <AuthorName>{testimonial.name}</AuthorName>
                      <AuthorCountry>{testimonial.country}</AuthorCountry>
                    </Author>
                  </TestimonialCard>
                </CarouselItem>
              ))}
            </CarouselWrapper>
            
            <PrevButton onClick={goToPrev} aria-label="Previous testimonial">
              <Icon name="ChevronLeft" size={24} color={colors.deepNavy} />
            </PrevButton>
            <NextButton onClick={goToNext} aria-label="Next testimonial">
              <Icon name="ChevronRight" size={24} color={colors.deepNavy} />
            </NextButton>
            
            <Indicators>
              {Array.isArray(testimonialsData) && testimonialsData.map((_, index) => (
                <Indicator 
                  key={index} 
                  active={index === currentIndex} 
                  onClick={() => goToSlide(index)} 
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </Indicators>
          </CarouselContainer>
        ) : (
          // Show loading skeleton while not in view
          <CarouselContainer>
            <CarouselWrapper>
              <CarouselItem>
                <TestimonialSkeleton />
              </CarouselItem>
            </CarouselWrapper>
          </CarouselContainer>
        )}
      </Container>
    </TestimonialsSection>
  );
};

Testimonials.propTypes = {
  // No props needed for this component
};

export default Testimonials;