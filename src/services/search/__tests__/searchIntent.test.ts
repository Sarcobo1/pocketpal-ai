import {shouldAttachWebSearch} from '../searchIntent';

describe('shouldAttachWebSearch', () => {
  it('returns false for greetings and casual chat', () => {
    expect(shouldAttachWebSearch("Hello, what's up?")).toBe(false);
    expect(shouldAttachWebSearch('Salom, qalaysan?')).toBe(false);
    expect(shouldAttachWebSearch('Hi there!')).toBe(false);
    expect(shouldAttachWebSearch('How are you doing today?')).toBe(true); // asks about today
    expect(shouldAttachWebSearch('Thanks for the help!')).toBe(false);
    expect(shouldAttachWebSearch('What do you know about cats?')).toBe(false);
  });

  it('returns false for coding, math, and general knowledge', () => {
    expect(shouldAttachWebSearch('Write a Python function to sort a list')).toBe(
      false,
    );
    expect(shouldAttachWebSearch('2 + 2 nechchi?')).toBe(false);
    expect(shouldAttachWebSearch('Build a landing page in HTML')).toBe(false);
  });

  it('returns true for explicit search requests in EN/UZ/RU', () => {
    expect(shouldAttachWebSearch('Search for React Native releases')).toBe(true);
    expect(shouldAttachWebSearch('Internetdan Python darslarini qidir')).toBe(
      true,
    );
    expect(shouldAttachWebSearch('Look up the docs on github.com')).toBe(true);
    expect(shouldAttachWebSearch('Check https://example.com/news')).toBe(true);
  });

  it('returns true for live/current data questions', () => {
    expect(shouldAttachWebSearch("What's the latest news?")).toBe(true);
    expect(shouldAttachWebSearch('Bugun Toshkentda ob-havo qanday?')).toBe(
      true,
    );
    expect(shouldAttachWebSearch('Dollar kursi hozir qancha?')).toBe(true);
    expect(shouldAttachWebSearch('Bitcoin price right now')).toBe(true);
  });
});
