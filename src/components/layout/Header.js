import React, { useState } from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '../../contexts/LanguageContext';
import { colors, typography, spacing, shadows, layout } from '../../styles/theme';
import Button from '../common/Button';
import { Menu, X } from 'react-feather';

// Styled components
const HeaderContainer = styled.header`
  background-color: ${colors.cleanWhite};
  box-shadow: ${shadows.sm};
  position: sticky;
  top: 0;
  z-index: 100;
`;

const HeaderWrapper = styled.div`
  max-width: ${layout.maxWidth};
  margin: 0 auto;
  padding: ${spacing.sm} ${spacing.md};
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Logo = styled.div`
  font-family: ${typography.fonts.heading};
  font-weight: ${typography.fontWeights.bold};
  font-size: ${typography.fontSizes.h3};
  color: ${colors.primaryBlue};
  text-decoration: none;
  
  &:hover {
    color: ${colors.deepNavy};
  }
`;

const Nav = styled.nav`
  display: flex;
  align-items: center;
  
  @media (max-width: 768px) {
    display: ${({ isOpen }) => (isOpen ? 'flex' : 'none')};
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: ${colors.cleanWhite};
    flex-direction: column;
    justify-content: center;
    z-index: 99;
  }
`;

const NavList = styled.ul`
  display: flex;
  list-style: none;
  margin: 0;
  padding: 0;
  gap: ${spacing.lg};
  
  @media (max-width: 768px) {
    flex-direction: column;
    gap: ${spacing.xl};
    align-items: center;
  }
`;

const NavItem = styled.li`
  margin: 0;
`;

const NavLink = styled.a`
  font-family: ${typography.fonts.body};
  font-size: ${typography.fontSizes.small};
  font-weight: ${typography.fontWeights.bold};
  color: ${colors.deepNavy};
  text-decoration: none;
  padding: ${spacing.xs} ${spacing.sm};
  border-radius: ${spacing.xxs};
  transition: all 0.3s ease;
  
  &:hover {
    color: ${colors.primaryBlue};
    background-color: ${colors.softGray};
  }
  
  &.active {
    color: ${colors.primaryBlue};
  }
  
  @media (max-width: 768px) {
    font-size: ${typography.fontSizes.body};
    padding: ${spacing.sm} ${spacing.md};
  }
`;

const LanguageSelector = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  margin-inline-end: ${spacing.lg};
`;

const LanguageButton = styled.button`
  display: flex;
  align-items: center;
  background: none;
  border: none;
  font-family: ${typography.fonts.body};
  font-size: ${typography.fontSizes.small};
  color: ${colors.deepNavy};
  cursor: pointer;
  padding: ${spacing.xs} ${spacing.sm};
  border-radius: ${spacing.xxs};
  transition: all 0.3s ease;
  
  &:hover {
    background-color: ${colors.softGray};
  }
  
  @media (max-width: 768px) {
    font-size: ${typography.fontSizes.body};
  }
`;

const LanguageList = styled.ul`
  position: absolute;
  top: 100%;
  right: 0;
  background-color: ${colors.cleanWhite};
  box-shadow: ${shadows.md};
  border-radius: ${spacing.xxs};
  list-style: none;
  padding: ${spacing.xs} 0;
  margin: ${spacing.xs} 0 0 0;
  min-width: 120px;
  display: ${({ isOpen }) => (isOpen ? 'block' : 'none')};
  
  @media (max-width: 768px) {
    position: static;
    display: block;
    box-shadow: none;
    padding: 0;
    margin: 0;
  }
`;

const LanguageItem = styled.li`
  margin: 0;
  
  &:hover {
    background-color: ${colors.softGray};
  }
`;

