import pino from "pino";

const transport = pino.transport({
  targets: [
    // 1. Write raw JSON logs to a file
    {
      target: "pino/file",
      options: {
        destination: "./logs/debug.log",
        mkdir: true, // Automatically creates the logs folder if missing
      },
    },
    {
      target: "pino/file",
      options: {
        destination: 1,
      },
    },
  ],
});

const logger = pino(
  {
    timestamp: () => `,"time":"${new Date(Date.now()).toISOString()}"`,
  },
  transport,
);

export { logger };
