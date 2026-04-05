import express from "express";

const app = express(); //created and express app

app.use(express.json());

//import
import userRouter from "./routes/user.route.js";
import postRouter from "./routes/post.route.js";

//routes declararion
app.use("/api/v1/user", userRouter);
app.use("/api/v1/posts", postRouter);

export default app;
