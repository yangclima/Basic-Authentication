const express = require("express");
const authMiddleware = require("./auth");

const app = express();

app.use(authMiddleware);

app.get("/", (req, res) => {
  res.send("Hello, World!");
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
