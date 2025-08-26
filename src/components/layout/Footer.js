import React from 'react';
import styled from 'styled-components';
import { useTranslation } from 'react-i18next';
import PropTypes from 'prop-types';
import { colors, typography, spacing, layout } from '../../styles/theme';

const FooterContainer = styled.footer`
  background-color: ${colors.deepNavy};
  color: ${colors.cleanWhite};
  padding: ${spacing.xxl} 0;
`;

const FooterWrapper = styled.div`
  max-width: ${layout.maxWidth};
  margin: 0 auto;
  padding: 0 ${spacing.lg};
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: ${spacing.xl};
`;

const FooterSection = styled.div`
  margin-bottom: ${spacing.lg};
`;

const FooterTitle = styled.h3`
  font-family: ${typography.fonts.heading};
  font-size: ${typography.fontSizes.h3};
  font-weight: ${typography.fontWeights.bold};
  color: ${colors.cleanWhite};
  margin-bottom: ${spacing.md};
  margin-top: 0;
`;

const FooterList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
`;

const FooterListItem = styled.li`
  margin-bottom: ${spacing.sm};
`;

const FooterLink = styled.a`
  font-family: ${typography.fonts.body};
  font-size: ${typography.fontSizes.body};
  color: ${colors.gray400};
  text-decoration: none;
  transition: color 0.3s ease;

  &:hover {
    color: ${colors.cleanWhite};
  }
`;

const ContactInfo = styled.address`
  font-family: ${typography.fonts.body};
  font-size: ${typography.fontSizes.body};
  font-style: normal;
  color: ${colors.gray400};
  line-height: ${typography.lineHeights.body};
  margin: 0;
`;

const Copyright = styled.div`
  grid-column: 1 / -1;
  padding-top: ${spacing.lg};
  margin-top: ${spacing.lg};
  border-top: 1px solid ${colors.gray800};
  text-align: center;
  font-family: ${typography.fonts.body};
  font-size: ${typography.fontSizes.small};
  color: ${colors.gray400};
`;

const Footer = () => {
  const { t } = useTranslation();

  const navItems = [
    { key: 'home', label: t('footer.links.home'), href: '/' },
    { key: 'treatments', label: t('footer.links.treatments'), href: '/treatments' },
    { key: 'about', label: t('footer.links.about'), href: '/about' },
    { key: 'contact', label: t('footer.links.contact'), href: '/contact' }
  ];

  return (
    <FooterContainer>
      <FooterWrapper>
        <FooterSection>
          <FooterTitle>Israel Med Companion</FooterTitle>
          <ContactInfo>
            <p>{t('footer.contact.title')}</p>
            <p>{t('footer.contact.address')}</p>
            <p>{t('footer.contact.phone')}</p>
            <p>{t('footer.contact.email')}</p>
          </ContactInfo>
        </FooterSection>

        <FooterSection>
          <FooterTitle>Quick Links</FooterTitle>
          <FooterList>
            {navItems.map((item) => (
              <FooterListItem key={item.key}>
                <FooterLink href={item.href}>{item.label}</FooterLink>
              </FooterListItem>
            ))}
          </FooterList>
        </FooterSection>

        <FooterSection>
          <FooterTitle>Certifications</FooterTitle>
          <ContactInfo>
            <p>ISO 9001:2015 Certified</p>
            <p>Joint Commission International Accredited</p>
            <p>Israeli Ministry of Health Approved</p>
          </ContactInfo>
        </FooterSection>

        <Copyright>
          &copy; {new Date().getFullYear()} Israel Med Companion. All rights reserved.
        </Copyright>
      </FooterWrapper>
    </FooterContainer>
  );
};

Footer.propTypes = {
  // No props required for this component
};

export default Footer;