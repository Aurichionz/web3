const express = require("express");
const router = express.Router();

const cartController = require("../controllers/cartController");

router.post("/", (req, res) => cartController.createItem(req, res));
router.get("/", (req, res) => cartController.getAllItems(req, res));
router.get("/:id", (req, res) => cartController.getItemById(req, res));
router.put("/:id", (req, res) => cartController.updateItem(req, res));
router.delete("/:id", (req, res) => cartController.deleteItem(req, res));

module.exports = router;
