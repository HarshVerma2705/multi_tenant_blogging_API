
const express = require("express");
const router = express.Router();

const postController = require("../controllers/post.controller");
const authMiddleware = require("../middleware/auth.middleware");
const rbacMiddleware = require("../middleware/rbac.middleware");

router.post("/", authMiddleware, postController.createPost);


router.get("/", authMiddleware, postController.getPosts);


router.get("/:id", authMiddleware, postController.getPostById);


router.put("/:id", authMiddleware, postController.updatePost);


router.delete(
  "/:id",
  authMiddleware,
  rbacMiddleware("ADMIN"),
  postController.deletePost
);

module.exports = router;