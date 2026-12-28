// import pino from "pino";

// const isEdge = process.env.NEXT_RUNTIME === "edge";
// const isProduction = process.env.NODE_ENV === "production";

// const logger = pino({
//   level: process.env.LOG_LEVEL || "info",
//   transport:
//     !isEdge && !isProduction
//       ? {
//           target: "pino-pretty",
//           options: {
//             colorize: true,
//             ignore: "pid,hostname",
//             translateTime: "SYS:standard",
//           },
//         }
//       : undefined,
//   formatters: {
//     level: (label) => ({ level: label.toUpperCase() }),
//   },
//   timestamp: pino.stdTimeFunctions.isoTime,
// });

// export default logger;

// lib/logger.ts
import pino from "pino";

const isEdge = process.env.NEXT_RUNTIME === "edge";
const isProduction = process.env.NODE_ENV === "production";

const logger = pino({
  level: process.env.LOG_LEVEL || "info",
  transport:
    !isEdge && !isProduction
      ? {
          target: "pino-pretty",
          options: {
            colorize: true,
            ignore: "pid,hostname",
            translateTime: "SYS:standard",
          },
        }
      : undefined,
  formatters: {
    level: (label) => ({ level: label.toUpperCase() }),
  },
  timestamp: () =>
    `,"time":"${new Date(performance.timeOrigin + performance.now()).toISOString()}"`,
});

export default logger;
