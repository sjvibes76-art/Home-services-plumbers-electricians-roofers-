export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

export function normalizeDigits(value: string): string {
  return value.replace(/\D/g, '');
}

export function formatUsPhone(value: string): string {
  const digits = normalizeDigits(value).slice(0, 10);
  if (digits.length <= 3) return digits;
  if (digits.length <= 6) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
  return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
}

export function isValidUsPhone(value: string): boolean {
  const digits = normalizeDigits(value);
  return digits.length === 10 || (digits.length === 11 && digits.startsWith('1'));
}

export function isValidEmail(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed);
}

export function isValidUsZip(value: string): boolean {
  return /^\d{5}(-\d{4})?$/.test(value.trim());
}

export function validateQuickLead(input: {
  name: string;
  phone: string;
  zip: string;
  service: string;
}): ValidationResult {
  const errors: Record<string, string> = {};
  if (input.name.trim().length < 2) {
    errors.name = 'Please enter your full name.';
  }
  if (!isValidUsPhone(input.phone)) {
    errors.phone = 'Enter a valid 10-digit US phone number.';
  }
  if (!isValidUsZip(input.zip)) {
    errors.zip = 'Enter a valid 5-digit ZIP code.';
  }
  if (!input.service.trim()) {
    errors.service = 'Please select a service.';
  }
  return { valid: Object.keys(errors).length === 0, errors };
}

export function validateDiscountEmail(email: string): { valid: boolean; error?: string } {
  if (!email.trim()) {
    return { valid: false, error: 'Please enter your email address to unlock your $50 voucher.' };
  }
  if (!isValidEmail(email)) {
    return { valid: false, error: 'Please enter a valid email address (e.g. name@example.com).' };
  }
  return { valid: true };
}

export function validateBookingContact(input: {
  name: string;
  phone: string;
  email: string;
  address: string;
  zip: string;
}): ValidationResult {
  const errors: Record<string, string> = {};
  if (input.name.trim().length < 2) errors.name = 'Full name is required.';
  if (!isValidUsPhone(input.phone)) errors.phone = 'Valid 10-digit US phone number required.';
  if (!isValidEmail(input.email)) errors.email = 'Valid email address required.';
  if (input.address.trim().length < 5) errors.address = 'Street address is required.';
  if (!isValidUsZip(input.zip)) errors.zip = '5-digit US ZIP code required.';
  return { valid: Object.keys(errors).length === 0, errors };
}
