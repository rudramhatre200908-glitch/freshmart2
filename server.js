const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.static(__dirname));

app.get("/api", (req, res) => {
  res.json({
    message: "FreshMart backend is working!"
  });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});