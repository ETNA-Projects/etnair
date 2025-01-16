import nodemailer from 'nodemailer';

export async function sendEmail(to: string, resetToken: string) {


  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: Number(process.env.SMTP_PORT || 587),
    auth: {
      user: process.env.SMTP_USER || 'etnair.contact.us@gmail.com',
      pass: process.env.SMTP_PASS || 'wpsd gedw vxzf lgsg'
    }
  });




  const resetLink = `${process.env.FRONTEND_URL || 'http://localhost:4000'}/reset-password?token=${resetToken}`;

  try {
    await transporter.sendMail({
      from: process.env.SMTP_FROM || 'etnair.contact.us@gmail.com',
      to: to,
      subject: 'Réinitialisation de mot de passe',
      html: `
        <div style="text-align: center; font-family: Arial, sans-serif; color: #333;">
          <h1> Etnair </h1>
          <h1 style="font-size: 24px; color: #007BFF;">Réinitialisation de votre mot de passe</h1>
          <p style="font-size: 16px;">Cliquez sur le lien ci-dessous pour réinitialiser votre mot de passe :</p>
          <a href="${resetLink}" style="display: inline-block; padding: 12px 25px; margin: 20px 0; background-color: #007BFF; color: #ffffff; text-decoration: none; border-radius: 5px; font-size: 16px;">Réinitialiser mon mot de passe</a>
          <p style="font-size: 14px; color: #666;">Ce lien expirera dans 1 heure.</p>
        </div>
      `
    });
    return true;
  } catch (error) {
    console.error('Erreur lors de l\'envoi de l\'email:', error);
    return false;
  }
}

export async function sendContactEmail(name: string, email: string, message: string, subject: string) {
  const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port: Number(process.env.SMTP_PORT) || 587,
      auth: {
          user: process.env.SMTP_USER || 'etnair.contact.us@gmail.com',
          pass: process.env.SMTP_PASS || 'wpsd gedw vxzf lgsg'
      }
  });

  try {
      await transporter.sendMail({
          from: process.env.SMTP_FROM || 'etnair.contact.us@gmail.com',
          to: process.env.SMTP_TO || 'etnair.contact.us@gmail.com',
          subject: subject,
          html: message
      });

      message = `Bonjour ${name}, Merci de votre message. Nous vous contacterons dans les plus brefs délais.`;
      await transporter.sendMail({
          from: process.env.SMTP_FROM || 'etnair.contact.us@gmail.com',
          to: email,
          subject: subject,
          html: message
      });
  } catch (error) {
      console.error('Erreur lors de l\'envoi de l\'email:', error);
  }
}
