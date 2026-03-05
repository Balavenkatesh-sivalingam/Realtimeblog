import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";

dotenv.config();

const app = express();

await connectDB();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const PORT = process.env.PORT || 3001;
console.log("PORT FROM ENV:", process.env.PORT);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
