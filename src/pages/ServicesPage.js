import React, { useState } from 'react';
import styled from 'styled-components';
import { useTranslation } from 'react-i18next';
import PropTypes from 'prop-types';
import { colors, typography, spacing, layout } from '../styles/theme';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Icon from '../components/common/Icon';

const ServicesPageContainer = styled.div`
  padding: ${spacing.xxl} 0;
  background-color: ${colors.cleanWhite};
`;

const Container = styled.div`
  max-width: ${layout.maxWidth};
  margin: 0 auto;
  padding: 0 ${spacing.lg};
`;

const PageHeader = styled.div`
  text-align: center;
  margin-bottom: ${spacing.xl};
`;

const Title = styled.h1`
  font-family: ${typography.fonts.heading};
  font-size: ${typography.fontSizes.h2};
  font-weight: ${typography.fontWeights.bold};
  line-height: ${typography.lineHeights.heading};
  color: ${colors.deepNavy};
  margin-bottom: ${spacing.sm};
`;

const Subtitle = styled.p`
  font-family: ${typography.fonts.body};
  font-size: ${typography.fontSizes.body};
  line-height: ${typography.lineHeights.body};
  color: ${colors.deepNavy};
  max-width: 700px;
  margin: 0 auto;
`;

const SearchAndFilterSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${spacing.md};
  margin-bottom: ${spacing.xl};
  
  @media (min-width: 768px) {
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
  }
`;

const SearchBox = styled.div`
  position: relative;
  flex-grow: 1;
  max-width: 500px;
`;

const SearchInput = styled.input`
  width: 100%;
  padding: ${spacing.sm} ${spacing.sm} ${spacing.sm} ${spacing.xl};
  font-family: ${typography.fonts.body};
  font-size: ${typography.fontSizes.body};
  border: 1px solid ${colors.gray400};
  border-radius: ${spacing.xxs};
  background-color: ${colors.cleanWhite};
  
  &:focus {
    outline: none;
    border-color: ${colors.primaryBlue};
    box-shadow: 0 0 0 2px rgba(42, 98, 143, 0.2);
  }
`;

const SearchIcon = styled.div`
  position: absolute;
  left: ${spacing.sm};
  top: 50%;
  transform: translateY(-50%);
  color: ${colors.gray400};
`;

const FilterBox = styled.div`
  display: flex;
  gap: ${spacing.sm};
  flex-wrap: wrap;
`;

const FilterButton = styled(Button)`
  background-color: ${({ active }) => active ? colors.primaryBlue : 'transparent'};
  color: ${({ active }) => active ? colors.cleanWhite : colors.primaryBlue};
  border: 2px solid ${colors.primaryBlue};
  
  &:hover {
    background-color: ${({ active }) => active ? colors.primaryBlue : colors.softGray};
    transform: translateY(0);
    box-shadow: none;
  }
`;

const ServicesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: ${spacing.lg};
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

const Services = () => {
  const { t } = useTranslation();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  
  // Get services data from translation file
  const servicesData = t('homepage.services.items', { returnObjects: true });
  
  // For now, we'll use the same services data, but in a real app this would be more detailed
  const detailedServicesData = servicesData.map((service, index) => ({
    ...service,
    id: index,
    detailedDescription: `This is a more detailed description of our ${service.title} service. Our team of experts provides world-class care using the latest technologies and techniques. We personalize each treatment plan to meet your specific needs and goals.`,
    features: [
      "World-class medical expertise",
      "Personalized treatment plans",
      "State-of-the-art facilities",
      "Comprehensive care coordination",
      "Multilingual support staff"
    ]
  }));

  // Filter services based on search term and selected filter
  const filteredServices = detailedServicesData.filter(service => {
    const matchesSearch = service.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          service.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          (service.detailedDescription && service.detailedDescription.toLowerCase().includes(searchTerm.toLowerCase()));
    
    // For now, we don't have categories, so all services pass the filter
    const matchesFilter = selectedFilter === 'all';
    
    return matchesSearch && matchesFilter;
  });

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleFilterChange = (filter) => {
    setSelectedFilter(filter);
  };

  return (
    <ServicesPageContainer>
      <Container>
        <PageHeader>
          <Title>{t('homepage.services.title')}</Title>
          <Subtitle>{t('homepage.services.description')}</Subtitle>
        </PageHeader>

        <SearchAndFilterSection>
          <SearchBox>
            <SearchIcon>
              <Icon name="Search" size={20} color={colors.gray400} />
            </SearchIcon>
            <SearchInput
              type="text"
              placeholder="Search services..."
              value={searchTerm}
              onChange={handleSearchChange}
            />
          </SearchBox>
          
          <FilterBox>
            <FilterButton 
              size="md" 
              variant="secondary"
              active={selectedFilter === 'all'}
              onClick={() => handleFilterChange('all')}
            >
              All Services
            </FilterButton>
          </FilterBox>
        </SearchAndFilterSection>

        <ServicesGrid>
          {filteredServices.map((service) => (
            <ServiceCard key={service.id} padding="lg">
              <ServiceIcon>
                <Icon name="PlusCircle" size={48} />
              </ServiceIcon>
              <ServiceTitle>{service.title}</ServiceTitle>
              <ServiceDescription>{service.description}</ServiceDescription>
              <ServiceDescription>{service.detailedDescription}</ServiceDescription>
              <Button variant="primary" size="md">
                {t('header.nav.contact')}
              </Button>
            </ServiceCard>
          ))}
        </ServicesGrid>
      </Container>
    </ServicesPageContainer>
  );
};

Services.propTypes = {
  // No props needed for this component
};

export default Services;