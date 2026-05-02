const nodemailer = require('nodemailer');

const createTransporter = async () => {
  if (process.env.EMAIL_HOST) {
    return nodemailer.createTransport({
      host: process.env.EMAIL_HOST,
      port: Number(process.env.EMAIL_PORT) || 587,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });
  }

  const testAccount = await nodemailer.createTestAccount();
  return nodemailer.createTransport({
    host: 'smtp.ethereal.email',
    port: 587,
    auth: {
      user: testAccount.user,
      pass: testAccount.pass,
    },
  });
};

const sendEmail = async ({ to, subject, text }) => {
  try {
    const transporter = await createTransporter();
    const info = await transporter.sendMail({
      from: process.env.EMAIL_USER || 'no-reply@hireflowfinder.com',
      to,
      subject,
      text,
    });

    if (nodemailer.getTestMessageUrl(info)) {
      console.log('Preview email:', nodemailer.getTestMessageUrl(info));
    }
  } catch (error) {
    console.error('Email error:', error.message);
  }
};

module.exports = sendEmail;
