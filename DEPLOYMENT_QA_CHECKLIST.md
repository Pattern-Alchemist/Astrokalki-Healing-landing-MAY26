# Deployment QA Checklist

Your WhatsApp-first landing page is ready to launch. Run through this checklist once on **desktop** and once on **Android mobile** before deploying.

## Environment Variable Check
- ✓ NEXT_PUBLIC_WHATSAPP_PHONE is set to: **+91 8920862931**
- All WhatsApp links will use this number automatically

## CTA Button Mapping

### Hero Section
- **Button text:** "Start With One Message"
- **Message sent:** "Hi, I came across your website and would like to talk."
- **Purpose:** General inquiry, low-friction entry

### Pain Recognition Section
- **Button text:** "Begin the conversation"
- **Message sent:** "Hi, I feel emotionally stuck and would like guidance."
- **Purpose:** Emotional heaviness-focused entry

### What You Can Message Me About - Category Cards
1. **Relationship pain card**
   - Message: "Hi, I need guidance regarding a relationship issue."
   
2. **Emotional heaviness card**
   - Message: "Hi, I feel emotionally stuck and would like guidance."
   
3. **Work and integrity card**
   - Message: "Hi, I am going through work-related stress and integrity conflict."
   
4. **Life confusion card**
   - Message: "Hi, I feel lost in life and would like clarity."
   
5. **Repeated patterns card**
   - Message: "Hi, I want to talk about patterns I keep repeating."
   
6. **Spiritual disconnection card**
   - Message: "Hi, I feel spiritually disconnected and would like guidance."

### WhatsApp Conversion Hub
- **Main CTA button:** "Chat on WhatsApp"
- **Message sent:** "Hi"
- **Purpose:** Ultra-low-friction primary action

**Quick-select chips (4 options):**
1. Relationship pain: "Hi, I need guidance regarding a relationship issue."
2. Emotional heaviness: "Hi, I feel emotionally stuck and would like guidance."
3. Life confusion: "Hi, I feel lost in life and would like clarity."
4. Work/values: "Hi, I am going through work-related stress and integrity conflict."

### Final CTA Section
- **Button text:** "Talk Privately on WhatsApp"
- **Message sent:** "Hi, I would like to begin with a private conversation."
- **Purpose:** Final emotional close with specific intent

### Story Section
- **Button text:** "Start talking"
- **Message sent:** "Hi, your story resonates with me. I would like to talk about what I'm going through."
- **Purpose:** Trust-building moment

## Desktop QA Checklist

### CTA Functionality
- [ ] Click hero "Start With One Message" → Opens WhatsApp with correct message
- [ ] Click pain section "Begin the conversation" → Opens WhatsApp with emotional heaviness message
- [ ] Click each of 6 category cards → Opens WhatsApp with specific intent message
- [ ] Click WhatsApp hub main button "Chat on WhatsApp" → Opens WhatsApp with "Hi"
- [ ] Click each of 4 quick-select chips → Opens WhatsApp with specific message
- [ ] Click final CTA "Talk Privately on WhatsApp" → Opens WhatsApp with private conversation intent
- [ ] Click story section CTA → Opens WhatsApp with story resonance message
- [ ] All messages appear in chat window correctly (no encoding errors, special characters intact)

### Visual/UX Checks
- [ ] Hero headline is bold and readable
- [ ] Trust microcopy below hero CTA is visible and clear
- [ ] Form has correct input types (name: text, phone: tel, message: textarea, method: select)
- [ ] Form privacy line is visible: "Your information stays private and will only be used to respond to your message."
- [ ] Disclaimer is visible at bottom and clearly states this is guidance, not therapy
- [ ] All sections have consistent premium styling
- [ ] No broken images or missing content
- [ ] FAQ accordion opens/closes smoothly

## Mobile (Android) QA Checklist

### Critical Mobile Checks
- [ ] Sticky WhatsApp CTA bar at bottom doesn't hide form inputs or other content
- [ ] Sticky bar button is at least 48px tall and thumb-friendly
- [ ] Hero headline is large and readable without zooming
- [ ] All buttons are easy to tap with one thumb (minimum 44px tall)
- [ ] Quick-select message chips wrap properly and don't break layout
- [ ] Category cards stack in single column on small screens
- [ ] Form doesn't require horizontal scrolling
- [ ] Text is not tiny; minimum 16px for body text

### Mobile CTA Tests
- [ ] Click hero CTA on mobile → Opens WhatsApp correctly
- [ ] Click pain section CTA on mobile → Opens WhatsApp correctly
- [ ] Click one category card on mobile → Opens WhatsApp correctly
- [ ] Click WhatsApp hub "Chat on WhatsApp" on mobile → Opens WhatsApp correctly
- [ ] Click one quick-select chip on mobile → Opens WhatsApp correctly
- [ ] Click final CTA on mobile → Opens WhatsApp correctly
- [ ] All messages appear correctly in WhatsApp on mobile

### Mobile Form Test
- [ ] Phone input field triggers numeric keypad on Android
- [ ] Form is readable and doesn't require zooming
- [ ] Privacy line is visible on mobile
- [ ] Form can be submitted without errors
- [ ] Success message displays correctly after submission

## Trust & Clarity Checks

### Messaging Clarity
- [ ] Each CTA message matches its section/context
- [ ] Messages are varied (not identical button text everywhere)
- [ ] Primary CTA is visually stronger than secondary CTAs
- [ ] WhatsApp is clearly the dominant action throughout

### Trust Signals Visible Above Fold
- [ ] Hero section includes: "Private conversation", "No judgment", "Personal response", "Safe first step"
- [ ] Trust strip is visible with 6 trust icons/copy
- [ ] Disclaimer mentions this is guidance, not therapy/medical/emergency

### Form Privacy
- [ ] Privacy line visible near form: "Your information stays private and will only be used to respond to your message."
- [ ] Form doesn't ask for unnecessary information
- [ ] Form has only 4 fields: name, phone, topic, contact method

## Performance Check

### Loading & Speed
- [ ] Page loads quickly on mobile data (test with Chrome DevTools throttling)
- [ ] No giant images slow down first load
- [ ] Fonts load properly without layout shift
- [ ] Animations are smooth, not janky

## Final Sign-Off

**Ready to deploy when:**
- ✓ All desktop CTA tests pass
- ✓ All mobile CTA tests pass  
- ✓ All mobile UI tests pass
- ✓ Form works end-to-end
- ✓ Trust signals are visible above fold
- ✓ Disclaimer is present and clear

**Then deploy to production.**

---

## Post-Launch Monitoring

After deployment:
1. Test the live URL on desktop and mobile one more time
2. Click a few CTAs to verify they reach WhatsApp
3. Submit the form once to verify it works
4. Monitor your WhatsApp inbox for incoming conversations
5. Test from an incognito window to ensure no caching issues

Your landing page is designed to convert through emotional resonance and low-friction WhatsApp entry points. Every major section reinforces the primary goal: begin a conversation on WhatsApp.
