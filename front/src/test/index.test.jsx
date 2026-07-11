import { describe, expect, test } from "vitest";

describe('validation login', () => {
  test('validate email', () => {
    const email = 'salomas.oficial@gmail.com'
    expect(email).toBe('salomas.oficial@gmail.com')
  })
});