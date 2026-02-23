# EmailJS Setup Guide for Your Portfolio

Your portfolio is now configured to use **EmailJS** with your Gmail account! Follow these steps:

## 📋 **Step 1: Get Your Public Key (User ID)**

1. Go to [emailjs.com](https://emailjs.com)
2. Sign in to your dashboard
3. Go to **Settings** → **General**
4. Copy your **Public Key** (User ID)
5. Open `script.js` and replace:
   ```javascript
   emailjs.init('YOUR_PUBLIC_KEY'); // Line 108
   ```
   with your actual public key:
   ```javascript
   emailjs.init('abc123xyz456'); // Example
   ```

## 📧 **Step 2: Create an Email Template**

1. In EmailJS Dashboard, go to **Email Templates**
2. Click **Create New Template**
3. Set up template like this:

**Template Settings:**
- **Template Name**: `Contact Form`
- **Subject**: `New Portfolio Contact from {{from_name}}`

**Email Content (HTML):**
```html
<h2>New Message from {{from_name}}</h2>
<p><strong>From:</strong> {{from_email}}</p>
<p><strong>Subject:</strong> {{subject}}</p>
<p><strong>Message:</strong></p>
<p>{{message}}</p>
```

4. Copy your **Template ID** after saving
5. Go to `script.js` and update line 142:
   ```javascript
   'template_YOUR_TEMPLATE_ID', // Replace with your Template ID
   ```
   Example:
   ```javascript
   'template_abc123xyz', // Your actual template ID
   ```

## ✅ **Step 3: Verify Your Service ID**

Your Service ID is already configured: **`service_8gstv7f`**

This is connected to your Gmail (wakewakewokeup@gmail.com)

## 🧪 **Step 4: Test It**

1. Save your changes in `script.js`
2. Go to your portfolio at `http://127.0.0.1:5500/index.html`
3. Scroll to the **Contact** section
4. Fill out the form and click **Send Message**
5. Check your Gmail inbox for the test message

## 📝 **What Variables Are Sent**

Your contact form sends these variables to EmailJS:
- `from_name` - Visitor's name
- `from_email` - Visitor's email
- `subject` - Message subject
- `message` - Message content
- `to_email` - Your email (wakewakewokeup@gmail.com)

## 🔒 **Security Tips**

- Your Public Key is safe to share (it's public)
- Never share your Private Key or Account Password
- Keep your Service ID and Template ID in the code (they're not sensitive)

## ❓ **Troubleshooting**

**"emailjs is not defined"**
- Make sure the EmailJS script tag is in your HTML `<head>`
- Check the script tag on line 11 of `index.html`

**Email not sending**
- Verify your Service ID and Template ID are correct
- Check that Gmail is still connected (may need to reconnect)
- Check browser console for errors (F12 → Console)

**Email not arriving**
- Check spam/junk folder
- Verify the "to_email" in script.js is correct
- Test sending through EmailJS dashboard directly

## 🚀 **You're All Set!**

Your portfolio now has fully functional email integration! Visitors can send you messages directly from the Contact form.

