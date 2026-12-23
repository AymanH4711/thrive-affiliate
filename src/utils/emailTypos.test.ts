import { describe, expect, it } from 'vitest';
import { suggestEmailCorrection } from './emailTypos';

describe('suggestEmailCorrection', () => {
  it('corrects a misspelled domain and keeps the name', () => {
    expect(suggestEmailCorrection('Jo.Smith+a@Gmal.com')).toBe('Jo.Smith+a@gmail.com');
  });

  it('leaves correct and unknown domains alone', () => {
    expect(suggestEmailCorrection('jo@gmail.com')).toBeNull();
    expect(suggestEmailCorrection('jo@example.org')).toBeNull();
    expect(suggestEmailCorrection('not-an-email')).toBeNull();
  });
});
