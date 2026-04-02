import express from "express";

const app = express(); //created and express app

app.use(express.json());

//routes import
import userRouter from "./routes/user.route.js";

//routes declararion
app.use("/api/v1/user", userRouter);

export default app;
