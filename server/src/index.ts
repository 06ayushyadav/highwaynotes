import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import authRoutes from "./routes/auth";
import notesRoutes from "./routes/note";
import cors from "cors";
import path from "path";

dotenv.config();
const PORT = process.env.PORT || 5000;

const DIRNAME = path.resolve();

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use("/api/auth", authRoutes);
app.use("/api/notes", notesRoutes);


app.use(express.static(path.join(DIRNAME, "/client/dist")));
app.use("/{*splat}", (_, res) => {
  res.sendFile(path.resolve(DIRNAME, "client", "dist", "index.html"));
});


mongoose
  .connect(process.env.MONGO_URI || "")
  .then(() => {
    console.log("Mongo connected");
    app.listen(PORT, () =>
      console.log(`Server running on http://localhost:${PORT}`)
    );
  })
  .catch((err) => console.error("Mongo connect error", err));
