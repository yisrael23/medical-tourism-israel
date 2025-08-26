import React from 'react';
import styled from 'styled-components';
import { useTranslation } from 'react-i18next';
import PropTypes from 'prop-types';
import { colors, typography, spacing, layout } from '../styles/theme';
import Card from '../components/common/Card';
import Icon from '../components/common/Icon';

const AboutPageContainer = styled.div`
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

const Section = styled.section`
  margin-bottom: ${spacing.xxl};
`;

const SectionTitle = styled.h2`
  font-family: ${typography.fonts.heading};
  font-size: ${typography.fontSizes.h2};
  font-weight: ${typography.fontWeights.bold};
  line-height: ${typography.lineHeights.heading};
  color: ${colors.deepNavy};
  margin-bottom: ${spacing.lg};
  text-align: center;
`;

const StoryContent = styled.p`
  font-family: ${typography.fonts.body};
  font-size: ${typography.fontSizes.body};
  line-height: ${typography.lineHeights.body};
  color: ${colors.deepNavy};
  max-width: 800px;
  margin: 0 auto;
  text-align: center;
`;

const TeamGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: ${spacing.lg};
  margin-top: ${spacing.xl};
`;

const TeamMemberCard = styled(Card)`
  display: flex;
  flex-direction: column;
  height: 100%;
  text-align: center;
`;

const MemberImage = styled.div`
  width: 100px;
  height: 100px;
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

const MemberName = styled.h3`
  font-family: ${typography.fonts.heading};
  font-size: ${typography.fontSizes.h3};
  font-weight: ${typography.fontWeights.bold};
  line-height: ${typography.lineHeights.heading};
  color: ${colors.deepNavy};
  margin-bottom: ${spacing.xxs};
`;

const MemberPosition = styled.p`
  font-family: ${typography.fonts.body};
  font-size: ${typography.fontSizes.small};
  color: ${colors.primaryBlue};
  font-weight: ${typography.fontWeights.bold};
  margin-bottom: ${spacing.md};
`;

const MemberBio = styled.p`
  font-family: ${typography.fonts.body};
  font-size: ${typography.fontSizes.body};
  line-height: ${typography.lineHeights.body};
  color: ${colors.deepNavy};
  flex-grow: 1;
`;

const CertificationsList = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: ${spacing.md};
  margin-top: ${spacing.lg};
`;

const CertificationItem = styled(Card)`
  display: flex;
  align-items: center;
  gap: ${spacing.sm};
`;

const CertificationIcon = styled.div`
  color: ${colors.accentGreen};
`;

const CertificationText = styled.p`
  font-family: ${typography.fonts.body};
  font-size: ${typography.fontSizes.body};
  line-height: ${typography.lineHeights.body};
  color: ${colors.deepNavy};
  margin: 0;
`;

const About = () => {
  const { t } = useTranslation();

  // Get about data from translation file
  const storyContent = t('about.story.content');
  const teamMembers = t('about.team.members', { returnObjects: true });
  const certifications = t('about.certifications.items', { returnObjects: true });

  return (
    <AboutPageContainer>
      <Container>
        <PageHeader>
          <Title>{t('about.title')}</Title>
          <Subtitle>{t('about.subtitle')}</Subtitle>
        </PageHeader>

        <Section>
          <SectionTitle>{t('about.story.title')}</SectionTitle>
          <StoryContent>{storyContent}</StoryContent>
        </Section>

        <Section>
          <SectionTitle>{t('about.team.title')}</SectionTitle>
          <TeamGrid>
            {Array.isArray(teamMembers) && teamMembers.map((member, index) => (
              <TeamMemberCard key={index} padding="lg">
                <MemberImage>
                  <Icon name="User" size={48} />
                </MemberImage>
                <MemberName>{member.name}</MemberName>
                <MemberPosition>{member.position}</MemberPosition>
                <MemberBio>{member.bio}</MemberBio>
              </TeamMemberCard>
            ))}
          </TeamGrid>
        </Section>

        <Section>
          <SectionTitle>{t('about.certifications.title')}</SectionTitle>
          <CertificationsList>
            {Array.isArray(certifications) && certifications.map((certification, index) => (
              <CertificationItem key={index} padding="md">
                <CertificationIcon>
                  <Icon name="CheckCircle" size={24} />
                </CertificationIcon>
                <CertificationText>{certification}</CertificationText>
              </CertificationItem>
            ))}
          </CertificationsList>
        </Section>
      </Container>
    </AboutPageContainer>
  );
};

About.propTypes = {
  // No props needed for this component
};

export default About;