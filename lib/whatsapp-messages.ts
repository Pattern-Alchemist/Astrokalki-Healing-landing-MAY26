/**
 * WhatsApp prefilled message URLs
 * Ready to use with WhatsAppLink component
 * 
 * Format: https://wa.me/[PHONE_NUMBER]?text=[ENCODED_MESSAGE]
 * Replace [PHONE_NUMBER] with your WhatsApp number (country code + number, no + or spaces)
 * Example: 447700900000 for +44 770 0900000
 */

export const WHATSAPP_PHONE = process.env.NEXT_PUBLIC_WHATSAPP_PHONE || '918920862931';

// Hero section
export const HERO_PRIMARY = 'Hi, I came across your website. I would like to talk about what I\'m going through.';
export const HERO_SECONDARY = 'Learn more about how I help';

// Pain recognition
export const PAIN_RECOGNITION = 'Hi, I came across your website. Some of what you share resonates deeply with me, and I\'d like to talk.';

// Story section
export const STORY_CTA = 'Hi, your story resonates with me. I would like to talk about what I\'m going through.';

// Message me about - category messages
export const MESSAGE_CATEGORIES = {
  relationship: 'Hi, I\'d like guidance regarding: Relationship pain and heartbreak',
  emotional: 'Hi, I\'d like guidance regarding: Emotional heaviness and feeling overwhelmed',
  work: 'Hi, I\'d like guidance regarding: Work and integrity conflicts',
  confusion: 'Hi, I\'d like guidance regarding: Life confusion and lost direction',
  patterns: 'Hi, I\'d like guidance regarding: Repeated patterns I can\'t break',
  spiritual: 'Hi, I\'d like guidance regarding: Spiritual disconnection and feeling lost',
  unsure: 'Hi, I\'m not sure where to start, but I would like to talk.',
};

// WhatsApp block - quick message chips
export const WHATSAPP_BLOCK_MESSAGES = {
  relationship: 'Hi, I want to talk about relationship pain',
  emotional: 'Hi, I feel emotionally stuck or lost',
  confusion: 'Hi, I\'m confused about my life direction',
  work: 'Hi, I\'m struggling with work and values',
  simple: 'Hi, I would like to talk.',
};

// Final CTA
export const FINAL_CTA = 'Hi, I\'m ready to talk about what I\'m going through.';

// Sticky bar
export const STICKY_CTA = 'Hi, I would like to talk about what I\'m going through.';

// Backup inquiry form submission (after form fill)
export const FORM_SUBMIT = 'Hi, I just submitted an inquiry on your website. Looking forward to connecting.';

/**
 * Helper function to generate WhatsApp URL
 * Usage: getWhatsAppUrl(HERO_PRIMARY)
 */
export function getWhatsAppUrl(message: string): string {
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodedMessage}`;
}

/**
 * Helper function to generate WhatsApp link (opens in chat)
 * Usage: getWhatsAppLink(HERO_PRIMARY)
 */
export function getWhatsAppLink(message: string): string {
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodedMessage}`;
}
