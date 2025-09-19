// Contact Form JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Initialize EmailJS with your public key (will be set when you complete setup)
    // For now, we'll use a fallback approach
    console.log('Contact form JavaScript loaded');
    
    // Contact form handling
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        console.log('Contact form found, adding event listener');
        
        // Add multiple event listeners to catch the form submission
        contactForm.addEventListener('submit', handleContactFormSubmit, true); // Use capture phase
        contactForm.addEventListener('submit', handleContactFormSubmit, false); // Use bubble phase
        
        // Also add click listener to the submit button
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        if (submitBtn) {
            submitBtn.addEventListener('click', function(e) {
                console.log('Submit button clicked!');
                // Don't prevent default here, let the form submit naturally
            });
        }
    } else {
        console.log('Contact form not found!');
    }
    
    // Newsletter form handling
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', handleNewsletterSubmit);
    }
    
    // FAQ functionality
    initFAQ();
    
    // Test form structure
    testFormStructure();
});

// Test function to check form structure
function testFormStructure() {
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        console.log('=== FORM STRUCTURE TEST ===');
        console.log('Form ID:', contactForm.id);
        console.log('Form class:', contactForm.className);
        
        const inputs = contactForm.querySelectorAll('input, textarea, select');
        console.log('Found', inputs.length, 'form elements:');
        inputs.forEach((input, index) => {
            console.log(`${index}: ${input.tagName} name="${input.name}" id="${input.id}" type="${input.type}"`);
        });
        console.log('=== END FORM STRUCTURE TEST ===');
    }
}

// Handle contact form submission
async function handleContactFormSubmit(e) {
    console.log('Contact form submission handler called!');
    console.log('Event target:', e.target);
    console.log('Event target ID:', e.target.id);
    console.log('Event target class:', e.target.className);
    
            e.preventDefault();
    e.stopPropagation();
    e.stopImmediatePropagation();
    
    const form = e.target;
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalBtnText = submitBtn.textContent;
    
    // Debug: Check form elements directly
    console.log('Form element:', form);
    console.log('Form inputs:');
    const inputs = form.querySelectorAll('input, textarea, select');
    inputs.forEach((input, index) => {
        console.log(`Input ${index}:`, input.name, '=', input.value);
    });
    
    // Get form data
    const formData = new FormData(form);
    
    // Debug: Log form data
    console.log('Form data entries:');
    for (let [key, value] of formData.entries()) {
        console.log(`${key}: ${value}`);
    }
    
    // Try reading directly from form elements as backup
    const directData = {
        firstName: form.querySelector('input[name="firstName"]')?.value || '',
        lastName: form.querySelector('input[name="lastName"]')?.value || '',
        email: form.querySelector('input[name="email"]')?.value || '',
        phone: form.querySelector('input[name="phone"]')?.value || 'Not provided',
        subject: form.querySelector('select[name="subject"]')?.value || 'General Inquiry',
        message: form.querySelector('textarea[name="message"]')?.value || '',
        newsletter: form.querySelector('input[name="newsletter"]')?.checked ? 'Yes' : 'No'
    };
    
    console.log('Direct form data:', directData);
    
    const contactData = {
        firstName: formData.get('firstName') || directData.firstName,
        lastName: formData.get('lastName') || directData.lastName,
        email: formData.get('email') || directData.email,
        phone: formData.get('phone') || directData.phone,
        subject: formData.get('subject') || directData.subject,
        message: formData.get('message') || directData.message,
        newsletter: (formData.get('newsletter') === 'yes' || directData.newsletter === 'Yes') ? 'Yes' : 'No',
        timestamp: new Date().toLocaleString(),
        userAgent: navigator.userAgent,
        ip: await getClientIP() // We'll implement this
    };
    
    // Debug: Log contact data
    console.log('Contact data:', contactData);
    
    // Validate required fields
    if (!contactData.firstName || !contactData.lastName || !contactData.email || !contactData.message) {
        showNotification('Please fill in all required fields.', 'error');
        submitBtn.textContent = originalBtnText;
        submitBtn.disabled = false;
        return;
    }
    
    // Show loading state
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;
    
    try {
        // Check if EmailJS is properly configured
        if (typeof emailjs !== 'undefined' && window.emailjsConfigured) {
            // Send email to you (business owner)
            await sendEmailToOwner(contactData);
            
            // Send auto-reply to customer
            await sendAutoReply(contactData);
            
                // Show success message
            showNotification('Message sent successfully! We will contact you soon.', 'success');
                
                // Reset form
            form.reset();
            
            // Track the form submission (optional)
            trackContactSubmission(contactData);
        } else {
            // Fallback: Use mailto link
            await sendFallbackEmail(contactData);
        }
        
    } catch (error) {
        console.error('Error sending email:', error);
        // Fallback to mailto
        await sendFallbackEmail(contactData);
    } finally {
        // Reset button state
        submitBtn.textContent = originalBtnText;
        submitBtn.disabled = false;
    }
}

