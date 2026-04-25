# WhatsApp URLs - Complete Reference

All URLs use your number: **+91 8920862931**

## Base URL Format
```
https://wa.me/918920862931?text=MESSAGE_HERE
```

## All Prefilled URLs (Ready to Use)

### Hero Section
**Button Label:** Start With One Message  
**URL:**
```
https://wa.me/918920862931?text=Hi%2C%20I%20came%20across%20your%20website%20and%20would%20like%20to%20talk.
```
**Raw Message:**
```
Hi, I came across your website and would like to talk.
```

---

### Pain Recognition Section
**Button Label:** Begin the conversation  
**URL:**
```
https://wa.me/918920862931?text=Hi%2C%20I%20feel%20emotionally%20stuck%20and%20would%20like%20guidance.
```
**Raw Message:**
```
Hi, I feel emotionally stuck and would like guidance.
```

---

### What You Can Message Me About - Category Cards

#### 1. Relationship Pain
**URL:**
```
https://wa.me/918920862931?text=Hi%2C%20I%20need%20guidance%20regarding%20a%20relationship%20issue.
```
**Raw Message:**
```
Hi, I need guidance regarding a relationship issue.
```

#### 2. Emotional Heaviness
**URL:**
```
https://wa.me/918920862931?text=Hi%2C%20I%20feel%20emotionally%20stuck%20and%20would%20like%20guidance.
```
**Raw Message:**
```
Hi, I feel emotionally stuck and would like guidance.
```

#### 3. Work and Integrity
**URL:**
```
https://wa.me/918920862931?text=Hi%2C%20I%20am%20going%20through%20work-related%20stress%20and%20integrity%20conflict.
```
**Raw Message:**
```
Hi, I am going through work-related stress and integrity conflict.
```

#### 4. Life Confusion
**URL:**
```
https://wa.me/918920862931?text=Hi%2C%20I%20feel%20lost%20in%20life%20and%20would%20like%20clarity.
```
**Raw Message:**
```
Hi, I feel lost in life and would like clarity.
```

#### 5. Repeated Patterns
**URL:**
```
https://wa.me/918920862931?text=Hi%2C%20I%20want%20to%20talk%20about%20patterns%20I%20keep%20repeating.
```
**Raw Message:**
```
Hi, I want to talk about patterns I keep repeating.
```

#### 6. Spiritual Disconnection
**URL:**
```
https://wa.me/918920862931?text=Hi%2C%20I%20feel%20spiritually%20disconnected%20and%20would%20like%20guidance.
```
**Raw Message:**
```
Hi, I feel spiritually disconnected and would like guidance.
```

---

### WhatsApp Conversion Hub - Main CTA
**Button Label:** Chat on WhatsApp  
**URL:**
```
https://wa.me/918920862931?text=Hi
```
**Raw Message:**
```
Hi
```

---

### WhatsApp Conversion Hub - Quick-Select Chips

#### Chip 1: Relationship Pain
**URL:**
```
https://wa.me/918920862931?text=Hi%2C%20I%20need%20guidance%20regarding%20a%20relationship%20issue.
```
**Raw Message:**
```
Hi, I need guidance regarding a relationship issue.
```

#### Chip 2: Emotional Heaviness
**URL:**
```
https://wa.me/918920862931?text=Hi%2C%20I%20feel%20emotionally%20stuck%20and%20would%20like%20guidance.
```
**Raw Message:**
```
Hi, I feel emotionally stuck and would like guidance.
```

#### Chip 3: Life Confusion
**URL:**
```
https://wa.me/918920862931?text=Hi%2C%20I%20feel%20lost%20in%20life%20and%20would%20like%20clarity.
```
**Raw Message:**
```
Hi, I feel lost in life and would like clarity.
```

#### Chip 4: Work & Values
**URL:**
```
https://wa.me/918920862931?text=Hi%2C%20I%20am%20going%20through%20work-related%20stress%20and%20integrity%20conflict.
```
**Raw Message:**
```
Hi, I am going through work-related stress and integrity conflict.
```

---

### Final CTA Section
**Button Label:** Talk Privately on WhatsApp  
**URL:**
```
https://wa.me/918920862931?text=Hi%2C%20I%20would%20like%20to%20begin%20with%20a%20private%20conversation.
```
**Raw Message:**
```
Hi, I would like to begin with a private conversation.
```

---

### Story Section CTA
**Button Label:** Start talking  
**URL:**
```
https://wa.me/918920862931?text=Hi%2C%20your%20story%20resonates%20with%20me.%20I%20would%20like%20to%20talk%20about%20what%20I%27m%20going%20through.
```
**Raw Message:**
```
Hi, your story resonates with me. I would like to talk about what I'm going through.
```

---

## How to Encode URLs

If you need to add new messages, use this encoding:
- Space = `%20`
- Comma = `,`
- Apostrophe = `%27`
- Period = `.`

Example:
```
Original: Hi, I would like to talk.
Encoded: Hi%2C%20I%20would%20like%20to%20talk.
```

## Component Implementation

In the `WhatsAppLink` component, messages are passed as:
```tsx
<WhatsAppLink message="Hi, I came across your website and would like to talk.">
  Start With One Message
</WhatsAppLink>
```

The component automatically:
1. Reads phone number from `NEXT_PUBLIC_WHATSAPP_PHONE` env var
2. URL-encodes the message
3. Generates the correct wa.me URL
4. Opens on click

## Testing

To test a URL:
1. Copy the full URL
2. Paste in browser address bar
3. Should open WhatsApp with message in text field
4. Verify message matches exactly

## Phone Number Format

Your phone number is stored as:
```
NEXT_PUBLIC_WHATSAPP_PHONE=+91 8920862931
```

The system strips formatting automatically, so you can update it with or without:
- Country code prefix (+91 or 91)
- Spaces or dashes
- Parentheses

All of these work:
- `+91 8920862931`
- `918920862931`
- `91-8920-862-931`
- `+91-8920-862-931`

---

## Summary

**Total WhatsApp entry points:** 15
- 1 hero
- 1 pain section
- 6 category cards
- 1 WhatsApp hub main
- 4 WhatsApp hub quick chips
- 1 final CTA
- 1 story section

**All messages are different** to provide specific context and reduce friction at each point of the customer journey.

**All use the same phone number** (+91 8920862931) so they all reach your WhatsApp inbox.
