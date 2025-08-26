import React from 'react';
import styled from 'styled-components';
import { useTranslation } from 'react-i18next';
import { useForm } from 'react-hook-form';
import PropTypes from 'prop-types';
import { colors, typography, spacing, layout, shadows, radii } from '../styles/theme';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Icon from '../components/common/Icon';

const ContactPageContainer = styled.div`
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

const ContentWrapper = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: ${spacing.xl};
  margin-top: ${spacing.xl};
`;

const FormSection = styled.div``;

const InfoSection = styled.div``;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: ${spacing.md};
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
`;

const Label = styled.label`
  font-family: ${typography.fonts.body};
  font-size: ${typography.fontSizes.small};
  font-weight: ${typography.fontWeights.bold};
  color: ${colors.deepNavy};
  margin-bottom: ${spacing.xxs};
`;

const Input = styled.input`
  font-family: ${typography.fonts.body};
  font-size: ${typography.fontSizes.body};
  padding: ${spacing.sm};
  border: 1px solid ${colors.gray400};
  border-radius: ${radii.sm};
  background-color: ${colors.cleanWhite};
  transition: border-color 0.3s ease;

  &:focus {
    outline: none;
    border-color: ${colors.primaryBlue};
    box-shadow: 0 0 0 2px rgba(42, 98, 143, 0.2);
  }
`;

const Select = styled.select`
  font-family: ${typography.fonts.body};
  font-size: ${typography.fontSizes.body};
  padding: ${spacing.sm};
  border: 1px solid ${colors.gray400};
  border-radius: ${radii.sm};
  background-color: ${colors.cleanWhite};
  transition: border-color 0.3s ease;

  &:focus {
    outline: none;
    border-color: ${colors.primaryBlue};
    box-shadow: 0 0 0 2px rgba(42, 98, 143, 0.2);
  }
`;

const TextArea = styled.textarea`
  font-family: ${typography.fonts.body};
  font-size: ${typography.fontSizes.body};
  padding: ${spacing.sm};
  border: 1px solid ${colors.gray400};
  border-radius: ${radii.sm};
  background-color: ${colors.cleanWhite};
  min-height: 120px;
  resize: vertical;
  transition: border-color 0.3s ease;

  &:focus {
    outline: none;
    border-color: ${colors.primaryBlue};
    box-shadow: 0 0 0 2px rgba(42, 98, 143, 0.2);
  }
`;

const ContactInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${spacing.md};
`;

const InfoItem = styled.div`
  display: flex;
  align-items: flex-start;
  gap: ${spacing.sm};
`;

const InfoText = styled.div`
  font-family: ${typography.fonts.body};
  font-size: ${typography.fontSizes.body};
  color: ${colors.deepNavy};
`;

const InfoTitle = styled.h3`
  font-family: ${typography.fonts.heading};
  font-size: ${typography.fontSizes.h3};
  font-weight: ${typography.fontWeights.bold};
  color: ${colors.deepNavy};
  margin-bottom: ${spacing.sm};
`;

const ErrorMessage = styled.span`
  font-family: ${typography.fonts.body};
  font-size: ${typography.fontSizes.small};
  color: #e53e3e;
  margin-top: ${spacing.xxs};
`;

const Contact = () => {
  const { t } = useTranslation();
  const { register, handleSubmit, formState: { errors }, reset } = useForm();

  const onSubmit = (data) => {
    console.log('Form submitted:', data);
    // In a real application, you would send this data to your backend
    alert(t('contact.form.submit') + ' ' + t('contact.form.submit'));
    reset();
  };

  // Get medical interests from translation file
  const medicalInterests = t('contact.form.interests', { returnObjects: true });

  return (
    <ContactPageContainer>
      <Container>
        <PageHeader>
          <Title>{t('contact.title')}</Title>
          <Subtitle>{t('contact.subtitle')}</Subtitle>
        </PageHeader>

        <ContentWrapper>
          <FormSection>
            <Card padding="lg">
              <Form onSubmit={handleSubmit(onSubmit)}>
                <FormGroup>
                  <Label htmlFor="name">{t('contact.form.name')}</Label>
                  <Input
                    id="name"
                    type="text"
                    {...register('name', { required: t('contact.form.name') + ' is required' })}
                  />
                  {errors.name && <ErrorMessage>{errors.name.message}</ErrorMessage>}
                </FormGroup>

                <FormGroup>
                  <Label htmlFor="email">{t('contact.form.email')}</Label>
                  <Input
                    id="email"
                    type="email"
                    {...register('email', { 
                      required: t('contact.form.email') + ' is required',
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: 'Invalid email address'
                      }
                    })}
                  />
                  {errors.email && <ErrorMessage>{errors.email.message}</ErrorMessage>}
                </FormGroup>

                <FormGroup>
                  <Label htmlFor="phone">{t('contact.form.phone')}</Label>
                  <Input
                    id="phone"
                    type="tel"
                    {...register('phone')}
                  />
                </FormGroup>

                <FormGroup>
                  <Label htmlFor="country">{t('contact.form.country')}</Label>
                  <Input
                    id="country"
                    type="text"
                    {...register('country')}
                  />
                </FormGroup>

                <FormGroup>
                  <Label htmlFor="interest">{t('contact.form.interest')}</Label>
                  <Select
                    id="interest"
                    {...register('interest')}
                  >
                    <option value="">{t('contact.form.interest')}</option>
                    {Array.isArray(medicalInterests) && medicalInterests.map((interest, index) => (
                      <option key={index} value={interest}>{interest}</option>
                    ))}
                  </Select>
                </FormGroup>

                <FormGroup>
                  <Label htmlFor="message">{t('contact.form.message')}</Label>
                  <TextArea
                    id="message"
                    {...register('message', { required: t('contact.form.message') + ' is required' })}
                  />
                  {errors.message && <ErrorMessage>{errors.message.message}</ErrorMessage>}
                </FormGroup>

                <Button type="submit" size="lg" variant="primary">
                  {t('contact.form.submit')}
                </Button>
              </Form>
            </Card>
          </FormSection>

          <InfoSection>
            <Card padding="lg">
              <InfoTitle>{t('contact.contactInfo.title')}</InfoTitle>
              <ContactInfo>
                <InfoItem>
                  <Icon name="MapPin" size={20} color={colors.primaryBlue} />
                  <InfoText>{t('contact.contactInfo.address')}</InfoText>
                </InfoItem>
                <InfoItem>
                  <Icon name="Phone" size={20} color={colors.primaryBlue} />
                  <InfoText>{t('contact.contactInfo.phone')}</InfoText>
                </InfoItem>
                <InfoItem>
                  <Icon name="Mail" size={20} color={colors.primaryBlue} />
                  <InfoText>{t('contact.contactInfo.email')}</InfoText>
                </InfoItem>
                <InfoItem>
                  <Icon name="Clock" size={20} color={colors.primaryBlue} />
                  <InfoText>{t('contact.contactInfo.hours')}</InfoText>
                </InfoItem>
              </ContactInfo>
            </Card>
          </InfoSection>
        </ContentWrapper>
      </Container>
    </ContactPageContainer>
  );
};

Contact.propTypes = {
  // No props needed for this component
};

export default Contact;