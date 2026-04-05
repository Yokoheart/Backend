import { Post } from "../models/post.model.js";

//Creating post
const createPost = async (req, res) => {
  try {
    const { name, description, age } = req.body;

    if (!name || !description || !age) {
      res.status(400).json({
        message: "All feilds are required!",
      });
    }

    const post = await Post.create({ name, description, age });

    //Accept Post
    res.status(201).json({
      message: "Post created successfully",
      post,
    });
  } catch (error) {
    res.status(500).json({
      message: "Internal server error",
    });
  }
};
export { createPost };