// Fallback email function using mailto
async function sendFallbackEmail(contactData) {
    const subject = encodeURIComponent(`Contact Form: ${contactData.subject}`);
    const body = encodeURIComponent(`
New contact form submission from MIRMIA website:

Name: ${contactData.firstName} ${contactData.lastName}
Email: ${contactData.email}
Phone: ${contactData.phone}
Subject: ${contactData.subject}
Newsletter Subscription: ${contactData.newsletter}

Message:
${contactData.message}

---
Submitted on: ${contactData.timestamp}
    `.trim());
    
    const mailtoLink = `mailto:oa416657@gmail.com?subject=${subject}&body=${body}`;
    
    // Open email client
    window.open(mailtoLink);
    
    // Show success message with instructions
    showNotification('Email client opened! Please send the email to complete your message.', 'success');
    
    // Reset form after a delay
    setTimeout(() => {
        const form = document.getElementById('contact-form');
        if (form) form.reset();
    }, 3000);
}

// Send email to business owner (you)
async function sendEmailToOwner(contactData) {
    const templateParams = {
        to_email: 'oa416657@gmail.com',
        from_name: `${contactData.firstName} ${contactData.lastName}`,
        from_email: contactData.email,
        subject: `New Contact Form Submission: ${contactData.subject}`,
        message: `
New contact form submission from MIRMIA website:

Name: ${contactData.firstName} ${contactData.lastName}
Email: ${contactData.email}
Phone: ${contactData.phone}
Subject: ${contactData.subject}
Newsletter Subscription: ${contactData.newsletter}

Message:
${contactData.message}

---
Submitted on: ${contactData.timestamp}
User Agent: ${contactData.userAgent}
IP Address: ${contactData.ip}
        `.trim(),
        reply_to: contactData.email
    };
    
    // Using EmailJS service
    return emailjs.send(window.emailjsServiceId, window.emailjsTemplateId, templateParams);
}

// Send auto-reply to customer
async function sendAutoReply(contactData) {
    const autoReplyMessage = `
Dear ${contactData.firstName},

Thank you for contacting MIRMIA Natural Wellness & Beauty!

We have received your message regarding "${contactData.subject}" and will get back to you within 24 hours during business days.

Your message:
"${contactData.message}"

In the meantime, feel free to:
- Browse our natural wellness products at [your-website]/shop
- Follow us on Instagram @mirmia.mirmia for daily wellness tips
- Check out our FAQ section for quick answers

If you have any urgent inquiries, please call us at +1 (555) 123-4567 during business hours (Monday-Friday, 9AM-6PM PST).

Thank you for choosing MIRMIA for your natural wellness journey!

Warm regards,
The MIRMIA Team

---
This is an automated response. Please do not reply to this email.
    `.trim();
    
    const templateParams = {
        to_email: contactData.email,
        to_name: `${contactData.firstName} ${contactData.lastName}`,
        subject: 'Thank you for contacting MIRMIA - We will be in touch soon!',
        message: autoReplyMessage,
        from_name: 'MIRMIA Team',
        from_email: 'oa416657@gmail.com'
    };
    
    // Using EmailJS service
    return emailjs.send(window.emailjsServiceId, window.emailjsAutoReplyTemplateId, templateParams);
}

