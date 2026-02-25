const express = require("express");

const {
  getAllPosts,
  getPostById,
} = require("../controllers/posts.controller");

const router = express.Router();

// GET all posts
router.get("/", getAllPosts);

// GET post by id
router.get("/:id", getPostById);

module.exports = router;