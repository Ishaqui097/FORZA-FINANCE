const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[+\d\s()-]{7,20}$/;

export function validateEnquiryForm(data) {
  const errors = {};

  if (!data.fullName || data.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }
  if (!data.businessEmail || !EMAIL_REGEX.test(data.businessEmail.trim())) {
    errors.businessEmail = 'Please enter a valid business email address.';
  }
  if (!data.phoneNumber || !PHONE_REGEX.test(data.phoneNumber.trim())) {
    errors.phoneNumber = 'Please enter a valid phone number.';
  }
  if (!data.companyName || data.companyName.trim().length < 2) {
    errors.companyName = 'Please enter your company or organisation name.';
  }
  if (!data.country || data.country.trim().length < 2) {
    errors.country = 'Please select or enter your country.';
  }
  if (!data.serviceRequired || data.serviceRequired.trim().length < 2) {
    errors.serviceRequired = 'Please select the service required.';
  }
  if (!data.businessType || data.businessType.trim().length < 2) {
    errors.businessType = 'Please select your business type.';
  }
  if (!data.message || data.message.trim().length < 15) {
    errors.message = 'Please provide a brief overview of your requirements (at least 15 characters).';
  }
  if (!data.consentGiven) {
    errors.consentGiven = 'Please confirm your consent to be contacted regarding this enquiry.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
