import express, { Request, Response, NextFunction } from "express";
import { connection } from "./utils/database";
import dotenv from "dotenv";
import morgan from "morgan";
import cookieParser from "cookie-parser";
import { rootRoute } from "./routes/Root.routes";
import cors from "cors";

dotenv.config();

const app = express();
// Middleware to parse JSON
app.use(express.json());
app.use(cookieParser());
// CORS configuration
const allowedOrigins = [
  "http://localhost:5173",
  "https://stirring-gelato-64f110.netlify.app",
  "http://3.110.133.215",
  "https://3.110.133.215",
  "https://975xnxww-5173.inc1.devtunnels.ms",
  "https://cfqn0whl-5173.inc1.devtunnels.ms",
  "https://minigame.invincibleread.com",
   // "https://c5z23s0m-5173.inc1.devtunnels.ms"
  "https://g8kmzfl5-5173.inc1.devtunnels.ms",
];

const corsOptions = {
  origin: allowedOrigins,
  credentials: true,
  methods: "GET,HEAD,PUT,PATCH,POST,DELETE",
};

app.use(cors(corsOptions));

// Connect to the database
connection();

// Log all API requests
if (process.env.NODE_ENV === "development") {
  app.use(morgan("dev")); // short, colored logs
} else {
  // For production or log files, use 'combined'
  app.use(morgan("combined"));
}

// Basic test route
app.get("/", (req: Request, res: Response) => {
  res.send("✅ Invincible server is up and running!");
});

app.use("/api/v1", rootRoute);

// Global error handler (optional)
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error(err.stack);
  res.status(500).json({ error: "Something went wrong!" });
});

// Start server
// Start server locally only
if (process.env.NODE_ENV !== "production") {
  const PORT = process.env.PORT || 8181;
  app.listen(PORT, () => {
    console.log(`🚀 Invincible Server listening on portl ${PORT}`);
  });
}
