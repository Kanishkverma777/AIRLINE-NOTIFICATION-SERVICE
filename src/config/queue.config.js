const amqplib = require('amqplib');
const { EmailService } = require('../services');
const { RABBITMQ_URL, QUEUE_NAME, GMAIL } = require('./server.config');

async function connectQueue() {
  try{
    if (!RABBITMQ_URL || !QUEUE_NAME || !GMAIL) {
      throw new Error('Missing required env config: RABBITMQ_URL, QUEUE_NAME, and GMAIL must be set');
    }

    const connection = await amqplib.connect(RABBITMQ_URL);
    const channel = await connection.createChannel();

    await channel.assertQueue(QUEUE_NAME);

    await channel.consume(QUEUE_NAME , async (data) => {
        if (!data) return;

        try {
          const messageContent = data.content.toString();
          console.log(`Received data from queue: \n ${messageContent}`);
          const object = JSON.parse(messageContent);
          await EmailService.sendEmail(GMAIL, object.recipientEmail, object.subject, object.text);
          channel.ack(data);
        } catch (error) {
          console.error('Error processing message from queue:', error);
          channel.nack(data, false, false);
        }
      }
    )


  }catch (error) {
    console.error('Error connecting to RabbitMQ:', error);
  }
}
                               
module.exports = {
  connectQueue
};