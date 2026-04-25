# WhatsApp Integration Setup

## Quick Setup

To activate WhatsApp integration on your landing page:

### 1. Add Your WhatsApp Number to Environment Variables

**In Vercel Dashboard:**
- Go to Settings → Environment Variables
- Add this variable:
  ```
  NEXT_PUBLIC_WHATSAPP_PHONE=447700900000
  ```
  Replace `447700900000` with your WhatsApp number:
  - Format: Country code + phone number (no + or spaces)
  - Example: +44 770 0900000 becomes `447700900000`
  - Example: +1 415 5550123 becomes `14155550123`

**Locally (.env.local):**
```
NEXT_PUBLIC_WHATSAPP_PHONE=447700900000
```

### 2. How It Works

The component automatically:
- Takes the phone number from the environment variable
- Encodes your prefilled message
- Creates a WhatsApp URL: `https://wa.me/[PHONE]?text=[MESSAGE]`
- Opens WhatsApp when clicked

### 3. Prefilled Messages

All WhatsApp buttons throughout the page use prefilled messages defined in `/lib/whatsapp-messages.ts`. The messages are organized by section:

**Hero:**
- Primary: "Hi, I came across your website. I would like to talk about what I'm going through."

**Pain Recognition:**
- "Hi, I came across your website. Some of what you share resonates deeply with me, and I'd like to talk."

**Story Section:**
- "Hi, your story resonates with me. I would like to talk about what I'm going through."

**Message Categories (6 options):**
- Relationship pain
- Emotional heaviness
- Work/integrity conflict
- Life confusion
- Repeated patterns
- Spiritual disconnection

**WhatsApp Block (Quick chips):**
- Relationship pain
- Emotionally stuck
- Life direction confusion
- Work/values conflict
- Simple "Hi, I would like to talk"

**Final CTA:**
- "Hi, I'm ready to talk about what I'm going through."

**Sticky Bar:**
- "Hi, I would like to talk about what I'm going through."

### 4. Customizing Messages

To change prefilled messages:
1. Open `/lib/whatsapp-messages.ts`
2. Edit the string values for any section
3. Save and test

Example:
```typescript
export const HERO_PRIMARY = 'Your custom message here';
```

### 5. Testing

**Desktop:** Click any WhatsApp button → Opens web.whatsapp.com with your message
**Mobile:** Click any WhatsApp button → Opens WhatsApp app with your message

Messages appear pre-filled in the chat input field.

### 6. Phone Number Formats

Valid formats (all equivalent):
- `447700900000` ✓
- `+447700900000` ✓
- `+44 770 0900000` ✓
- The component cleans any format automatically

### 7. Message Length

WhatsApp allows messages up to 4,096 characters. All current messages are well under this limit.

### 8. Analytics Tip

WhatsApp conversations don't have built-in click tracking. Consider:
- Adding UTM parameters to your domain
- Using a tracking link shortener
- Checking WhatsApp Business API analytics if applicable

### 9. Support Note

Users can edit the message before sending, so even if the prefilled text doesn't feel perfect, they have full control over what they send.

---

**Need to change messages?** Edit `/lib/whatsapp-messages.ts`
**Need to change phone number?** Update `NEXT_PUBLIC_WHATSAPP_PHONE` in Environment Variables
