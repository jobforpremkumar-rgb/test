import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import UserRouter from "./Routes/user/UserRouter.js";

dotenv.config();

const app = express();
const port = process.env.PORT || 8000;

app.use(express.json());
// app.use("/user", userRouter);
app.use("/api/user", UserRouter);
// app.use("*", UserRouter);
mongoose
  .connect(process.env.DB_URL)
  .then(() => {
    console.log("Database connected");
    app.listen(port, () => console.log(`Server running on port ${port}`));
  })
  .catch(console.error);
