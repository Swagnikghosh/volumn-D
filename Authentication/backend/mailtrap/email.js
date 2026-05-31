import { VERIFICATION_EMAIL_TEMPLATE, PASSWORD_RESET_REQUEST_TEMPLATE, PASSWORD_RESET_SUCCESS_TEMPLATE } from "./emailTemplates.js"
import { MailtrapClient } from "mailtrap";
import { sender, client } from "./mailtrap.config.js"
export const sendVerifiactionEmail = async (email, verificationToken) => {
  const recipient = [{ email }]

  try {
    const response = await client.send({
      from: sender,
      to: recipient,
      subject: "Verify your email",
      html: VERIFICATION_EMAIL_TEMPLATE.replace("{verificationCode}", verificationToken),
      category: "Email Verification"
    })
  } catch (error) {
    throw new Error(`Error Sending verification,${error}`)

  }
}

export const sendWelcomeEmail = async (email, name) => {
  const recipient = [{ email }];
  try {
    await client.send(
      {
        from: sender,
        to: recipient,
        template_uuid: "48fb9819-b231-4046-9277-c5bd67c099fb",
        template_variables: {
          "company_info_name": "Auth  company",
          "name": "Test_Name",
          "company_info_address": "Test_Company_info_address",
          "company_info_city": "Test_Company_info_city",
          "company_info_zip_code": "Test_Company_info_zip_code",
          "company_info_country": "Test_Company_info_country"
        }
      }
    )
    console.log("welcome email send succesfully");
  } catch (error) {
    console.error(`Error sending welcome email`, error);

    throw new Error(`Error sending welcome email: ${error}`);
  }

}

export const sendResetPasswordLink = async (email, resetURL) => {
  const recipient = [{ email }]

  try {
    const response = await client.send({
      from: sender,
      to: recipient,
      subject: "Reset your Password",
      html: PASSWORD_RESET_REQUEST_TEMPLATE.replace("{resetURL}", resetURL),

      category: "Password Reset link"
    })
  } catch (error) {
    throw new Error(`Error Sending verification,${error}`)

  }
}

export const sendResetSuccessEmail = async (email) => {
  const recipient = [{ email }]

  try {
    const response = await client.send({
      from: sender,
      to: recipient,
      subject: "Reset your Password",
      html: PASSWORD_RESET_SUCCESS_TEMPLATE,

      category: "Password Reset successful"
    })
  } catch (error) {
    throw new Error(`Error Reseting Password,${error}`)

  }
}