// Sample Data
const posts = [
  { id: "1", title: "First Post", content: "Hello World" },
  { id: "2", title: "Second Post", content: "Learning Express" },
];

// Get All Posts
const getAllPosts = (req, res) => {
  res.status(200).json({
    success: true,
    data: posts,
  });
};

// Get Post By ID
const getPostById = (req, res) => {
  const { id } = req.params;

  const post = posts.find((p) => p.id === id);

  if (!post) {
    return res.status(404).json({
      success: false,
      message: "Post not found",
    });
  }

  res.status(200).json({
    success: true,
    data: post,
  });
};

module.exports = {
  getAllPosts,
  getPostById,
};