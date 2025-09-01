import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import bodyParser from "body-parser";
import AuthRoute from "./routes/AuthRoute.js";
import InfluenceRoute from "./routes/InfluenceRoute.js";
import HealthRoute from "./routes/HealthRoute.js";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config();
const app = express();

// Middleware
app.use(cors());

// parse application/x-www-form-urlencoded
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));
app.use(express.json());

// Serve static files
app.use("/public", express.static(path.join(__dirname, "public")));

// Routes
app.use("/auth", AuthRoute);
app.use("/influencer", InfluenceRoute);
app.use("/health", HealthRoute);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

// export default app;
