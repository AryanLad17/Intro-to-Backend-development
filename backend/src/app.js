import express from "express";
import userRoutes from "./routes/user.route.js";
import postRoutes from "./routes/post.route.js";


const app = express(); //creat express app
app.use(express.json()); //middleware to parse json data
//routes declaration
app.use("/api/v1/users", userRoutes);
//url:http://localhost:3030/api/v1/users/
app.use("/api/v1/posts", postRoutes);
//url:http://localhost:3030/api/v1/posts/

export default app;