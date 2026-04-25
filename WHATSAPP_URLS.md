# WhatsApp URL Reference Card

**Replace `[PHONE]` with your phone number (country code + number, no + or spaces)**

Example phone: +44 770 0900000 → Use as: 447700900000

---

## Hero Section

**Primary CTA:**
```
https://wa.me/[PHONE]?text=Hi%2C%20I%20came%20across%20your%20website.%20I%20would%20like%20to%20talk%20about%20what%20I%27m%20going%20through.
```
Decoded: "Hi, I came across your website. I would like to talk about what I'm going through."

---

## Pain Recognition

```
https://wa.me/[PHONE]?text=Hi%2C%20I%20came%20across%20your%20website.%20Some%20of%20what%20you%20share%20resonates%20deeply%20with%20me%2C%20and%20I%27d%20like%20to%20talk.
```
Decoded: "Hi, I came across your website. Some of what you share resonates deeply with me, and I'd like to talk."

---

## Story Section

```
https://wa.me/[PHONE]?text=Hi%2C%20your%20story%20resonates%20with%20me.%20I%20would%20like%20to%20talk%20about%20what%20I%27m%20going%20through.
```
Decoded: "Hi, your story resonates with me. I would like to talk about what I'm going through."

---

## Message Categories

### Relationship Pain
```
https://wa.me/[PHONE]?text=Hi%2C%20I%27d%20like%20guidance%20regarding%3A%20Relationship%20pain%20and%20heartbreak
```
Decoded: "Hi, I'd like guidance regarding: Relationship pain and heartbreak"

### Emotional Heaviness
```
https://wa.me/[PHONE]?text=Hi%2C%20I%27d%20like%20guidance%20regarding%3A%20Emotional%20heaviness%20and%20feeling%20overwhelmed
```
Decoded: "Hi, I'd like guidance regarding: Emotional heaviness and feeling overwhelmed"

### Work & Integrity
```
https://wa.me/[PHONE]?text=Hi%2C%20I%27d%20like%20guidance%20regarding%3A%20Work%20and%20integrity%20conflicts
```
Decoded: "Hi, I'd like guidance regarding: Work and integrity conflicts"

### Life Confusion
```
https://wa.me/[PHONE]?text=Hi%2C%20I%27d%20like%20guidance%20regarding%3A%20Life%20confusion%20and%20lost%20direction
```
Decoded: "Hi, I'd like guidance regarding: Life confusion and lost direction"

### Repeated Patterns
```
https://wa.me/[PHONE]?text=Hi%2C%20I%27d%20like%20guidance%20regarding%3A%20Repeated%20patterns%20I%20can%27t%20break
```
Decoded: "Hi, I'd like guidance regarding: Repeated patterns I can't break"

### Spiritual Disconnection
```
https://wa.me/[PHONE]?text=Hi%2C%20I%27d%20like%20guidance%20regarding%3A%20Spiritual%20disconnection%20and%20feeling%20lost
```
Decoded: "Hi, I'd like guidance regarding: Spiritual disconnection and feeling lost"

### Not Sure / Just Say Hi
```
https://wa.me/[PHONE]?text=Hi%2C%20I%27m%20not%20sure%20where%20to%20start%2C%20but%20I%20would%20like%20to%20talk.
```
Decoded: "Hi, I'm not sure where to start, but I would like to talk."

---

## WhatsApp Block - Quick Chips

### Relationship Pain
```
https://wa.me/[PHONE]?text=Hi%2C%20I%20want%20to%20talk%20about%20relationship%20pain
```
Decoded: "Hi, I want to talk about relationship pain"

### Emotionally Stuck
```
https://wa.me/[PHONE]?text=Hi%2C%20I%20feel%20emotionally%20stuck%20or%20lost
```
Decoded: "Hi, I feel emotionally stuck or lost"

### Life Direction
```
https://wa.me/[PHONE]?text=Hi%2C%20I%27m%20confused%20about%20my%20life%20direction
```
Decoded: "Hi, I'm confused about my life direction"

### Work & Values
```
https://wa.me/[PHONE]?text=Hi%2C%20I%27m%20struggling%20with%20work%20and%20values
```
Decoded: "Hi, I'm struggling with work and values"

### Simple Hi
```
https://wa.me/[PHONE]?text=Hi%2C%20I%20would%20like%20to%20talk.
```
Decoded: "Hi, I would like to talk."

---

## Final CTA

```
https://wa.me/[PHONE]?text=Hi%2C%20I%27m%20ready%20to%20talk%20about%20what%20I%27m%20going%20through.
```
Decoded: "Hi, I'm ready to talk about what I'm going through."

---

## Sticky Bar

```
https://wa.me/[PHONE]?text=Hi%2C%20I%20would%20like%20to%20talk%20about%20what%20I%27m%20going%20through.
```
Decoded: "Hi, I would like to talk about what I'm going through."

---

## How to Use These

1. Replace `[PHONE]` with your actual phone number
2. Test the link on desktop (opens web.whatsapp.com) and mobile (opens WhatsApp app)
3. Verify the message appears correctly
4. Copy the full URL into your component's `href` or use with the `WhatsAppLink` component

## Component Usage

```jsx
import { WhatsAppLink } from '@/components/whatsapp-link'

<WhatsAppLink 
  message="Hi, I came across your website. I would like to talk about what I'm going through."
>
  Chat on WhatsApp
</WhatsAppLink>
```

The component automatically:
- Gets your phone number from `NEXT_PUBLIC_WHATSAPP_PHONE` env var
- Encodes the message
- Creates the proper WhatsApp URL

---

## Quick Copy-Paste (Replace [PHONE] first)

```
https://wa.me/[PHONE]?text=Hi%2C%20I%20came%20across%20your%20website.%20I%20would%20like%20to%20talk%20about%20what%20I%27m%20going%20through.
```

---

**All messages are set in code at:** `/lib/whatsapp-messages.ts`
