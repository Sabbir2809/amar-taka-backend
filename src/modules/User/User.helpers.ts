import bcrypt from "bcrypt";
import config from "../../config";

// bcrypt hash password
export const generateHashPassword = async (
  password: string
): Promise<string> => {
  return await bcrypt.hash(password, Number(config.bcrypt_salt_rounds));
};

// bcrypt compare password
export const comparePassword = async (
  plainTextPassword: string,
  hashedPassword: string
): Promise<boolean> => {
  return await bcrypt.compare(plainTextPassword, hashedPassword);
};

export const getPasswordChangeEmailHTML = (name: string): string => {
  return `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #e5e5e5; border-radius: 10px;">
      <div style="text-align: center; padding-bottom: 20px;">
        <h1 style="color: #4CAF50;">AmarTaka</h1>
        <h2 style="color: #333;">🔐 Password Changed Successfully</h2>
      </div>

      <p>Hi <strong>${name}</strong>,</p>

      <p>We wanted to let you know that your password for your <strong>AmarTaka</strong> account was successfully changed.</p>

      <p>If you did <strong>not</strong> initiate this change, please contact our support team immediately to secure your account.</p>

      <div style="margin: 30px 0; padding: 15px; background-color: #f2f2f2; border-left: 4px solid #4CAF50;">
        <p style="margin: 0;">Need help? Reach us at <a href="mailto:support@amartaka.com">support@amartaka.com</a></p>
      </div>

      <p>Stay safe,<br/>The AmarTaka Team</p>

      <hr style="margin-top: 40px; border: none; border-top: 1px solid #ccc;" />
      <p style="font-size: 12px; color: #777; text-align: center;">
        This email was sent to you by AmarTaka. Please do not reply directly to this email.
      </p>
    </div>
  `;
};

export const getWelcomeEmailHTML = (name: string) => `
  <div style="font-family: 'Segoe UI', sans-serif; background-color: #f4f4f4; padding: 20px;">
    <table width="100%" cellpadding="0" cellspacing="0" style="max-width: 600px; margin: auto; background: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 8px rgba(0,0,0,0.1);">
      <tr>
        <td style="background-color: #008060; padding: 20px; color: #ffffff; text-align: center;">
          <h1 style="margin: 0; font-size: 28px;">Welcome to AmarTaka</h1>
          <p style="margin: 0; font-size: 16px;">Your personal finance companion</p>
        </td>
      </tr>
      <tr>
        <td style="padding: 30px;">
          <h2 style="margin-top: 0;">Hi ${name},</h2>
          <p style="font-size: 16px; color: #333333;">
            Thank you for registering with <strong>AmarTaka</strong>. We're excited to have you on board!
            Now you're ready to start managing your income, expenses, and savings more efficiently.
          </p>
          <p style="font-size: 16px; color: #333333;">
            With AmarTaka, you can:
          </p>
          <ul style="font-size: 16px; color: #333333;">
            <li>Track income, expenses & transfers</li>
            <li>Analyze your financial trends</li>
            <li>Organize accounts and categories</li>
            <li>Stay in control of your money</li>
          </ul>
          <div style="text-align: center; margin: 30px 0;">
            <a href="https://amartaka.netlify.app/login" style="background-color: #008060; color: #ffffff; text-decoration: none; padding: 12px 24px; border-radius: 6px; font-weight: bold; display: inline-block;">
              Log in to AmarTaka
            </a>
          </div>
        </td>
      </tr>
      <tr>
        <td style="background-color: #f1f1f1; padding: 15px; text-align: center; font-size: 12px; color: #888888;">
          &copy; ${new Date().getFullYear()} AmarTaka. All rights reserved.
        </td>
      </tr>
    </table>
  </div>
`;

export const getResetPasswordEmailHTML = (resetURL: string) => {
  return `
      <div>
        <h3>Reset Your Password</h3>
        <p>Click below to reset your password. This link expires in 5 minutes.</p>
        <a href="${resetURL}" style="padding:10px 15px;background:#007bff;color:#fff;text-decoration:none;border-radius:5px;">Reset Password</a>
        <p>If you didn't request this, ignore this email.</p>
      </div>
    `;
};
