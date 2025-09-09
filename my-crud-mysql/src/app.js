const express = require("express");
const cartRoutes = require('./routes/cartRoutes');

const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/cart", cartRoutes);

app.get("/", (req, res) => {
  res.send("API do carrinho está funcionando!");
});

module.exports = app;
