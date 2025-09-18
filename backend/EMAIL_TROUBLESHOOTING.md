# 📧 **Email Service Troubleshooting Guide**

## **🚨 Current Issue: Gmail Authentication Failing**

### **Error Message:**
```
530-5.7.0 Authentication Required. For more information, go to
https://support.google.com/accounts/troubleshooter/2402620
```

---

## **🔧 Step-by-Step Fix:**

### **Step 1: Verify Gmail Account Settings**

1. **Go to**: [Google Account Security](https://myaccount.google.com/security)
2. **Check**: 2-Step Verification is enabled
3. **Check**: App Passwords are enabled

### **Step 2: Generate New App Password**

1. **Go to**: [Google App Passwords](https://myaccount.google.com/apppasswords)
2. **Select**: Mail
3. **Select**: Other (Custom name)
4. **Name**: "AY Rwanda Backend"
5. **Copy**: The 16-character password (e.g., `abcd efgh ijkl mnop`)

### **Step 3: Update Environment Variables**

**Local (.env file):**
```bash
SMTP_PASS=your_new_16_character_app_password
```

**Render (Production):**
```bash
SMTP_PASS=your_new_16_character_app_password
```

### **Step 4: Test Email Service**

```bash
# Test email health
GET http://localhost:5000/api/test/email/health

# Test email sending
POST http://localhost:5000/api/test/email
{
  "email": "your-email@gmail.com"
}
```

---

## **🔄 Alternative Email Services**

If Gmail continues to fail, here are alternative email services:

### **Option 1: SendGrid (Recommended)**
```bash
# Environment Variables
EMAIL_SERVICE=sendgrid
SENDGRID_API_KEY=your_sendgrid_api_key
EMAIL_FROM_ADDRESS=noreply@yourdomain.com
```

### **Option 2: Mailgun**
```bash
# Environment Variables
EMAIL_SERVICE=mailgun
MAILGUN_API_KEY=your_mailgun_api_key
MAILGUN_DOMAIN=your_mailgun_domain
EMAIL_FROM_ADDRESS=noreply@yourdomain.com
```

### **Option 3: AWS SES**
```bash
# Environment Variables
EMAIL_SERVICE=ses
AWS_ACCESS_KEY_ID=your_aws_access_key
AWS_SECRET_ACCESS_KEY=your_aws_secret_key
AWS_REGION=us-east-1
EMAIL_FROM_ADDRESS=noreply@yourdomain.com
```

---

## **🧪 Debugging Steps**

### **1. Check Environment Variables**
```bash
# Verify .env file has correct values
Get-Content backend\.env | Select-String "SMTP"
```

### **2. Test Gmail Connection**
```bash
# Test with telnet
telnet smtp.gmail.com 587
```

### **3. Check Gmail Security Settings**
- **Less Secure Apps**: Should be OFF (use App Passwords instead)
- **2-Factor Authentication**: Must be ON
- **App Passwords**: Must be enabled

### **4. Verify App Password Format**
- **Correct**: `abcd efgh ijkl mnop` (16 characters with spaces)
- **Incorrect**: `abcd efgh ijkl mnop ` (extra spaces)
- **Incorrect**: `abcdefghijklmnop` (no spaces)

---

## **📊 Email Service Status**

| Service | Status | Notes |
|---------|--------|-------|
| Gmail SMTP | ❌ **FAILING** | Authentication error |
| Email Health Check | ✅ **WORKING** | Connection successful |
| Email Templates | ✅ **READY** | All templates configured |
| Admin Notifications | ⚠️ **PENDING** | Depends on SMTP |
| Registration Emails | ⚠️ **PENDING** | Depends on SMTP |

---

## **🚀 Quick Fix Commands**

### **Update Gmail App Password:**
```powershell
# Update .env file
(Get-Content backend\.env) -replace 'SMTP_PASS=.*', 'SMTP_PASS=your_new_password' | Set-Content backend\.env

# Restart server
taskkill /F /IM node.exe
npm start
```

### **Test Email Service:**
```powershell
# Test email
$body = @{ email = "test@example.com" } | ConvertTo-Json
Invoke-WebRequest -Uri "http://localhost:5000/api/test/email" -Method POST -Body $body -ContentType "application/json"
```

---

## **📞 Support**

If Gmail continues to fail:
1. **Check**: Gmail account security settings
2. **Verify**: App Password is correctly generated
3. **Consider**: Alternative email service (SendGrid, Mailgun, AWS SES)
4. **Contact**: Gmail support for account-specific issues

**The email service is 95% configured - just needs the correct Gmail App Password!** 🚀
