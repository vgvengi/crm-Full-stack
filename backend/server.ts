import "dotenv/config";
import express from "express";
import cors from "cors";
import errorHandler from "./middleware/errorHandler";
import contactRouter from "./routes/contacts.routes";
import companyRouter from "./routes/companies.routes";
import dealsRouter from "./routes/deals-pipe-line.routes";
import userSignUpRouter from "./routes/users.signup.routes";
import userLoginRouter from "./routes/users.login.routes";
import assistantRouter from "./routes/assistant.routes";
import ticketStagesRouter from "./routes/tickets-pipeline.routes";
import { authenticate } from "./middleware/authenticate";
const app = express();
const allowedOrigins = (process.env.CLIENT_URL ?? "http://localhost:5173")
  .split(",")
  .map((url) => url.trim());
app.use(
  cors({
    credentials: true,
    origin: allowedOrigins,
  }),
);
app.use(express.json());

// This app.get("/",(req,res)) it is used for whether the backend is running
//  or not in vercel when deployed
app.get("/", (_req, res) => {
  res.json({ status: "ok" });
});

// Public routes: creating an account and logging in.
app.use("/api/users", userSignUpRouter);
app.use("/api/auth", userLoginRouter);

// Everything below requires a valid session cookie.
app.use("/api/contacts", authenticate, contactRouter);
app.use("/api/companies", authenticate, companyRouter);
app.use("/api/dealsStages", authenticate, dealsRouter);
app.use("/api/ticketStages", authenticate, ticketStagesRouter);
app.use("/api/assistant", authenticate, assistantRouter);
app.use(errorHandler);

if (!process.env.VERCEL) {
  const PORT = process.env.PORT || 5000;

  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
}

export default app;
