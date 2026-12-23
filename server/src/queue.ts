import { Queue } from "bullmq";

export const myQueue = new Queue("tests", {
  connection: { host: process.env.REDIS_HOST ?? "localhost", port: 6379 },
});
