export type ShippingField =
  | 'email'
  | 'firstName'
  | 'lastName'
  | 'address1'
  | 'city'
  | 'state'
  | 'zip';

export type ShippingErrors = Partial<Record<ShippingField, string>>;

export interface ShippingAddressInput {
  email: string;
  firstName: string;
  lastName: string;
  address1: string;
  city: string;
  state: string;
  zip: string;
  phone?: string;
}

export interface ShippingValidationResult {
  valid: boolean;
  errors: ShippingErrors;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const STATE_PATTERN = /^[A-Za-z]{2}$/;
const ZIP_PATTERN = /^\d{5}(?:-\d{4})?$/;

export function validateShippingAddress(
  address: ShippingAddressInput,
): ShippingValidationResult {
  const errors: ShippingErrors = {};

  if (!address.email.trim()) {
    errors.email = 'Email is required.';
  } else if (!EMAIL_PATTERN.test(address.email.trim())) {
    errors.email = 'Enter a valid email address.';
  }

  if (!address.firstName.trim()) errors.firstName = 'First name is required.';
  if (!address.lastName.trim()) errors.lastName = 'Last name is required.';
  if (!address.address1.trim()) errors.address1 = 'Address is required.';
  if (!address.city.trim()) errors.city = 'City is required.';

  if (!address.state.trim()) {
    errors.state = 'State is required.';
  } else if (!STATE_PATTERN.test(address.state.trim())) {
    errors.state = 'Use the 2-letter state code.';
  }

  if (!address.zip.trim()) {
    errors.zip = 'ZIP code is required.';
  } else if (!ZIP_PATTERN.test(address.zip.trim())) {
    errors.zip = 'Enter a valid ZIP code.';
  }

  return { valid: Object.keys(errors).length === 0, errors };
}

export function isHostedCheckoutConfigured(apiUrl?: string): boolean {
  if (!apiUrl) return false;

  try {
    const url = new URL(apiUrl);
    return url.protocol === 'https:' || url.protocol === 'http:';
  } catch {
    return false;
  }
}