const LanguageOption = styled.button`
  width: 100%;
  text-align: start;
  background: none;
  border: none;
  font-family: ${typography.fonts.body};
  font-size: ${typography.fontSizes.small};
  color: ${colors.deepNavy};
  cursor: pointer;
  padding: ${spacing.xs} ${spacing.md} ${spacing.xs} ${spacing.sm};
  transition: all 0.3s ease;
  
  &:hover {
    color: ${colors.primaryBlue};
  }
  
  &.active {
    font-weight: ${typography.fontWeights.bold};
    color: ${colors.primaryBlue};
  }
  
  @media (max-width: 768px) {
    font-size: ${typography.fontSizes.body};
    padding: ${spacing.sm} ${spacing.md};
  }
`;

const MobileMenuButton = styled.button`
  display: none;
  background: none;
  border: none;
  color: ${colors.deepNavy};
  cursor: pointer;
  padding: ${spacing.xs};
  border-radius: ${spacing.xxs};
  
  &:hover {
    background-color: ${colors.softGray};
  }
  
  @media (max-width: 768px) {
    display: block;
  }
`;

const MobileCloseButton = styled.button`
  display: none;
  position: absolute;
  top: ${spacing.md};
  right: ${spacing.md};
  background: none;
  border: none;
  color: ${colors.deepNavy};
  cursor: pointer;
  padding: ${spacing.xs};
  border-radius: ${spacing.xxs};
  
  &:hover {
    background-color: ${colors.softGray};
  }
  
  @media (max-width: 768px) {
    display: block;
  }
`;

const HeaderActions = styled.div`
  display: flex;
  align-items: center;
`;

// Language options with their display names
const languageOptions = [
  { code: 'en', name: 'English' },
  { code: 'he', name: 'עברית' },
  { code: 'ar', name: 'العربية' },
  { code: 'ru', name: 'Русский' }
];

const Header = () => {
  const { t } = useTranslation();
  const { language, changeLanguage } = useLanguage();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLanguageMenuOpen, setIsLanguageMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const toggleLanguageMenu = () => {
    setIsLanguageMenuOpen(!isLanguageMenuOpen);
  };

  const handleLanguageChange = (lng) => {
    changeLanguage(lng);
    setIsLanguageMenuOpen(false);
  };

  const navItems = [
    { key: 'home', label: t('header.nav.home'), href: '/' },
    { key: 'treatments', label: t('header.nav.treatments'), href: '/treatments' },
    { key: 'about', label: t('header.nav.about'), href: '/about' },
    { key: 'contact', label: t('header.nav.contact'), href: '/contact' }
  ];

  return (
    <HeaderContainer>
      <HeaderWrapper>
        <Logo href="/">Israel Med Companion</Logo>
        
        <MobileMenuButton onClick={toggleMenu} aria-label="Toggle menu">
          <Menu size={24} />
        </MobileMenuButton>
        
        <Nav isOpen={isMenuOpen}>
          <MobileCloseButton onClick={toggleMenu} aria-label="Close menu">
            <X size={24} />
          </MobileCloseButton>
          
          <NavList>
            {navItems.map((item) => (
              <NavItem key={item.key}>
                <NavLink href={item.href}>{item.label}</NavLink>
              </NavItem>
            ))}
          </NavList>
          
          <HeaderActions>
            <LanguageSelector>
              <LanguageButton onClick={toggleLanguageMenu} aria-label={t('header.languageSelector')}>
                {language.toUpperCase()}
              </LanguageButton>
              <LanguageList isOpen={isLanguageMenuOpen}>
                {languageOptions.map((option) => (
                  <LanguageItem key={option.code}>
                    <LanguageOption
                      onClick={() => handleLanguageChange(option.code)}
                      className={language === option.code ? 'active' : ''}
                    >
                      {option.name}
                    </LanguageOption>
                  </LanguageItem>
                ))}
              </LanguageList>
            </LanguageSelector>
            
            <Button size="md" variant="primary">
              {t('homepage.hero.cta')}
            </Button>
          </HeaderActions>
        </Nav>
      </HeaderWrapper>
    </HeaderContainer>
  );
};

Header.propTypes = {
  // No props required for this component
};

export default Header;