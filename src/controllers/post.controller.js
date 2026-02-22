const Post = require("../models/post.model");

exports.createPost = async (req, res, next) => {
  try {
    const { title, content } = req.body;

    if (!title || !content) {
      return res.status(400).json({ message: "All fields required" });
    }

    const post = await Post.create({
      title,
      content,
      author_id: req.user.userId,
      tenant_id: req.user.tenant_id
    });

    res.status(201).json(post);

  } catch (error) {
    next(error);
  }
};
exports.getPosts = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;

    const filter = {
      tenant_id: req.user.tenant_id,
      deleted_at: null
    };

    if (req.query.author_id) {
      filter.author_id = req.query.author_id;
    }

    const posts = await Post.find(filter)
      .skip((page - 1) * limit)
      .limit(limit)
      .sort({ created_at: -1 });

    res.json(posts);

  } catch (error) {
    next(error);
  }
};

exports.getPostById = async (req, res, next) => {
  try {
    const post = await Post.findOne({
      _id: req.params.id,
      tenant_id: req.user.tenant_id,
      deleted_at: null
    });

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    res.json(post);

  } catch (error) {
    next(error);
  }
};

exports.updatePost = async (req, res, next) => {
  try {
    const post = await Post.findOne({
      _id: req.params.id,
      tenant_id: req.user.tenant_id,
      deleted_at: null
    });

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    // MEMBER can edit only own post
    if (
      req.user.role === "MEMBER" &&
      post.author_id.toString() !== req.user.userId
    ) {
      return res.status(403).json({ message: "Forbidden" });
    }

    post.title = req.body.title || post.title;
    post.content = req.body.content || post.content;

    await post.save();

    res.json(post);

  } catch (error) {
    next(error);
  }
};

exports.deletePost = async (req, res, next) => {
  try {
    const post = await Post.findOne({
      _id: req.params.id,
      tenant_id: req.user.tenant_id,
      deleted_at: null
    });

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    post.deleted_at = new Date();
    await post.save();

    res.json({ message: "Post deleted successfully" });

  } catch (error) {
    next(error);
  }
};