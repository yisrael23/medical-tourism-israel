import React from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';
import { colors, radii, shadows, spacing } from '../../styles/theme';

const StyledCard = styled.div`
  background-color: ${colors.cleanWhite};
  border-radius: ${radii.md};
  box-shadow: ${shadows.md};
  padding: ${({ padding }) => padding === 'lg' ? spacing.xl : spacing.lg};
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: ${shadows.lg_hover};
  }
`;

const Card = ({ children, padding = 'md', ...props }) => {
  return (
    <StyledCard padding={padding} {...props}>
      {children}
    </StyledCard>
  );
};

Card.propTypes = {
  children: PropTypes.node.isRequired,
  padding: PropTypes.oneOf(['md', 'lg'])
};

export default Card;