const express = require("express");

const postsRoutes = require("./routes/posts.routes");

const app = express();

app.use(express.json());

// Routes
app.use("/api/v1/posts", postsRoutes);

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});