// Handle newsletter subscription
async function handleNewsletterSubmit(e) {
    e.preventDefault();
    
    const form = e.target;
    const email = form.querySelector('input[type="email"]').value;
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalBtnText = submitBtn.textContent;
    
    // Show loading state
    submitBtn.textContent = 'Subscribing...';
    submitBtn.disabled = true;
    
    try {
        // Add to newsletter (you can integrate with your email marketing service)
        await addToNewsletter(email);
        
        showNotification('Successfully subscribed to our newsletter!', 'success');
        form.reset();
        
    } catch (error) {
        console.error('Error subscribing to newsletter:', error);
        showNotification('Sorry, there was an error subscribing. Please try again.', 'error');
    } finally {
        submitBtn.textContent = originalBtnText;
        submitBtn.disabled = false;
    }
}

// Add email to newsletter (integrate with your email marketing service)
async function addToNewsletter(email) {
    // You can integrate with services like:
    // - Mailchimp
    // - ConvertKit
    // - AWeber
    // - Or simply store in your database
    
    // For now, we'll send a notification to you
    const templateParams = {
        to_email: 'oa416657@gmail.com',
        subject: 'New Newsletter Subscription',
        message: `New newsletter subscription: ${email}`,
        subscriber_email: email,
        timestamp: new Date().toLocaleString()
    };
    
    return emailjs.send(window.emailjsServiceId, window.emailjsNewsletterTemplateId, templateParams);
}

// Get client IP address (optional)
async function getClientIP() {
    try {
        const response = await fetch('https://api.ipify.org?format=json');
        const data = await response.json();
        return data.ip;
    } catch (error) {
        return 'Unable to determine';
    }
}

// Track contact form submissions (optional analytics)
function trackContactSubmission(contactData) {
    // You can integrate with Google Analytics, Mixpanel, etc.
    if (typeof gtag !== 'undefined') {
        gtag('event', 'contact_form_submit', {
            event_category: 'engagement',
            event_label: contactData.subject,
            value: 1
        });
    }
    
    console.log('Contact form submission tracked:', contactData.subject);
}

// Initialize FAQ functionality
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        const icon = item.querySelector('.faq-question i');
        
        question.addEventListener('click', () => {
            const isOpen = answer.style.display === 'block';
            
            // Close all other FAQ items
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.querySelector('.faq-answer').style.display = 'none';
                    otherItem.querySelector('.faq-question i').style.transform = 'rotate(0deg)';
                    otherItem.classList.remove('active');
                }
            });
            
            // Toggle current item
            if (isOpen) {
                answer.style.display = 'none';
                icon.style.transform = 'rotate(0deg)';
                item.classList.remove('active');
            } else {
                answer.style.display = 'block';
                icon.style.transform = 'rotate(180deg)';
                item.classList.add('active');
            }
        });
    });
}

// Show notification (reuse from main.js if available)
    function showNotification(message, type = 'info') {
        // Remove existing notifications
        const existingNotifications = document.querySelectorAll('.notification');
        existingNotifications.forEach(notification => notification.remove());
        
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <span class="notification-message">${message}</span>
                <button class="notification-close">&times;</button>
            </div>
        `;
        
        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#f44336' : '#2196F3'};
            color: white;
            padding: 15px 20px;
            border-radius: 10px;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
            z-index: 10000;
            transform: translateX(400px);
            transition: transform 0.3s ease;
            max-width: 300px;
        `;
        
        // Add to page
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        // Close button functionality
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.addEventListener('click', () => {
            notification.style.transform = 'translateX(400px)';
            setTimeout(() => notification.remove(), 300);
        });
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.style.transform = 'translateX(400px)';
                setTimeout(() => notification.remove(), 300);
            }
        }, 5000);
    }

console.log('Contact page JavaScript loaded successfully!'); 