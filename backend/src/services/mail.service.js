import axios from "axios";
import { config } from "../configs/env.js";

const brevoClient = axios.create({
  baseURL: "https://api.brevo.com/v3",
  headers: {
    "api-key": config.BREVO_API_KEY,
    "Content-Type": "application/json",
  },
});

// Helper function to get logo URL from Cloudinary
const getLogoUrl = () => {
  // Your Cloudinary logo URL
  return "https://res.cloudinary.com/dehmhdpqn/image/upload/v1772201253/logooo_v1wlze.png";
};

// Define sendEmail function
const sendEmail = async ({ to, subject, html }) => {
  try {
    await brevoClient.post("/smtp/email", {
      sender: {
        name: config.BREVO_SENDER_NAME,
        email: config.BREVO_SENDER_EMAIL,
      },
      to: [{ email: to }],
      subject,
      htmlContent: html,
    });
    console.log(`Email sent successfully to ${to}`);
  } catch (err) {
    console.error("Brevo email error:", err.response?.data || err.message);
    throw err;
  }
};

/**
 * Send OTP verification email
 */
export const sendOtpVerificationMail = async ({
  email,
  firstName,
  otp
}) => {
  const LOGO_URL = getLogoUrl();

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Verify Your Email - VAIDEHI Sanskrit Academy</title>
      <style>
        @media only screen and (max-width: 600px) {
          .container { width: 100% !important; }
          .content { padding: 20px !important; }
          .otp-code { font-size: 32px !important; letter-spacing: 4px !important; }
        }
      </style>
    </head>
    <body style="margin:0; padding:0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f5f5f5;">
      <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #f5f5f5; padding: 30px 20px;">
        <tr>
          <td align="center">
            <table class="container" width="600" cellpadding="0" cellspacing="0" border="0" style="max-width:600px; width:100%; background-color: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.1);">
              
              <!-- Header with Logo -->
              <tr>
                <td style="background: linear-gradient(135deg, #3b120e 0%, #5a1e17 50%, #2a0b08 100%); padding: 30px; text-align: center; border-bottom: 2px solid #d6b15c;">
                  <table cellpadding="0" cellspacing="0" border="0" style="margin: 0 auto;">
                    <tr>
                      <td style="background: #74271E; width: 70px; height: 70px; border-radius: 16px; text-align: center; vertical-align: middle; box-shadow: 0 0 25px rgba(214,177,92,0.55);">
                        <img src="${LOGO_URL}" alt="Vaidehi Sanskrit Academy" style="width: 60px; height: 60px; object-fit: contain; display: block; margin: 0 auto; border-radius: 12px;">
                      </td>
                    </tr>
                  </table>
                  <h1 style="color: #ffffff; margin: 15px 0 5px; font-size: 28px; font-weight: 900; letter-spacing: 2px;">Vaidehi</h1>
                  <p style="color: #d6b15c; margin: 0; font-size: 16px; letter-spacing: 0.18em;">SANSKRIT ACADEMY</p>
                </td>
              </tr>
              
              <!-- Content -->
              <tr>
                <td class="content" style="padding: 40px 30px;">
                  <h2 style="color: #74271E; margin: 0 0 20px; font-size: 24px; font-weight: 700; border-left: 4px solid #d6b15c; padding-left: 15px;">Verify Your Email Address</h2>
                  
                  <p style="color: #2a0b08; line-height: 1.8; font-size: 16px; margin-bottom: 25px;">
                    Hello <strong style="color: #74271E;">${firstName}</strong>,
                  </p>
                  
                  <p style="color: #2a0b08; line-height: 1.8; font-size: 16px; margin-bottom: 25px;">
                    Thank you for registering with Vaidehi Sanskrit Academy. Please use the following OTP to verify your email address and complete your registration.
                  </p>
                  
                  <!-- OTP Box -->
                  <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background: linear-gradient(135deg, #fdf8f0 0%, #f9f0e3 100%); border-radius: 12px; padding: 30px; margin: 30px 0; text-align: center; border: 2px solid #dccbb4;">
                    <tr>
                      <td align="center">
                        <p style="color: #74271E; margin: 0 0 15px; font-size: 16px; font-weight: 600;">Your Verification OTP</p>
                        <div class="otp-code" style="font-size: 48px; font-weight: 900; color: #74271E; letter-spacing: 8px; font-family: monospace;">${otp}</div>
                        <p style="color: #5a1e17; margin: 15px 0 0; font-size: 14px;">⏱️ This OTP will expire in 10 minutes</p>
                      </td>
                    </tr>
                  </table>
                  
                  <p style="color: #5a1e17; line-height: 1.6; font-size: 14px; margin-top: 25px; text-align: center;">
                    If you didn't request this verification, please ignore this email.
                  </p>
                </td>
              </tr>
              
              <!-- Footer -->
              <tr>
                <td style="background: linear-gradient(135deg, #2a0b08 0%, #3b120e 100%); padding: 25px; text-align: center; border-top: 2px solid #d6b15c;">
                  <p style="color: #e6d0bd; margin: 0; font-size: 13px;">This is an automated message from Vaidehi Sanskrit Academy</p>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
    </body>
    </html>
  `;

  await sendEmail({
    to: email,
    subject: "Verify Your Email - Vaidehi Sanskrit Academy",
    html,
  });
};

/**
 * Send course enrollment success email
 */
/**
 * Send course enrollment success email
 */
export const sendCourseEnrollmentSuccessMail = async ({
  studentEmail,
  studentName,
  courseTitle,
  amountPaid,
  paymentMode,
}) => {
  const LOGO_URL = getLogoUrl();

  // Ensure all values have defaults to prevent undefined
  const safeStudentName = studentName || 'Student';
  const safeCourseTitle = courseTitle || 'Course';
  const safeAmountPaid = amountPaid || '0';
  const safePaymentMode = paymentMode || 'Online';

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Enrollment Confirmed - Vaidehi Sanskrit Academy</title>
      <style>
        @media only screen and (max-width: 600px) {
          .container { width: 100% !important; }
          .content { padding: 20px !important; }
        }
      </style>
    </head>
    <body style="margin:0; padding:0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f5f5f5;">
      <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #f5f5f5; padding: 30px 20px;">
        <tr>
          <td align="center">
            <table class="container" width="600" cellpadding="0" cellspacing="0" border="0" style="max-width:600px; width:100%; background-color: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.1);">
              
              <!-- Header with Logo -->
              <tr>
                <td style="background: linear-gradient(135deg, #3b120e 0%, #5a1e17 50%, #2a0b08 100%); padding: 30px; text-align: center; border-bottom: 2px solid #d6b15c;">
                  <table cellpadding="0" cellspacing="0" border="0" style="margin: 0 auto;">
                    <tr>
                      <td style="background: #74271E; width: 70px; height: 70px; border-radius: 16px; text-align: center; vertical-align: middle; box-shadow: 0 0 25px rgba(214,177,92,0.55);">
                        <img src="${LOGO_URL}" alt="Vaidehi Sanskrit Academy" style="width: 60px; height: 60px; object-fit: contain; display: block; margin: 0 auto; border-radius: 12px;">
                      </td>
                    </tr>
                  </table>
                  <h1 style="color: #ffffff; margin: 15px 0 5px; font-size: 28px; font-weight: 900; letter-spacing: 2px;">Vaidehi</h1>
                  <p style="color: #d6b15c; margin: 0; font-size: 16px; letter-spacing: 0.18em;">SANSKRIT ACADEMY</p>
                </td>
              </tr>
              
              <!-- Content -->
              <tr>
                <td class="content" style="padding: 40px 30px;">
                  <h2 style="color: #74271E; margin: 0 0 20px; font-size: 24px; font-weight: 700; border-left: 4px solid #d6b15c; padding-left: 15px;">✅ Enrollment Confirmed</h2>
                  
                  <p style="color: #2a0b08; line-height: 1.8; font-size: 16px; margin-bottom: 25px;">
                    Namaste <strong style="color: #74271E;">${safeStudentName}</strong>,
                  </p>
                  
                  <p style="color: #2a0b08; line-height: 1.8; font-size: 16px; margin-bottom: 25px;">
                    Your payment was successful and you are now enrolled in:
                  </p>
                  
                  <!-- Course Details Box -->
                  <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background: linear-gradient(135deg, #fdf8f0 0%, #f9f0e3 100%); border-radius: 12px; padding: 25px; margin: 30px 0; border: 2px solid #dccbb4;">
                    <tr>
                      <td>
                        <table width="100%">
                          <tr>
                            <td style="padding: 8px 0;">
                              <span style="color: #74271E; font-weight: 600;">📚 Course:</span>
                              <span style="color: #2a0b08; margin-left: 10px;">${safeCourseTitle}</span>
                            </td>
                          </tr>
                          <tr>
                            <td style="padding: 8px 0;">
                              <span style="color: #74271E; font-weight: 600;">💰 Amount Paid:</span>
                              <span style="color: #2a0b08; margin-left: 10px;">₹${safeAmountPaid}</span>
                            </td>
                          </tr>
                          <tr>
                            <td style="padding: 8px 0;">
                              <span style="color: #74271E; font-weight: 600;">💳 Payment Mode:</span>
                              <span style="color: #2a0b08; margin-left: 10px;">${safePaymentMode}</span>
                            </td>
                          </tr>
                        </table>
                      </td>
                    </tr>
                  </table>
                  
                  <p style="color: #2a0b08; line-height: 1.8; font-size: 16px; margin-bottom: 25px;">
                    You can now access your course from your dashboard.
                  </p>
                  
                  <!-- CTA Button -->
                  <table width="100%" cellpadding="0" cellspacing="0" border="0">
                    <tr>
                      <td align="center">
                        <a href="${config.FRONTEND_URL}/dashboard" style="display: inline-block; background: #d6b15c; color: #74271E; padding: 16px 40px; border-radius: 50px; text-decoration: none; font-weight: 700; font-size: 16px; letter-spacing: 0.5px; box-shadow: 0 10px 20px rgba(214,177,92,0.3); border: 1px solid #74271E;">Go To Dashboard →</a>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>
              
              <!-- Footer -->
              <tr>
                <td style="background: linear-gradient(135deg, #2a0b08 0%, #3b120e 100%); padding: 25px; text-align: center; border-top: 2px solid #d6b15c;">
                  <p style="color: #e6d0bd; margin: 0; font-size: 13px;">Vaidehi Sanskrit Academy</p>
                  <p style="color: #d6b15c; margin: 5px 0 0; font-size: 12px;">Kadi, Mehsana, Gujarat, India</p>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
    </body>
    </html>
  `;

  await sendEmail({
    to: studentEmail,
    subject: "Enrollment Confirmed - Vaidehi Sanskrit Academy",
    html,
  });
};

/**
 * Send admin credentials email
 */
export const sendAdminCredentialsMail = async ({
  adminEmail,
  adminName,
  password,
}) => {
  const LOGO_URL = getLogoUrl();

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Admin Credentials - Vaidehi Sanskrit Academy</title>
      <style>
        @media only screen and (max-width: 600px) {
          .container { width: 100% !important; }
          .content { padding: 20px !important; }
          .credentials-table td { display: block; width: 100% !important; }
        }
      </style>
    </head>
    <body style="margin:0; padding:0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f5f5f5;">
      <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #f5f5f5; padding: 30px 20px;">
        <tr>
          <td align="center">
            <table class="container" width="600" cellpadding="0" cellspacing="0" border="0" style="max-width:600px; width:100%; background-color: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.1);">
              
              <!-- Header with Logo -->
              <tr>
                <td style="background: linear-gradient(135deg, #3b120e 0%, #5a1e17 50%, #2a0b08 100%); padding: 30px; text-align: center; border-bottom: 2px solid #d6b15c;">
                  <table cellpadding="0" cellspacing="0" border="0" style="margin: 0 auto;">
                    <tr>
                      <td style="background: #74271E; width: 70px; height: 70px; border-radius: 16px; text-align: center; vertical-align: middle; box-shadow: 0 0 25px rgba(214,177,92,0.55);">
                        <img src="${LOGO_URL}" alt="Vaidehi Sanskrit Academy" style="width: 60px; height: 60px; object-fit: contain; display: block; margin: 0 auto; border-radius: 12px;">
                      </td>
                    </tr>
                  </table>
                  <h1 style="color: #ffffff; margin: 15px 0 5px; font-size: 32px; font-weight: 900; letter-spacing: 2px;">Vaidehi</h1>
                  <p style="color: #d6b15c; margin: 0; font-size: 16px; letter-spacing: 0.18em;">SANSKRIT ACADEMY</p>
                </td>
              </tr>
              
              <!-- Content -->
              <tr>
                <td class="content" style="padding: 40px 30px;">
                  <h2 style="color: #74271E; margin: 0 0 20px; font-size: 24px; font-weight: 700; border-left: 4px solid #d6b15c; padding-left: 15px;">Welcome to the Administrative Team</h2>
                  
                  <p style="color: #2a0b08; line-height: 1.8; font-size: 16px; margin-bottom: 25px;">
                    Dear <strong style="color: #74271E;">${adminName}</strong>,
                  </p>
                  
                  <p style="color: #2a0b08; line-height: 1.8; font-size: 16px; margin-bottom: 25px;">
                    Your administrator account for Vaidehi Sanskrit Academy has been successfully created. You now have access to the administrative dashboard where you can manage courses, students, and academy operations.
                  </p>
                  
                  <!-- Credentials Box -->
                  <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background: linear-gradient(135deg, #fdf8f0 0%, #f9f0e3 100%); border-radius: 12px; padding: 25px; margin: 30px 0; border: 2px solid #dccbb4;">
                    <tr>
                      <td align="center">
                        <h3 style="color: #74271E; margin: 0 0 20px; font-size: 18px; font-weight: 700;">🔐 Login Credentials</h3>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <table class="credentials-table" width="100%" style="margin-bottom: 15px;">
                          <tr>
                            <td style="padding: 10px; color: #74271E; font-weight: 600; width: 40%;">Email Address:</td>
                            <td style="padding: 10px; color: #2a0b08; font-weight: 500;">${adminEmail}</td>
                          </tr>
                          <tr>
                            <td style="padding: 10px; color: #74271E; font-weight: 600;">Password:</td>
                            <td style="padding: 10px; color: #2a0b08; font-weight: 500; font-family: monospace;">${password}</td>
                          </tr>
                        </table>
                      </td>
                    </tr>
                    <tr>
                      <td align="center">
                        <p style="color: #5a1e17; font-size: 14px; margin: 15px 0 0; border-top: 1px dashed #d6b15c; padding-top: 15px;">
                          ⚠️ For security reasons, please change your password immediately after first login.
                        </p>
                      </td>
                    </tr>
                  </table>
                  
                  <!-- Login Button -->
                  <table width="100%" cellpadding="0" cellspacing="0" border="0">
                    <tr>
                      <td align="center">
                        <a href="${config.FRONTEND_URL}/admin-login" style="display: inline-block; background: #d6b15c; color: #74271E; padding: 16px 40px; border-radius: 50px; text-decoration: none; font-weight: 700; font-size: 16px; letter-spacing: 0.5px; box-shadow: 0 10px 20px rgba(214,177,92,0.3); border: 1px solid #74271E;">ACCESS ADMIN DASHBOARD →</a>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>
              
              <!-- Footer -->
              <tr>
                <td style="background: linear-gradient(135deg, #2a0b08 0%, #3b120e 100%); padding: 25px; text-align: center; border-top: 2px solid #d6b15c;">
                  <p style="color: #e6d0bd; margin: 0 0 10px; font-size: 14px;">This is an automated message from Vaidehi Sanskrit Academy</p>
                  <p style="color: #d6b15c; margin: 0; font-size: 13px;">Kadi, Mehsana, Gujarat, India</p>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
    </body>
    </html>
  `;

  await sendEmail({
    to: adminEmail,
    subject: "Your Admin Account Credentials - Vaidehi Sanskrit Academy",
    html,
  });
};

/**
 * Send password reset email
 */
export const sendResetPasswordMail = async ({
  userEmail,
  userName,
  resetLink,
}) => {
  const LOGO_URL = getLogoUrl();

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Password Reset - Vaidehi Sanskrit Academy</title>
      <style>
        @media only screen and (max-width: 600px) {
          .container { width: 100% !important; }
          .content { padding: 20px !important; }
        }
      </style>
    </head>
    <body style="margin:0; padding:0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f5f5f5;">
      <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #f5f5f5; padding: 30px 20px;">
        <tr>
          <td align="center">
            <table class="container" width="600" cellpadding="0" cellspacing="0" border="0" style="max-width:600px; width:100%; background-color: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.1);">
              
              <!-- Header with Logo -->
              <tr>
                <td style="background: linear-gradient(135deg, #3b120e 0%, #5a1e17 50%, #2a0b08 100%); padding: 30px; text-align: center; border-bottom: 2px solid #d6b15c;">
                  <table cellpadding="0" cellspacing="0" border="0" style="margin: 0 auto;">
                    <tr>
                      <td style="background: #74271E; width: 70px; height: 70px; border-radius: 16px; text-align: center; vertical-align: middle; box-shadow: 0 0 25px rgba(214,177,92,0.55);">
                        <img src="${LOGO_URL}" alt="Vaidehi Sanskrit Academy" style="width: 60px; height: 60px; object-fit: contain; display: block; margin: 0 auto; border-radius: 12px;">
                      </td>
                    </tr>
                  </table>
                  <h1 style="color: #ffffff; margin: 15px 0 5px; font-size: 28px; font-weight: 900; letter-spacing: 2px;">Vaidehi</h1>
                  <p style="color: #d6b15c; margin: 0; font-size: 16px; letter-spacing: 0.18em;">SANSKRIT ACADEMY</p>
                </td>
              </tr>
              
              <!-- Content -->
              <tr>
                <td class="content" style="padding: 40px 30px;">
                  <h2 style="color: #74271E; margin: 0 0 20px; font-size: 24px; font-weight: 700; border-left: 4px solid #d6b15c; padding-left: 15px;">Password Reset Request</h2>
                  
                  <p style="color: #2a0b08; line-height: 1.8; font-size: 16px; margin-bottom: 20px;">
                    Hello <strong style="color: #74271E;">${userName}</strong>,
                  </p>
                  
                  <p style="color: #2a0b08; line-height: 1.8; font-size: 16px; margin-bottom: 25px;">
                    We received a request to reset your password for your Vaidehi Sanskrit Academy account. Click the button below to create a new password.
                  </p>
                  
                  <!-- Reset Button -->
                  <table width="100%" cellpadding="0" cellspacing="0" border="0" style="margin: 30px 0;">
                    <tr>
                      <td align="center">
                        <a href="${resetLink}" style="display: inline-block; background: #d6b15c; color: #74271E; padding: 16px 40px; border-radius: 50px; text-decoration: none; font-weight: 700; font-size: 16px; letter-spacing: 0.5px; box-shadow: 0 10px 20px rgba(214,177,92,0.3); border: 1px solid #74271E;">RESET PASSWORD →</a>
                      </td>
                    </tr>
                  </table>
                  
                  <!-- Expiry Notice -->
                  <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #f9f0e3; border-radius: 8px; padding: 15px; margin: 25px 0; border-left: 4px solid #d6b15c;">
                    <tr>
                      <td>
                        <p style="color: #74271E; margin: 0; font-size: 14px;">
                          ⏰ This password reset link will expire in <strong>15 minutes</strong> for security reasons.
                        </p>
                      </td>
                    </tr>
                  </table>
                  
                  <p style="color: #5a1e17; line-height: 1.6; font-size: 14px; margin-top: 25px;">
                    If you did not request a password reset, please ignore this email or contact our support team if you have concerns about your account security.
                  </p>
                </td>
              </tr>
              
              <!-- Footer -->
              <tr>
                <td style="background: linear-gradient(135deg, #2a0b08 0%, #3b120e 100%); padding: 25px; text-align: center; border-top: 2px solid #d6b15c;">
                  <p style="color: #e6d0bd; margin: 0; font-size: 13px;">This is an automated message from Vaidehi Sanskrit Academy</p>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
    </body>
    </html>
  `;

  await sendEmail({
    to: userEmail,
    subject: "Password Reset Request - Vaidehi Sanskrit Academy",
    html,
  });
};

/**
 * Send inquiry notification to admin
 */
export const sendInquiryMailToAdmin = async (inquiry) => {
  const LOGO_URL = getLogoUrl();

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>New Course Inquiry - Vaidehi Sanskrit Academy</title>
      <style>
        @media only screen and (max-width: 600px) {
          .container { width: 100% !important; }
          .content { padding: 20px !important; }
          .details-table td { display: block; width: 100% !important; }
          .action-buttons a { display: block !important; margin: 10px 0 !important; }
        }
      </style>
    </head>
    <body style="margin:0; padding:0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f5f5f5;">
      <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #f5f5f5; padding: 30px 20px;">
        <tr>
          <td align="center">
            <table class="container" width="600" cellpadding="0" cellspacing="0" border="0" style="max-width:600px; width:100%; background-color: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.1);">
              
              <!-- Header with Logo -->
              <tr>
                <td style="background: linear-gradient(135deg, #3b120e 0%, #5a1e17 50%, #2a0b08 100%); padding: 25px; text-align: center; border-bottom: 2px solid #d6b15c;">
                  <table cellpadding="0" cellspacing="0" border="0" style="margin: 0 auto;">
                    <tr>
                      <td style="background: #74271E; width: 60px; height: 60px; border-radius: 16px; text-align: center; vertical-align: middle; box-shadow: 0 0 25px rgba(214,177,92,0.55);">
                        <img src="${LOGO_URL}" alt="Vaidehi Sanskrit Academy" style="width: 50px; height: 50px; object-fit: contain; display: block; margin: 0 auto; border-radius: 12px;">
                      </td>
                    </tr>
                  </table>
                  <h1 style="color: #ffffff; margin: 10px 0 5px; font-size: 26px; font-weight: 900;">NEW COURSE INQUIRY</h1>
                  <p style="color: #d6b15c; margin: 0; font-size: 14px; letter-spacing: 0.18em;">ADMIN NOTIFICATION</p>
                </td>
              </tr>
              
              <!-- Content -->
              <tr>
                <td class="content" style="padding: 30px;">
                  
                  <!-- Alert Box -->
                  <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background: linear-gradient(135deg, #fdf8f0 0%, #f9f0e3 100%); border-left: 6px solid #d6b15c; padding: 15px 20px; margin-bottom: 25px; border-radius: 0 8px 8px 0;">
                    <tr>
                      <td>
                        <p style="margin: 0; color: #74271E; font-weight: 700; font-size: 18px;">📋 New Inquiry Received</p>
                      </td>
                    </tr>
                  </table>
                  
                  <!-- Inquiry Details Table -->
                  <table class="details-table" style="width: 100%; border-collapse: collapse; margin-bottom: 25px;">
                    <tr>
                      <td style="padding: 12px; background: #f9f0e3; font-weight: 700; width: 35%; color: #74271E; border-radius: 8px 0 0 8px;">👤 Full Name:</td>
                      <td style="padding: 12px; background: #ffffff; border: 2px solid #f9f0e3; border-radius: 0 8px 8px 0;">${inquiry.fullName}</td>
                    </tr>
                    ${
                      inquiry.vedicName
                        ? `
                    <tr>
                      <td style="padding: 12px; background: #f9f0e3; font-weight: 700; color: #74271E;">📛 Vedic Name:</td>
                      <td style="padding: 12px; background: #ffffff; border: 2px solid #f9f0e3;">${inquiry.vedicName}</td>
                    </tr>`
                        : ""
                    }
                    <tr>
                      <td style="padding: 12px; background: #f9f0e3; font-weight: 700; color: #74271E;">✉️ Email Address:</td>
                      <td style="padding: 12px; background: #ffffff; border: 2px solid #f9f0e3;">${inquiry.email}</td>
                    </tr>
                    <tr>
                      <td style="padding: 12px; background: #f9f0e3; font-weight: 700; color: #74271E;">📞 Phone Number:</td>
                      <td style="padding: 12px; background: #ffffff; border: 2px solid #f9f0e3;">${inquiry.whatsappNumber}</td>
                    </tr>
                    <tr>
                      <td style="padding: 12px; background: #f9f0e3; font-weight: 700; color: #74271E;">🎯 Preferred Level:</td>
                      <td style="padding: 12px; background: #ffffff; border: 2px solid #f9f0e3;">${inquiry.preferredLevel}</td>
                    </tr>
                  </table>
                  
                  <!-- Message Box -->
                  <table width="100%" cellpadding="0" cellspacing="0" border="0" style="margin: 25px 0; padding: 20px; background: #f9f0e3; border-radius: 8px; border: 2px solid #dccbb4;">
                    <tr>
                      <td>
                        <h3 style="color: #74271E; margin: 0 0 10px; font-size: 16px; font-weight: 700;">💬 Message:</h3>
                        <p style="color: #2a0b08; line-height: 1.6; margin: 0; font-style: italic;">"${inquiry.message}"</p>
                      </td>
                    </tr>
                  </table>
                  
                  <!-- Action Buttons -->
                  <table width="100%" cellpadding="0" cellspacing="0" border="0" class="action-buttons">
                    <tr>
                      <td align="center">
                        <a href="mailto:${inquiry.email}" style="display: inline-block; background: #74271E; color: #ffffff; padding: 12px 25px; border-radius: 50px; text-decoration: none; font-weight: 600; margin: 5px; border: 1px solid #d6b15c;">✉️ REPLY TO INQUIRY</a>
                        <a href="${config.FRONTEND_URL}/admin/inquiries" style="display: inline-block; background: #d6b15c; color: #74271E; padding: 12px 25px; border-radius: 50px; text-decoration: none; font-weight: 600; margin: 5px; border: 1px solid #74271E;">📋 VIEW ALL INQUIRIES</a>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>
              
              <!-- Footer -->
              <tr>
                <td style="background: linear-gradient(135deg, #2a0b08 0%, #3b120e 100%); padding: 20px; text-align: center; border-top: 2px solid #d6b15c;">
                  <p style="color: #e6d0bd; margin: 0; font-size: 12px;">Received on ${new Date(inquiry.createdAt).toLocaleString()}</p>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
    </body>
    </html>
  `;

  await brevoClient.post(
    "/smtp/email",
    {
      sender: {
        name: "Vaidehi Sanskrit Academy",
        email: config.BREVO_SENDER_EMAIL,
      },
      to: [
        {
          email: config.ADMIN_EMAIL,
          name: "Admin",
        },
      ],
      subject: "New Course Inquiry - Vaidehi Sanskrit Academy",
      htmlContent: html,
    },
    {
      headers: {
        "api-key": config.BREVO_API_KEY,
        "Content-Type": "application/json",
      },
    },
  );
};

/**
 * Send contact form submission to admin
 */
export const sendContactMailToAdmin = async (contact) => {
  const LOGO_URL = getLogoUrl();
  console.log("Sending contact mail to:", config.ADMIN_EMAIL);
  console.log("Brevo key exists:", !!config.BREVO_API_KEY);
  console.log("Sender email:", config.BREVO_SENDER_EMAIL);

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>New Contact Form - Vaidehi Sanskrit Academy</title>
      <style>
        @media only screen and (max-width: 600px) {
          .container { width: 100% !important; }
          .content { padding: 20px !important; }
          .details-table td { display: block; width: 100% !important; }
        }
      </style>
    </head>
    <body style="margin:0; padding:0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f5f5f5;">
      <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #f5f5f5; padding: 30px 20px;">
        <tr>
          <td align="center">
            <table class="container" width="600" cellpadding="0" cellspacing="0" border="0" style="max-width:600px; width:100%; background-color: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.1);">
              
              <!-- Header with Logo -->
              <tr>
                <td style="background: linear-gradient(135deg, #3b120e 0%, #5a1e17 50%, #2a0b08 100%); padding: 25px; text-align: center; border-bottom: 2px solid #d6b15c;">
                  <table cellpadding="0" cellspacing="0" border="0" style="margin: 0 auto;">
                    <tr>
                      <td style="background: #74271E; width: 60px; height: 60px; border-radius: 16px; text-align: center; vertical-align: middle; box-shadow: 0 0 25px rgba(214,177,92,0.55);">
                        <img src="${LOGO_URL}" alt="Vaidehi Sanskrit Academy" style="width: 50px; height: 50px; object-fit: contain; display: block; margin: 0 auto; border-radius: 12px;">
                      </td>
                    </tr>
                  </table>
                  <h1 style="color: #ffffff; margin: 10px 0 5px; font-size: 26px; font-weight: 900;">CONTACT FORM SUBMISSION</h1>
                  <p style="color: #d6b15c; margin: 0; font-size: 14px; letter-spacing: 0.18em;">ADMIN NOTIFICATION</p>
                </td>
              </tr>
              
              <!-- Content -->
              <tr>
                <td class="content" style="padding: 30px;">
                  
                  <!-- Alert Box -->
                  <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background: linear-gradient(135deg, #fdf8f0 0%, #f9f0e3 100%); border-left: 6px solid #d6b15c; padding: 15px 20px; margin-bottom: 25px; border-radius: 0 8px 8px 0;">
                    <tr>
                      <td>
                        <p style="margin: 0; color: #74271E; font-weight: 700; font-size: 18px;">📬 New Contact Message</p>
                      </td>
                    </tr>
                  </table>
                  
                  <!-- Contact Details Table -->
                  <table class="details-table" style="width: 100%; border-collapse: collapse; margin-bottom: 25px;">
                    <tr>
                      <td style="padding: 12px; background: #f9f0e3; font-weight: 700; width: 35%; color: #74271E; border-radius: 8px 0 0 8px;">👤 Full Name:</td>
                      <td style="padding: 12px; background: #ffffff; border: 2px solid #f9f0e3; border-radius: 0 8px 8px 0;">${contact.fullName}</td>
                    </tr>
                    <tr>
                      <td style="padding: 12px; background: #f9f0e3; font-weight: 700; color: #74271E;">✉️ Email Address:</td>
                      <td style="padding: 12px; background: #ffffff; border: 2px solid #f9f0e3;">${contact.email}</td>
                    </tr>
                    <tr>
                      <td style="padding: 12px; background: #f9f0e3; font-weight: 700; color: #74271E;">📌 Subject:</td>
                      <td style="padding: 12px; background: #ffffff; border: 2px solid #f9f0e3;">${contact.subject}</td>
                    </tr>
                  </table>
                  
                  <!-- Message Box -->
                  <table width="100%" cellpadding="0" cellspacing="0" border="0" style="margin: 25px 0; padding: 20px; background: #f9f0e3; border-radius: 8px; border: 2px solid #dccbb4;">
                    <tr>
                      <td>
                        <h3 style="color: #74271E; margin: 0 0 10px; font-size: 16px; font-weight: 700;">💬 Message:</h3>
                        <p style="color: #2a0b08; line-height: 1.6; margin: 0; font-style: italic;">"${contact.message}"</p>
                      </td>
                    </tr>
                  </table>
                  
                  <!-- Reply Button -->
                  <table width="100%" cellpadding="0" cellspacing="0" border="0">
                    <tr>
                      <td align="center">
                        <a href="mailto:${contact.email}?subject=Re: ${contact.subject}" style="display: inline-block; background: #74271E; color: #ffffff; padding: 14px 30px; border-radius: 50px; text-decoration: none; font-weight: 600; border: 1px solid #d6b15c;">✉️ REPLY TO SENDER</a>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>
              
              <!-- Footer -->
              <tr>
                <td style="background: linear-gradient(135deg, #2a0b08 0%, #3b120e 100%); padding: 20px; text-align: center; border-top: 2px solid #d6b15c;">
                  <p style="color: #e6d0bd; margin: 0; font-size: 12px;">Submitted on ${new Date(contact.createdAt).toLocaleString()}</p>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
    </body>
    </html>
  `;

  await sendEmail({
    to: config.ADMIN_EMAIL,
    subject: "New Contact Form Submission - Vaidehi Sanskrit Academy",
    html,
  });
};

/**
 * Send subscription confirmation email to subscriber
 */
export const sendSubscriptionConfirmation = async ({ email }) => {
  const LOGO_URL = getLogoUrl();

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Welcome to Vaidehi Sanskrit Academy</title>
      <style>
        @media only screen and (max-width: 600px) {
          .container { width: 100% !important; }
          .content { padding: 20px !important; }
          .benefits-table td { display: block; width: 100% !important; }
        }
      </style>
    </head>
    <body style="margin:0; padding:0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f5f5f5;">
      <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #f5f5f5; padding: 30px 20px;">
        <tr>
          <td align="center">
            <table class="container" width="600" cellpadding="0" cellspacing="0" border="0" style="max-width:600px; width:100%; background-color: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.1);">
              
              <!-- Header with Logo -->
              <tr>
                <td style="background: linear-gradient(135deg, #3b120e 0%, #5a1e17 50%, #2a0b08 100%); padding: 30px; text-align: center; border-bottom: 2px solid #d6b15c;">
                  <table cellpadding="0" cellspacing="0" border="0" style="margin: 0 auto;">
                    <tr>
                      <td style="background: #74271E; width: 80px; height: 80px; border-radius: 16px; text-align: center; vertical-align: middle; box-shadow: 0 0 25px rgba(214,177,92,0.55);">
                        <img src="${LOGO_URL}" alt="Vaidehi Sanskrit Academy" style="width: 70px; height: 70px; object-fit: contain; display: block; margin: 0 auto; border-radius: 12px;">
                      </td>
                    </tr>
                  </table>
                  <h1 style="color: #ffffff; margin: 15px 0 5px; font-size: 36px; font-weight: 900; letter-spacing: 2px;">Vaidehi</h1>
                  <p style="color: #d6b15c; margin: 0; font-size: 18px; letter-spacing: 0.18em;">SANSKRIT ACADEMY</p>
                </td>
              </tr>
              
              <!-- Content -->
              <tr>
                <td class="content" style="padding: 40px 30px;">
                  <h2 style="color: #74271E; margin: 0 0 20px; font-size: 28px; font-weight: 700; border-left: 4px solid #d6b15c; padding-left: 15px;">Welcome to Our Wisdom Circle</h2>
                  
                  <p style="color: #2a0b08; line-height: 1.8; font-size: 16px; margin-bottom: 20px;">
                    <strong style="color: #74271E;">Praṇāma,</strong>
                  </p>
                  
                  <p style="color: #2a0b08; line-height: 1.8; font-size: 16px; margin-bottom: 25px;">
                    Thank you for subscribing to Vaidehi Sanskrit Academy. You are now part of a community dedicated to reviving and preserving the timeless wisdom of Sanskrit.
                  </p>
                  
                  <p style="color: #74271E; font-weight: 600; margin-bottom: 15px; font-size: 18px;">As a subscriber, you'll receive:</p>
                  
                  <table class="benefits-table" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-bottom: 30px;">
                    <tr>
                      <td style="padding: 8px 0;">
                        <table>
                          <tr>
                            <td width="30" style="color: #d6b15c; font-size: 20px;">📖</td>
                            <td style="color: #2a0b08;">Weekly Sanskrit shloka teachings</td>
                          </tr>
                        </table>
                      </td>
                    </tr>
                    <tr>
                      <td style="padding: 8px 0;">
                        <table>
                          <tr>
                            <td width="30" style="color: #d6b15c; font-size: 20px;">📚</td>
                            <td style="color: #2a0b08;">Course updates and new offerings</td>
                          </tr>
                        </table>
                      </td>
                    </tr>
                    <tr>
                      <td style="padding: 8px 0;">
                        <table>
                          <tr>
                            <td width="30" style="color: #d6b15c; font-size: 20px;">🎯</td>
                            <td style="color: #2a0b08;">Exclusive workshop invitations</td>
                          </tr>
                        </table>
                      </td>
                    </tr>
                    <tr>
                      <td style="padding: 8px 0;">
                        <table>
                          <tr>
                            <td width="30" style="color: #d6b15c; font-size: 20px;">📱</td>
                            <td style="color: #2a0b08;">Free learning resources and e-books</td>
                          </tr>
                        </table>
                      </td>
                    </tr>
                  </table>
                  
                  <!-- Courses Preview -->
                  <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background: linear-gradient(135deg, #fdf8f0 0%, #f9f0e3 100%); border-radius: 12px; padding: 25px; margin: 30px 0; border: 2px solid #dccbb4;">
                    <tr>
                      <td align="center">
                        <h3 style="color: #74271E; margin: 0 0 20px; font-size: 20px; font-weight: 700;">Our Popular Courses</h3>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <table width="100%" style="border-collapse: collapse;">
                          <tr>
                            <td style="padding: 8px; color: #2a0b08; border-bottom: 1px dashed #d6b15c;">📖 Shlokas & Chanting</td>
                            <td style="padding: 8px; color: #2a0b08; border-bottom: 1px dashed #d6b15c;">🗣️ Spoken Sanskrit</td>
                          </tr>
                          <tr>
                            <td style="padding: 8px; color: #2a0b08;">📚 Vyakaran Shastra</td>
                            <td style="padding: 8px; color: #2a0b08;">🎓 UGC NET Preparation</td>
                          </tr>
                        </table>
                      </td>
                    </tr>
                  </table>
                  
                  <!-- Contact Information -->
                  <table width="100%" style="margin: 25px 0; background: linear-gradient(135deg, #fdf8f0 0%, #f9f0e3 100%); border-radius: 12px; padding: 20px; border: 2px solid #dccbb4;">
                    <tr>
                      <td style="padding: 8px; color: #74271E;">
                        📍 <strong>Our Location:</strong><br>
                        <span style="color: #2a0b08; margin-left: 24px;">Kadi, Mehsana, Gujarat, India</span>
                      </td>
                    </tr>
                    <tr>
                      <td style="padding: 8px; color: #74271E;">
                        ✉️ <strong>Email:</strong><br>
                        <span style="color: #2a0b08; margin-left: 24px;">ksacademy@gmail.com</span>
                      </td>
                    </tr>
                    <tr>
                      <td style="padding: 8px; color: #74271E;">
                        📞 <strong>Phone:</strong><br>
                        <span style="color: #2a0b08; margin-left: 24px;">+91 75672 23072</span>
                      </td>
                    </tr>
                  </table>
                  
                  <!-- CTA Button -->
                  <table width="100%" cellpadding="0" cellspacing="0" border="0">
                    <tr>
                      <td align="center">
                        <a href="${config.FRONTEND_URL}/courses" style="display: inline-block; background: #d6b15c; color: #74271E; padding: 16px 40px; border-radius: 50px; text-decoration: none; font-weight: 700; font-size: 16px; letter-spacing: 0.5px; box-shadow: 0 10px 20px rgba(214,177,92,0.3); border: 1px solid #74271E;">EXPLORE OUR COURSES →</a>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>
              
              <!-- Footer -->
              <tr>
                <td style="background: linear-gradient(135deg, #2a0b08 0%, #3b120e 100%); padding: 30px; text-align: center; border-top: 2px solid #d6b15c;">
                  <p style="color: #d6b15c; margin: 0 0 15px; font-size: 14px;">
                    © 2026 Vaidehi Sanskrit Academy. All Wisdom Reserved.
                  </p>
                  <p style="margin: 0;">
                    <a href="${config.FRONTEND_URL}/privacy" style="color: #e6d0bd; text-decoration: none; margin: 0 12px; font-size: 13px;">Privacy</a>
                    <span style="color: #dccbb4;">|</span>
                    <a href="${config.FRONTEND_URL}/terms" style="color: #e6d0bd; text-decoration: none; margin: 0 12px; font-size: 13px;">Terms</a>
                    <span style="color: #dccbb4;">|</span>
                    <a href="${config.FRONTEND_URL}/cookies" style="color: #e6d0bd; text-decoration: none; margin: 0 12px; font-size: 13px;">Cookies</a>
                  </p>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
    </body>
    </html>
  `;

  await sendEmail({
    to: email,
    subject: "Welcome to Vaidehi Sanskrit Academy - Subscription Confirmed",
    html,
  });
};

/**
 * Send admin notification about new subscriber
 */
export const sendSubscriptionAdminNotification = async ({ email }) => {
  const LOGO_URL = getLogoUrl();

  // Get total subscriber count for stats (you'll need to implement this)
  // const { Subscriber } = await import('../models/Subscriber.model.js');
  // const totalSubscribers = await Subscriber.countDocuments({ status: 'active' });
  const totalSubscribers = "---"; // Placeholder

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>New Subscriber Alert - Vaidehi Sanskrit Academy</title>
      <style>
        @media only screen and (max-width: 600px) {
          .container { width: 100% !important; }
          .content { padding: 20px !important; }
          .details-table td { display: block; width: 100% !important; }
          .stats-table td { display: block; width: 100% !important; }
          .action-buttons a { display: block !important; margin: 10px 0 !important; }
        }
      </style>
    </head>
    <body style="margin:0; padding:0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f5f5f5;">
      <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #f5f5f5; padding: 30px 20px;">
        <tr>
          <td align="center">
            <table class="container" width="600" cellpadding="0" cellspacing="0" border="0" style="max-width:600px; width:100%; background-color: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.1);">
              
              <!-- Header with Logo -->
              <tr>
                <td style="background: linear-gradient(135deg, #3b120e 0%, #5a1e17 50%, #2a0b08 100%); padding: 25px; text-align: center; border-bottom: 2px solid #d6b15c;">
                  <table cellpadding="0" cellspacing="0" border="0" style="margin: 0 auto;">
                    <tr>
                      <td style="background: #74271E; width: 70px; height: 70px; border-radius: 16px; text-align: center; vertical-align: middle; box-shadow: 0 0 25px rgba(214,177,92,0.55);">
                        <img src="${LOGO_URL}" alt="Vaidehi Sanskrit Academy" style="width: 60px; height: 60px; object-fit: contain; display: block; margin: 0 auto; border-radius: 12px;">
                      </td>
                    </tr>
                  </table>
                  <h1 style="color: #ffffff; margin: 10px 0 5px; font-size: 28px; font-weight: 900; letter-spacing: 1px;">Vaidehi SANSKRIT ACADEMY</h1>
                  <p style="color: #d6b15c; margin: 0; font-size: 16px; letter-spacing: 0.18em;">ADMIN NOTIFICATION</p>
                </td>
              </tr>
              
              <!-- Content -->
              <tr>
                <td class="content" style="padding: 35px;">
                  
                  <!-- Alert Box -->
                  <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background: linear-gradient(135deg, #fdf8f0 0%, #f9f0e3 100%); border-left: 6px solid #d6b15c; padding: 20px; margin-bottom: 30px; border-radius: 0 12px 12px 0;">
                    <tr>
                      <td>
                        <p style="margin: 0; color: #74271E; font-weight: 700; font-size: 20px;">🔔 New Subscriber Alert</p>
                      </td>
                    </tr>
                  </table>
                  
                  <!-- Subscriber Details Table -->
                  <table class="details-table" style="width: 100%; border-collapse: collapse; margin-bottom: 30px;">
                    <tr>
                      <td style="padding: 15px; background: linear-gradient(135deg, #fdf8f0 0%, #f9f0e3 100%); font-weight: 700; width: 40%; color: #74271E; border-radius: 8px 0 0 8px;">✉️ Email Address:</td>
                      <td style="padding: 15px; background-color: #ffffff; border: 2px solid #f9f0e3; border-radius: 0 8px 8px 0;">
                        <strong style="color: #74271E; font-size: 16px;">${email}</strong>
                      </td>
                    </tr>
                    <tr>
                      <td style="padding: 15px; background: linear-gradient(135deg, #fdf8f0 0%, #f9f0e3 100%); font-weight: 700; color: #74271E; border-radius: 8px 0 0 8px;">📅 Subscription Date:</td>
                      <td style="padding: 15px; background-color: #ffffff; border: 2px solid #f9f0e3; border-radius: 0 8px 8px 0;">
                        <span style="color: #2a0b08;">${new Date().toLocaleString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true
  })}</span>
                      </td>
                    </tr>
                    <tr>
                      <td style="padding: 15px; background: linear-gradient(135deg, #fdf8f0 0%, #f9f0e3 100%); font-weight: 700; color: #74271E; border-radius: 8px 0 0 8px;">🌐 Source:</td>
                      <td style="padding: 15px; background-color: #ffffff; border: 2px solid #f9f0e3; border-radius: 0 8px 8px 0;">
                        <span style="color: #2a0b08;">Website Footer Subscription Form</span>
                      </td>
                    </tr>
                  </table>
                  
                  <!-- Stats Box -->
                  <table width="100%" cellpadding="0" cellspacing="0" border="0" style="margin: 30px 0; padding: 25px; background: linear-gradient(135deg, #fdf8f0 0%, #f9f0e3 100%); border-radius: 12px; border: 2px solid #dccbb4;">
                    <tr>
                      <td align="center">
                        <h3 style="color: #74271E; margin: 0 0 20px; font-size: 20px; font-weight: 700;">📊 Subscription Statistics</h3>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <table class="stats-table" width="100%">
                          <tr>
                            <td style="text-align: center; padding: 10px;">
                              <div style="font-size: 36px; font-weight: 900; color: #74271E;">${totalSubscribers}</div>
                              <div style="color: #5a1e17; font-size: 14px; font-weight: 600;">TOTAL SUBSCRIBERS</div>
                            </td>
                            <td style="text-align: center; padding: 10px;">
                              <div style="font-size: 36px; font-weight: 900; color: #d6b15c;">+1</div>
                              <div style="color: #5a1e17; font-size: 14px; font-weight: 600;">NEW TODAY</div>
                            </td>
                          </tr>
                        </table>
                      </td>
                    </tr>
                  </table>
                  
                  <!-- Action Buttons -->
                  <table width="100%" cellpadding="0" cellspacing="0" border="0" class="action-buttons">
                    <tr>
                      <td align="center" style="padding: 10px;">
                        <a href="mailto:${email}" style="display: inline-block; background: #74271E; color: #ffffff; padding: 14px 30px; border-radius: 50px; text-decoration: none; font-weight: 600; margin: 5px; border: 1px solid #d6b15c;">✉️ SEND WELCOME EMAIL</a>
                      </td>
                    </tr>
                    <tr>
                      <td align="center" style="padding: 10px;">
                        <a href="${config.FRONTEND_URL}/admin/subscribers" style="display: inline-block; background: #d6b15c; color: #74271E; padding: 14px 30px; border-radius: 50px; text-decoration: none; font-weight: 600; margin: 5px; border: 1px solid #74271E;">📋 VIEW ALL SUBSCRIBERS</a>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>
              
              <!-- Footer -->
              <tr>
                <td style="background: linear-gradient(135deg, #2a0b08 0%, #3b120e 100%); padding: 20px; text-align: center; border-top: 2px solid #d6b15c;">
                  <p style="margin: 0; color: #e6d0bd; font-size: 13px; line-height: 1.6;">
                    This is an automated notification from Vaidehi Sanskrit Academy<br>
                    <span style="color: #d6b15c;">Kadi, Mehsana, Gujarat, India</span>
                  </p>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
    </body>
    </html>
  `;

  await sendEmail({
    to: config.ADMIN_EMAIL,
    subject: "New Subscriber Alert - Vaidehi Sanskrit Academy",
    html,
  });
};

/**
 * Send acknowledgment email to user after inquiry submission
 */
export const sendInquiryAcknowledgementToUser = async (inquiry) => {
  const LOGO_URL = getLogoUrl();

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Thank You for Your Inquiry - Vaidehi Sanskrit Academy</title>
      <style>
        @media only screen and (max-width: 600px) {
          .container { width: 100% !important; }
          .content { padding: 20px !important; }
        }
      </style>
    </head>
    <body style="margin:0; padding:0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f5f5f5;">
      <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #f5f5f5; padding: 30px 20px;">
        <tr>
          <td align="center">
            <table class="container" width="600" cellpadding="0" cellspacing="0" border="0" style="max-width:600px; width:100%; background-color: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.1);">
              
              <!-- Header with Logo -->
              <tr>
                <td style="background: linear-gradient(135deg, #3b120e 0%, #5a1e17 50%, #2a0b08 100%); padding: 30px; text-align: center; border-bottom: 2px solid #d6b15c;">
                  <table cellpadding="0" cellspacing="0" border="0" style="margin: 0 auto;">
                    <tr>
                      <td style="background: #74271E; width: 70px; height: 70px; border-radius: 16px; text-align: center; vertical-align: middle; box-shadow: 0 0 25px rgba(214,177,92,0.55);">
                        <img src="${LOGO_URL}" alt="Vaidehi Sanskrit Academy" style="width: 60px; height: 60px; object-fit: contain; display: block; margin: 0 auto; border-radius: 12px;">
                      </td>
                    </tr>
                  </table>
                  <h1 style="color: #ffffff; margin: 15px 0 5px; font-size: 28px; font-weight: 900; letter-spacing: 2px;">Vaidehi</h1>
                  <p style="color: #d6b15c; margin: 0; font-size: 16px; letter-spacing: 0.18em;">SANSKRIT ACADEMY</p>
                </td>
              </tr>
              
              <!-- Content -->
              <tr>
                <td class="content" style="padding: 40px 30px;">
                  <h2 style="color: #74271E; margin: 0 0 20px; font-size: 24px; font-weight: 700; border-left: 4px solid #d6b15c; padding-left: 15px;">Thank You for Your Inquiry</h2>
                  
                  <p style="color: #2a0b08; line-height: 1.8; font-size: 16px; margin-bottom: 25px;">
                    Namaste <strong style="color: #74271E;">${inquiry.fullName || inquiry.name || 'Student'}</strong>,
                  </p>
                  
                  <p style="color: #2a0b08; line-height: 1.8; font-size: 16px; margin-bottom: 25px;">
                    We have received your inquiry regarding <strong style="color: #74271E;">${inquiry.subject || inquiry.preferredLevel || 'Sanskrit courses'}</strong>. Our team will review your message and get back to you within 24-48 hours.
                  </p>
                  
                  <!-- Inquiry Summary Box -->
                  <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background: linear-gradient(135deg, #fdf8f0 0%, #f9f0e3 100%); border-radius: 12px; padding: 25px; margin: 30px 0; border: 2px solid #dccbb4;">
                    <tr>
                      <td>
                        <h3 style="color: #74271E; margin: 0 0 15px; font-size: 18px; font-weight: 700;">📋 Inquiry Summary:</h3>
                        <table width="100%">
                          <tr>
                            <td style="padding: 5px 0; color: #74271E; width: 40%;">Full Name:</td>
                            <td style="padding: 5px 0; color: #2a0b08;">${inquiry.fullName || inquiry.name || 'Not provided'}</td>
                          </tr>
                          ${
                            inquiry.vedicName ? `
                          <tr>
                            <td style="padding: 5px 0; color: #74271E;">Vedic Name:</td>
                            <td style="padding: 5px 0; color: #2a0b08;">${inquiry.vedicName}</td>
                          </tr>` : ''
                          }
                          <tr>
                            <td style="padding: 5px 0; color: #74271E;">Email:</td>
                            <td style="padding: 5px 0; color: #2a0b08;">${inquiry.email}</td>
                          </tr>
                          <tr>
                            <td style="padding: 5px 0; color: #74271E;">Phone:</td>
                            <td style="padding: 5px 0; color: #2a0b08;">${inquiry.whatsappNumber || inquiry.phone || "Not provided"}</td>
                          </tr>
                          <tr>
                            <td style="padding: 5px 0; color: #74271E;">Course Interest:</td>
                            <td style="padding: 5px 0; color: #2a0b08;">${inquiry.preferredLevel || inquiry.subject || "General inquiry"}</td>
                          </tr>
                        </table>
                      </td>
                    </tr>
                  </table>
                  
                  <p style="color: #2a0b08; line-height: 1.8; font-size: 16px; margin-bottom: 20px;">
                    In the meantime, you can explore our courses and learning materials:
                  </p>
                  
                  <!-- CTA Buttons -->
                  <table width="100%" cellpadding="0" cellspacing="0" border="0">
                    <tr>
                      <td align="center" style="padding: 5px;">
                        <a href="${config.FRONTEND_URL}/courses" style="display: inline-block; background: #d6b15c; color: #74271E; padding: 14px 30px; border-radius: 50px; text-decoration: none; font-weight: 600; margin: 5px; border: 1px solid #74271E;">EXPLORE COURSES</a>
                      </td>
                    </tr>
                    <tr>
                      <td align="center" style="padding: 5px;">
                        <a href="${config.FRONTEND_URL}/contact" style="display: inline-block; background: #74271E; color: #ffffff; padding: 14px 30px; border-radius: 50px; text-decoration: none; font-weight: 600; margin: 5px; border: 1px solid #d6b15c;">CONTACT SUPPORT</a>
                      </td>
                    </tr>
                  </table>
                  
                  <p style="color: #5a1e17; line-height: 1.6; font-size: 14px; margin-top: 30px; text-align: center; font-style: italic;">
                    "Knowledge is the ultimate wealth" - Ancient Sanskrit Proverb
                  </p>
                </td>
              </tr>
              
              <!-- Footer -->
              <tr>
                <td style="background: linear-gradient(135deg, #2a0b08 0%, #3b120e 100%); padding: 25px; text-align: center; border-top: 2px solid #d6b15c;">
                  <p style="color: #e6d0bd; margin: 0; font-size: 13px;">Vaidehi Sanskrit Academy</p>
                  <p style="color: #d6b15c; margin: 5px 0 0; font-size: 12px;">Kadi, Mehsana, Gujarat, India</p>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
    </body>
    </html>
  `;

  await sendEmail({
    to: inquiry.email,
    subject: "Thank You for Your Inquiry - Vaidehi Sanskrit Academy",
    html,
  });
};
