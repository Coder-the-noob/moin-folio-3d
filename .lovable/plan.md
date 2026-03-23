

## Plan: Update Social Links, Remove WhatsApp, Integrate EmailJS

### What changes

1. **Update real social links** in HeroSection and ContactSection
   - GitHub: `https://github.com/Coder-the-noob`
   - LinkedIn: `https://linkedin.com/in/moin-matubbar`
   - Email: `moinmaubbar6@gmail.com`

2. **Remove WhatsApp** from everywhere
   - HeroSection: Remove the WhatsApp/MessageCircle entry from social icons array, remove `MessageCircle` import
   - ContactSection: Remove WhatsApp from the `socials` array, remove `MessageCircle` import

3. **Integrate EmailJS** for contact form submissions
   - Install `@emailjs/browser` package
   - Update ContactSection to use EmailJS `send()` on form submit
   - Add toast notifications for success/error feedback
   - EmailJS public key, service ID, and template ID are needed (these are publishable/public keys, safe to store in code)

### Files to modify

| File | Changes |
|------|---------|
| `src/components/HeroSection.tsx` | Update GitHub/LinkedIn/Email hrefs, remove WhatsApp entry and `MessageCircle` import |
| `src/components/ContactSection.tsx` | Update social links, remove WhatsApp, integrate EmailJS `send()`, add validation and toast feedback |
| `package.json` | Add `@emailjs/browser` dependency |

### EmailJS setup (user action required)

Before the form works, you will need to:
1. Go to [emailjs.com](https://www.emailjs.com) and sign up (free tier: 200 emails/month)
2. Add your Gmail as an email service (connect Gmail)
3. Create an email template with variables: `{{from_name}}`, `{{from_email}}`, `{{message}}`
4. Copy your **Service ID**, **Template ID**, and **Public Key**
5. Share them with me so I can add them to the code

