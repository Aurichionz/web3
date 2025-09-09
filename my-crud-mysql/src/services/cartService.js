const cartRepository = require("../repositories/cartRepository");

class CartService {
  createItem(itemData) {
    if (!itemData.name || !itemData.price) {
      throw new Error("Nome e preço do produto são obrigatórios.");
    }

    const newItem = {
      ...itemData,
      quantity: itemData.quantity || 1,
    };

    return cartRepository.create(newItem);
  }

  getAllItems() {
    return cartRepository.findAll();
  }

  getItemById(id) {
    const item = cartRepository.findById(parseInt(id));
    if (!item) {
      throw new Error("Item não encontrado no carrinho.");
    }
    return item;
  }
  updateItem(id, itemData) {
    if (!itemData.name && !itemData.price && !itemData.quantity) {
      throw new Error("Pelo menos um campo deve ser informado para atualização.");
    }

    const updated = cartRepository.update(parseInt(id), itemData);
    if (!updated) {
      throw new Error("Item não encontrado para atualização.");
    }

    return updated;
  }
  deleteItem(id) {
    const deleted = cartRepository.delete(parseInt(id));
    if (!deleted) {
      throw new Error("Item não encontrado para exclusão.");
    }
    return { message: "Item removido do carrinho com sucesso." };
  }
}

module.exports = new CartService();