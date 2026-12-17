import test from 'node:test';
import assert from 'node:assert/strict';
import {
  formatUsPhone,
  isValidEmail,
  isValidUsPhone,
  isValidUsZip,
  validateDiscountEmail,
  validateQuickLead,
} from './validation';
import { calculateRepairEstimate, formatUsd } from './estimator';

test('US phone formatting and validation', () => {
  assert.equal(formatUsPhone('5551234567'), '(555) 123-4567');
  assert.equal(isValidUsPhone('(555) 123-4567'), true);
  assert.equal(isValidUsPhone('555-123-456'), false);
});

test('US ZIP code and email validation', () => {
  assert.equal(isValidUsZip('78704'), true);
  assert.equal(isValidUsZip('78704-1234'), true);
  assert.equal(isValidUsZip('7870'), false);
  assert.equal(isValidEmail('homeowner@austin.com'), true);
  assert.equal(isValidEmail('bad-email'), false);
});

test('Quick lead validation rejects invalid inputs and accepts complete leads', () => {
  const invalid = validateQuickLead({ name: 'A', phone: '123', zip: '787', service: '' });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.phone);
  assert.ok(invalid.errors.zip);
  assert.ok(invalid.errors.service);

  const valid = validateQuickLead({
    name: 'Jordan Hayes',
    phone: '(512) 555-0199',
    zip: '78745',
    service: 'Plumbing',
  });
  assert.equal(valid.valid, true);
});

test('Discount email validation prevents empty or malformed emails', () => {
  assert.equal(validateDiscountEmail('').valid, false);
  assert.equal(validateDiscountEmail('abc@').valid, false);
  assert.equal(validateDiscountEmail('alex@example.com').valid, true);
});

test('Repair estimator scales with home size and applies 15% member savings', () => {
  const medium = calculateRepairEstimate({
    issueId: 'roof-replace',
    homeSize: '1500to2800',
    urgency: 'standard',
  });
  const large = calculateRepairEstimate({
    issueId: 'roof-replace',
    homeSize: 'over2800',
    urgency: 'emergency',
  });

  assert.ok(large.minUsd > medium.minUsd);
  assert.ok(medium.memberMinUsd < medium.minUsd);
  assert.equal(formatUsd(1850), '$1,850');
});
