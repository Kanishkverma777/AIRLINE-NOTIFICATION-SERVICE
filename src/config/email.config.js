const nodeMailer = require('nodemailer');
const { GMAIL_PASSWORD , GMAIL } = require('./server.config');

const mailSender = nodeMailer.createTransport({
  service: 'gmail',
  auth: {
    user: GMAIL,
    pass: GMAIL_PASSWORD
  }
});

module.exports = mailSender;