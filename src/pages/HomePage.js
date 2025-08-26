import React from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';
import Hero from '../components/sections/Hero';
import WhyIsrael from '../components/sections/WhyIsrael';
import Services from '../components/sections/Services';
import Testimonials from '../components/sections/Testimonials';
import Doctors from '../components/sections/Doctors';

const HomePageContainer = styled.div`
  width: 100%;
`;

const HomePage = () => {
  return (
    <HomePageContainer>
      <Hero />
      <WhyIsrael />
      <Services />
      <Testimonials />
      <Doctors />
    </HomePageContainer>
  );
};

HomePage.propTypes = {
  // No props needed for this component
};

export default HomePage;