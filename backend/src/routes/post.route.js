import { Router } from "express";
import { createPost, getAllPosts, updatePost ,deletePost} from "../controllers/post.controller.js";

//crate a new router instance
const router = Router();
//defin routes to handle post requests
router.route("/create").post(createPost);
router.route("/getAllposts").get(getAllPosts);
router.route("/update/:id").patch(updatePost);
router.route("/delete/:id").delete(deletePost);
export default router;