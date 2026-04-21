const nodemailer = require('nodemailer');

const buildTransporter = () => nodemailer.createTransport({
  service: 'Gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
});

const sendMail = async ({ to, subject, html }) => {
  const transporter = buildTransporter();
  await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to,
    subject,
    html,
  });
};

const sendSetupPasswordEmail = async ({ to, url }) => sendMail({
  to,
  subject: 'Définissez votre mot de passe',
  html: `
    <p>Bonjour,</p>
    <p>Votre compte a été créé sur la plateforme OPCVM. Cliquez sur le lien ci-dessous pour définir votre mot de passe&nbsp;:</p>
    <p><a href="${url}">Définir mon mot de passe</a></p>
    <p>Ce lien expire dans 24 heures.</p>
    <p>Si vous n'êtes pas à l'origine de cette demande, ignorez simplement ce message.</p>
  `,
});

const sendResetPasswordEmail = async ({ to, url }) => sendMail({
  to,
  subject: 'Réinitialisation de votre mot de passe',
  html: `
    <p>Bonjour,</p>
    <p>Vous avez demandé la réinitialisation de votre mot de passe. Cliquez sur le lien ci-dessous pour en choisir un nouveau&nbsp;:</p>
    <p><a href="${url}">Réinitialiser mon mot de passe</a></p>
    <p>Ce lien expire dans 1 heure.</p>
    <p>Si vous n'êtes pas à l'origine de cette demande, ignorez simplement ce message.</p>
  `,
});

module.exports = {
  sendMail,
  sendSetupPasswordEmail,
  sendResetPasswordEmail,
};
