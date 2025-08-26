import React from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';
import { layout, spacing } from '../../styles/theme';

const Wrapper = styled.div`
  max-width: ${layout.maxWidth};
  margin: 0 auto;
  padding: 0 ${spacing.lg};
  padding-top: ${({ hasHeader }) => hasHeader ? spacing.xxl : spacing.lg};
  padding-bottom: ${({ hasFooter }) => hasFooter ? spacing.xxl : spacing.lg};
  min-height: ${({ hasHeader, hasFooter }) => {
    let minHeight = '100vh';
    if (hasHeader) minHeight += ` - 100px`; // Approximate header height
    if (hasFooter) minHeight += ` - 200px`; // Approximate footer height
    return minHeight;
  }};
`;

const PageWrapper = ({ 
  children, 
  hasHeader = true, 
  hasFooter = true,
  ...props 
}) => {
  return (
    <Wrapper 
      hasHeader={hasHeader} 
      hasFooter={hasFooter}
      {...props}
    >
      {children}
    </Wrapper>
  );
};

PageWrapper.propTypes = {
  children: PropTypes.node.isRequired,
  hasHeader: PropTypes.bool,
  hasFooter: PropTypes.bool
};

export default PageWrapper;