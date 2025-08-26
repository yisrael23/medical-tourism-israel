import React from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';
import { colors, typography, radii, shadows, spacing } from '../../styles/theme';

const StyledButton = styled.button`
  font-family: ${typography.fonts.heading};
  font-weight: ${typography.fontWeights.bold};
  border-radius: ${radii.sm};
  border: none;
  cursor: pointer;
  transition: all 0.3s ease;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  
  /* Size variants */
  ${({ size }) => size === 'lg' && `
    padding: ${spacing.sm} ${spacing.lg};
    font-size: ${typography.fontSizes.body};
  `}
  
  ${({ size }) => size === 'md' && `
    padding: ${spacing.xs} ${spacing.md};
    font-size: ${typography.fontSizes.small};
  `}
  
  /* Style variants */
  ${({ variant }) => variant === 'primary' && `
    background-color: ${colors.primaryBlue};
    color: ${colors.cleanWhite};
    
    &:hover {
      transform: translateY(-3px);
      box-shadow: ${shadows.lg_hover};
    }
  `}
  
  ${({ variant }) => variant === 'secondary' && `
    background-color: transparent;
    color: ${colors.primaryBlue};
    border: 2px solid ${colors.primaryBlue};
    
    &:hover {
      transform: translateY(-3px);
      box-shadow: ${shadows.lg_hover};
    }
  `}
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    transform: none;
    box-shadow: none;
  }
`;

const Button = ({ 
  variant = 'primary', 
  size = 'md', 
  onClick, 
  children, 
  disabled = false,
  ...props 
}) => {
  return (
    <StyledButton
      variant={variant}
      size={size}
      onClick={onClick}
      disabled={disabled}
      {...props}
    >
      {children}
    </StyledButton>
  );
};

Button.propTypes = {
  variant: PropTypes.oneOf(['primary', 'secondary']),
  size: PropTypes.oneOf(['md', 'lg']),
  onClick: PropTypes.func,
  children: PropTypes.node.isRequired,
  disabled: PropTypes.bool
};

export default Button;