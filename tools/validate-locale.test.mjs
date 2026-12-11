import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validateTranslation } from './validate-locale.mjs';

test('accepts localized strings, nested objects and arrays', () => {
  const source = { a: 'Hello {{name}}', b: ['<b>Hi</b>'] };
  const target = { a: 'سلام {{name}}', b: ['<b>سلام</b>'] };
  const result = validateTranslation(source, target);
  assert.equal(result.ok, true);
  assert.equal(result.translated, 2);
});

test('rejects missing and renamed interpolations', () => {
  assert.equal(validateTranslation({ a: '{{name}}' }, { a: '{{other}}' }).ok, false);
  assert.equal(validateTranslation({ a: '{{x}} {{x}}' }, { a: '{{x}}' }).ok, false);
});

test('rejects changed HTML tag order', () => {
  assert.equal(validateTranslation({ a: '<b>Hi</b>' }, { a: '</b>سلام<b>' }).ok, false);
});

test('distinguishes arrays from objects', () => {
  assert.equal(validateTranslation({ a: ['Hi'] }, { a: { 0: 'سلام' } }).ok, false);
});

test('allows missing keys only in partial mode', () => {
  const source = { a: 'Hi', b: 'Bye' };
  const target = { a: 'سلام' };
  assert.equal(validateTranslation(source, target, { allowPartial: true }).ok, true);
  assert.equal(validateTranslation(source, target).ok, false);
});

test('rejects empty translations and unexpected keys in partial mode', () => {
  assert.equal(validateTranslation({ a: 'Hi' }, { a: '', b: 'extra' }, { allowPartial: true }).ok, false);
});

test('rejects truncated arrays even in partial mode', () => {
  assert.equal(validateTranslation({ a: ['Hi', 'Bye'] }, { a: ['سلام'] }, { allowPartial: true }).ok, false);
});

test('rejects changed non-string values', () => {
  assert.equal(validateTranslation({ a: 5 }, { a: 6 }).ok, false);
});
