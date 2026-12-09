import { Router } from "express";
import { createPost } from "../controllers/post.controller.js";

//crate a new router instance
const router = Router();
//defin routes to handle post requests
router.route("/create").post(createPost);

export default router;