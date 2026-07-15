const express = require("express");
const amqp = require("amqplib");
const rateLimit = require("express-rate-limit");
require("dotenv").config();

const app = express();
app.use(express.json());

const limiter = rateLimit({
  windowMs: 60 * 1000,
  max: 100,
});
app.use(limiter);

let channel;

async function connectQueue() {
  const connection = await amqp.connect(process.env.RABBITMQ_URL);
  channel = await connection.createChannel();
  await channel.assertQueue("emailQueue");
}

connectQueue();

app.post("/notify", (req, res) => {
  const { email, subject, message } = req.body;

  const data = JSON.stringify({ email, subject, message });
  channel.sendToQueue("emailQueue", Buffer.from(data));

  res.json({ message: "Notification queued successfully" });
});

app.listen(4000, () =>
  console.log("Notification Service running on port 4000")
);
