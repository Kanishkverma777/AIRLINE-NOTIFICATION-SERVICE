const amqplib = require('amqplib');
const { EmailService } = require('../services');

async function connectQueue() {
  try{

    const connection = await amqplib.connect('amqp://localhost');
    const channel = await connection.createChannel();

    await channel.assertQueue('notificationQueue');

    await channel.consume('notificationQueue' , async (data) => {

        console.log(`Received data from queue: \n ${Buffer.from(data.content)}`);
        const object = JSON.parse(`${Buffer.from(data.content)}`);
        await EmailService.sendEmail("airlinenotification777@gmail.com", object.recipientEmail, object.subject, object.text);
        channel.ack(data);

      }
    )


  }catch (error) {
    console.error('Error connecting to RabbitMQ:', error);
  }
}
                               
module.exports = {
  connectQueue
};