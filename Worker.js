const { Worker } = require("bullmq");
const IORedis = require("ioredis");

const connection = new IORedis({
  host: "127.0.0.1",
  port: 6379,
  maxRetriesPerRequest: null,
  enableReadyCheck: false,
});

const sendEmail = () =>
  new Promise((resolve) => setTimeout(resolve, 5000));

const worker = new Worker(
  "email-queue",
  async (job) => {
    console.log(`Message rec id: ${job.id}`);
    console.log("Processing Message");
    console.log(`Sending email to ${job.data.email}`);
    await sendEmail();
    console.log("Email Sent");
  },
  {
    connection,
  }
);

worker.on("completed", (job) => {
  console.log(`Job ${job.id} completed`);
});

worker.on("failed", (job, err) => {
  console.log(err);
});


