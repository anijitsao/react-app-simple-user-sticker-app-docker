// imports dependencies
import express from "express";
import cors from "cors";
import helmet from "helmet";
import { fileURLToPath } from "node:url";
import path, { dirname } from "node:path";
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// local file dependencies
import userRouter from "./routes/user.routes.js";
import { logger } from "./utils/logs.utils.js";

const app = express();

// middlewares
app.use(cors());
app.use(express.json({ type: "application/json" }));
app.use(helmet());

// serve the static pages
app.use(express.static(path.join(__dirname, "../dist")));

// different routes
app.use("/services", userRouter);
app.use("/*splat", (req, res) => {
  res.redirect("/");
});

// listen
function listen() {
  app.listen(process.env.PORT, () => {
    logger.info("Server is running on ", process.env.PORT);
  });
}

// to test the app uncomment the following
// export default app;
listen();
