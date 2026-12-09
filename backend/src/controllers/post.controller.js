import { Post } from "../models/post.models.js";

//create a new post
const createPost = async (req, res) => {
    try {
        const { name, age, description } = req.body;
        if (!name || !age || !description) return res.status(400).json({ message: "All fields are required" });
        const post = await Post.create({ name, age, description });
        return res.status(201).json({ message: "Post created successfully", post });
    } catch (error) {
        //console.error(error);
        return res.status(500).json({ message: "Internal server error" });
    }
}
export { createPost };