import React from 'react';
import PropTypes from 'prop-types';
import * as Icons from 'react-feather';
import { colors } from '../../styles/theme';

const Icon = ({ name, size = 24, color = colors.accentGreen, ...props }) => {
  // Check if the icon exists in react-feather
  const FeatherIcon = Icons[name];
  
  if (!FeatherIcon) {
    console.warn(`Icon '${name}' not found in react-feather`);
    return null;
  }
  
  return (
    <FeatherIcon
      size={size}
      color={color}
      aria-label={name}
      {...props}
    />
  );
};

Icon.propTypes = {
  name: PropTypes.string.isRequired,
  size: PropTypes.number,
  color: PropTypes.string
};

export default Icon;