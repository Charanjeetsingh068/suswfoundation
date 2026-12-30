import { describe, expect, it } from 'vitest';
import { messageFor, whatsappLink } from './whatsapp';

describe('whatsappLink', () => {
  it('opens the chat with the message ready', () => {
    expect(whatsappLink('919999999999', 'Hello & hi')).toBe('https://wa.me/919999999999?text=Hello%20%26%20hi');
  });
  it('strips spaces, plus and dashes from the number', () => {
    expect(whatsappLink('+91 99999-99999', 'Hi')).toContain('wa.me/919999999999?');
  });
  it('gives no link while the number is missing', () => {
    expect(whatsappLink('', 'Hi')).toBeNull();
  });
});

describe('messageFor', () => {
  it('fits the page the visitor is on', () => {
    expect(messageFor('/cricket')).toMatch(/cricket/i);
    expect(messageFor('/athletics')).toMatch(/athletics/i);
    expect(messageFor('/about')).toMatch(/^Hello, /);
  });
});
