# Email Verification Setup Guide

The application now includes email verification with a 6-digit code sent to users during registration.

## Current Mode: DEMO MODE

By default, the app runs in **demo mode** where:
- Verification codes are logged to the browser console instead of being emailed
- You can test the verification flow without setting up an email service
- Check the browser console (F12) to see the verification code

## How to Test (Demo Mode)

1. **Sign up** with any email address
2. After clicking "Create Account", you'll see the verification code screen
3. **Open browser console** (F12 or right-click > Inspect > Console)
4. Look for the verification code in the console output
5. Enter the 6-digit code in the verification screen
6. Your account will be created after successful verification

## Setting Up Real Email Sending (Optional)

To send actual emails, you'll need to configure **EmailJS** (free service):

### Step 1: Create EmailJS Account

1. Go to [https://www.emailjs.com/](https://www.emailjs.com/)
2. Sign up for a free account
3. Verify your email address

### Step 2: Configure EmailJS

1. **Create an Email Service**
   - Go to "Email Services" in the EmailJS dashboard
   - Add a new service (Gmail, Outlook, etc.)
   - Follow the prompts to connect your email

2. **Create an Email Template**
   - Go to "Email Templates"
   - Create a new template with these variables:
     - `{{to_email}}` - Recipient email
     - `{{to_name}}` - Recipient name
     - `{{verification_code}}` - The 6-digit code
     - `{{from_name}}` - Your app name

   Example template:
   ```
   Subject: Verify your Job Tracker account

   Hi {{to_name}},

   Welcome to Job Application Tracker!

   Your verification code is: {{verification_code}}

   This code will expire in 10 minutes.

   If you didn't create this account, please ignore this email.

   Best regards,
   {{from_name}}
   ```

3. **Get Your Credentials**
   - Service ID (from Email Services page)
   - Template ID (from Email Templates page)
   - Public Key (from Account > API Keys)

### Step 3: Update the Code

Edit `/src/utils/emailService.js`:

```javascript
const EMAILJS_SERVICE_ID = 'your_service_id_here'
const EMAILJS_TEMPLATE_ID = 'your_template_id_here'
const EMAILJS_PUBLIC_KEY = 'your_public_key_here'
```

Then uncomment the real email sending code (lines 25-45) and comment out the demo mode code (lines 47-60).

### Step 4: Test Real Emails

1. Clear localStorage: `localStorage.clear()`
2. Refresh the page
3. Sign up with your real email address
4. Check your inbox for the verification code
5. Enter the code to complete registration

## Security Notes

- Verification codes expire after 10 minutes
- Codes are stored in sessionStorage (cleared when tab closes)
- In production, you should implement server-side verification
- Never commit your EmailJS credentials to version control

## Troubleshooting

**Code not received in console?**
- Open browser DevTools (F12)
- Check the Console tab
- Look for the "VERIFICATION EMAIL (DEMO MODE)" message

**Code expired?**
- Click "Resend code" to get a new one
- Codes expire after 10 minutes

**EmailJS not working?**
- Verify your credentials are correct
- Check EmailJS dashboard for error logs
- Ensure your email template variables match exactly
- Check browser console for error messages

## Features

✅ 6-digit verification code generation  
✅ Auto-focus and auto-submit code input  
✅ Code expiration (10 minutes)  
✅ Resend code functionality  
✅ Demo mode for testing  
✅ Easy EmailJS integration  
✅ Modern, user-friendly UI  
