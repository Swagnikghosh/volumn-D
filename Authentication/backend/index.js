import express from "express";
import dotenv from "dotenv"
import cookieParser from "cookie-parser"
import cors from "cors"
import path from "path"
const app = express();
import { connectDB } from "./db/connectDB.js"

import authRoutes from "./routes/auth.route.js"
import roleRoutes from "./routes/roles.route.js"
import permissionRoutes from "./routes/permissions.route.js"
dotenv.config();

const __dirname = path.resolve();
app.use(cookieParser());

app.use(cors({ origin: "http://localhost:5173", credentials: true }))

app.get("/", (req, res) => {
  res.send("hello world");
})
app.use(express.json());
const port = process.env.port || 5000


app.use("/api/auth", authRoutes);
app.use("/api/roles", roleRoutes);
app.use("/api/permissions", permissionRoutes);



if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "/frontend/dist")));

  app.get("*", (req, res) => {
    res.sendFile(path.resolve(__dirname, "frontend", "dist", "index.html"));
  });
}


app.listen(port, () => {
  connectDB();
  console.log(`Server is running on port ${port}`)
})


