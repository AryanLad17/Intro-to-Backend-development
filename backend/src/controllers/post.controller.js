import { Post } from "../models/post.models.js";

//create a new post
const createPost = async (req, res) => {
    try {
        const { name, age, description } = req.body;
        if (!name || !age || !description) return res.status(400).json({ message: "All fields are required" });
        const post = await Post.create({ name, age, description });
        return res.status(201).json({ message: "Post created successfully", post });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Internal server error" });
    }
}
const getAllPosts = async (req, res) => {
    try {
        const getPosts = await Post.find();
        return res.status(200).json({ message: "Posts fetched successfully", getPosts });
    } catch (error) {
        //console.error(error);
        return res.status(500).json({ message: "Internal server error" });
    }
}
const updatePost = async (req, res) => {
    try {
        //basic validation to check if body is empty
        if (Object.keys(req.body).length === 0)
            return res.status(400).json({ message: "Request body is empty" });
        console.log("Post ID:", req.params.id);
        const post = await Post.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!post)
            return res.status(404).json({ message: "Post not found" });
        return res.status(200).json({ message: "Post is successfully updated", post });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Internal server error" });
    }
}
const deletePost = async (req, res) => {
    try {
        const post = await Post.findByIdAndDelete(req.params.id);
        if (!post)
            return res.status(404).json({ message: "Post not found" });
        return res.status(200).json({ message: "Post is successfully deleted", post });

    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Internal server error" });
    }
};
export { createPost, getAllPosts, updatePost, deletePost };