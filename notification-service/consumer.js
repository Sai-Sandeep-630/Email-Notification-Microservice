const amqp = require("amqplib");
const sendMail = require("./mailer");
require("dotenv").config();

async function startWorker() {
  const connection = await amqp.connect(process.env.RABBITMQ_URL);
  const channel = await connection.createChannel();
  await channel.assertQueue("emailQueue");

  console.log("Worker started. Waiting for messages...");

  channel.consume("emailQueue", async (msg) => {
    const data = JSON.parse(msg.content.toString());

    try {
      await sendMail(data.email, data.subject, data.message);
      channel.ack(msg);
      console.log("Email sent to:", data.email);
    } catch (err) {
      console.log("Email failed, retrying...");
      channel.nack(msg);
    }
  });
}

startWorker();
