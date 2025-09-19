# MIRMIA Contact Form Email Setup Guide

## Overview
This guide will help you set up automated email functionality for your MIRMIA contact form. When users submit the contact form, you'll receive their message and they'll get an automatic reply.

## Your Email Configuration
- **Your Email**: oa416657@gmail.com
- **Service**: EmailJS (free tier available)

## Step 1: Create EmailJS Account

1. Go to [EmailJS.com](https://www.emailjs.com/)
2. Sign up for a free account
3. Verify your email address

## Step 2: Add Email Service

1. In EmailJS dashboard, go to **Email Services**
2. Click **Add New Service**
3. Choose your email provider:
   - **Gmail**: Select Gmail and connect your oa416657@gmail.com account
   - **Outlook**: Select Outlook if you prefer
   - **Custom SMTP**: For other providers

4. Follow the authentication steps
5. Note down your **Service ID** (you'll need this)

## Step 3: Create Email Templates

### Template 1: Contact Form to You
1. Go to **Email Templates**
2. Click **Create New Template**
3. Use this template ID: `contact_form_owner`
4. Template content:

```
Subject: New Contact Form Submission: {{subject}}

From: {{from_name}} ({{from_email}})
Phone: {{phone}}
Subject: {{subject}}
Newsletter Subscription: {{newsletter}}

Message:
{{message}}

---
Submitted on: {{timestamp}}
```

### Template 2: Auto-Reply to Customer
1. Create another template
2. Use this template ID: `auto_reply_customer`
3. Template content:

```
Subject: Thank you for contacting MIRMIA - We will be in touch soon!

Dear {{to_name}},

Thank you for contacting MIRMIA Natural Wellness & Beauty!

We have received your message regarding "{{subject}}" and will get back to you within 24 hours during business days.

Your message:
"{{message}}"

In the meantime, feel free to:
- Browse our natural wellness products at your-website/shop
- Follow us on Instagram @mirmia.mirmia for daily wellness tips
- Check out our FAQ section for quick answers

If you have any urgent inquiries, please call us at +1 (555) 123-4567 during business hours (Monday-Friday, 9AM-6PM PST).

Thank you for choosing MIRMIA for your natural wellness journey!

Warm regards,
The MIRMIA Team

---
This is an automated response. Please do not reply to this email.
```

### Template 3: Newsletter Subscription
1. Create third template
2. Use this template ID: `newsletter_subscription`
3. Template content:

```
Subject: New Newsletter Subscription

New newsletter subscription: {{subscriber_email}}

Timestamp: {{timestamp}}
```

## Step 4: Get Your Public Key

1. Go to **Account** → **General**
2. Copy your **Public Key**

## Step 5: Update the Configuration

Open `email-config.js` and replace these values with your actual EmailJS configuration:

```javascript
// Set to true when EmailJS is properly configured
window.emailjsConfigured = true; // Change from false to true

// Replace these with your actual values:
window.emailjsPublicKey = "user_abc123def456"; // Your EmailJS public key
window.emailjsServiceId = "service_xyz789"; // Your EmailJS service ID
window.emailjsTemplateId = "contact_form_owner"; // Your contact form template ID
window.emailjsAutoReplyTemplateId = "auto_reply_customer"; // Your auto-reply template ID
window.emailjsNewsletterTemplateId = "newsletter_subscription"; // Your newsletter template ID
```

**Example:**
```javascript
window.emailjsConfigured = true;
window.emailjsPublicKey = "user_abc123def456";
window.emailjsServiceId = "service_xyz789";
window.emailjsTemplateId = "contact_form_owner";
window.emailjsAutoReplyTemplateId = "auto_reply_customer";
window.emailjsNewsletterTemplateId = "newsletter_subscription";
```

## Step 6: Test the Setup

1. Go to your contact page
2. Fill out and submit the form
3. Check your email (oa416657@gmail.com) for the contact form message
4. Check the customer's email for the auto-reply

## Current Status: Fallback Solution Active

**Right now, your contact forms are working with a fallback solution:**

✅ **What happens when someone submits the contact form:**
1. Form data is collected
2. User's default email client opens (Gmail, Outlook, etc.)
3. A pre-filled email is created with all the contact details
4. User just needs to click "Send" to complete the process
5. You receive the message in your inbox

**This is a temporary solution while you set up EmailJS for full automation.**

## EmailJS Limits (Free Tier)

- **200 emails/month**
- **2 email services**
- **3 email templates**
- Perfect for small businesses!

## Troubleshooting

### Common Issues:

1. **"Service not found"**
   - Check your Service ID is correct
   - Make sure the service is active in EmailJS dashboard

2. **"Template not found"**
   - Verify template IDs match exactly
   - Check template is published (not draft)

3. **"Authentication failed"**
   - Re-authenticate your email service
   - Check if 2FA is enabled on your email account

4. **Emails not sending**
   - Check browser console for errors
   - Verify all placeholders are replaced
   - Test with EmailJS dashboard first

## Advanced Features (Optional)

### 1. Form Validation
The form already includes:
- Required field validation
- Email format validation
- Phone number validation

### 2. Spam Protection
Consider adding:
- reCAPTCHA
- Rate limiting
- Honeypot fields

### 3. Analytics Integration
Track form submissions:
- Google Analytics events
- Custom analytics
- Conversion tracking

## Support

If you need help:
1. Check EmailJS documentation
2. EmailJS support community
3. Contact your web developer

## Security Notes

- EmailJS handles authentication securely
- No server-side code needed
- Templates are stored securely
- Rate limiting prevents abuse

---

**Your contact form is now ready to automatically handle customer inquiries!**
