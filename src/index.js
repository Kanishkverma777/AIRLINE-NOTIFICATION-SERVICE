const express = require('express');

const { serverConfig } = require('./config');  // agr index.js me se export krte h to /index likhne ki need nhi hoti h 
const apiRoutes = require('./routes');

const mailSender = require('./config/email.config'); // Import the mailSender from email.config.js

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//routes          
app.use('/api', apiRoutes); 

app.listen(serverConfig.PORT, async() => {
  console.log(`Airline Notification Service Server is running on port ${serverConfig.PORT}`);
  console.log('Sending test email...');
  try {
    const response = await mailSender.sendMail({
    from: serverConfig.GMAIL,
    to: 'kanishkverma777@gmail.com',
    subject: 'Test Email',
    text: 'This is a test email from Airline Notification Service.'
  });

  console.log('Test email sent:', response);
  }catch (error) {
    console.error('Error sending test email:', error);
  }
});