// EmailJS Configuration
// Update these values once you complete the EmailJS setup

// Set to true when EmailJS is properly configured
window.emailjsConfigured = false;

// EmailJS Configuration (replace with your actual values)
window.emailjsPublicKey = "YOUR_PUBLIC_KEY"; // Your EmailJS public key
window.emailjsServiceId = "YOUR_SERVICE_ID"; // Your EmailJS service ID
window.emailjsTemplateId = "YOUR_TEMPLATE_ID"; // Your contact form template ID
window.emailjsAutoReplyTemplateId = "YOUR_AUTO_REPLY_TEMPLATE_ID"; // Your auto-reply template ID
window.emailjsNewsletterTemplateId = "YOUR_NEWSLETTER_TEMPLATE_ID"; // Your newsletter template ID

// Initialize EmailJS when configured
if (window.emailjsConfigured && typeof emailjs !== 'undefined') {
    emailjs.init(window.emailjsPublicKey);
    console.log('EmailJS initialized successfully');
} else {
    console.log('EmailJS not configured - using fallback mailto method');
}

// Instructions for setup:
console.log(`
📧 EMAIL SETUP INSTRUCTIONS:

1. Go to https://www.emailjs.com/ and create an account
2. Connect your Gmail account (oa416657@gmail.com)
3. Create email templates for:
   - Contact form submissions
   - Auto-replies to customers
   - Newsletter subscriptions
4. Get your Public Key, Service ID, and Template IDs
5. Update the values above in this file
6. Set window.emailjsConfigured = true
7. The system will automatically use EmailJS instead of mailto

Current status: ${window.emailjsConfigured ? '✅ EmailJS Configured' : '⚠️ Using Fallback (mailto)'}
`);
