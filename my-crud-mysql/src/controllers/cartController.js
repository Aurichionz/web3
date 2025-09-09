const cartService = require('../services/cartService')

class CartController {
  async createItem(req, res) {
    try {
      const newItem = cartService.createItem(req.body);
      res.status(201).json(newItem);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  async getAllItems(req, res) {
    try {
      const items = cartService.getAllItems();
      res.status(200).json(items);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async getItemById(req, res) {
    try {
      const item = cartService.getItemById(req.params.id);
      res.status(200).json(item);
    } catch (error) {
      res.status(404).json({ error: error.message });
    }
  }

  async updateItem(req, res) {
    try {
      const updated = cartService.updateItem(req.params.id, req.body);
      res.status(200).json(updated);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  async deleteItem(req, res) {
    try {
      const result = cartService.deleteItem(req.params.id);
      res.status(200).json(result);
    } catch (error) {
      res.status(404).json({ error: error.message });
    }
  }
}

module.exports = new CartController();
