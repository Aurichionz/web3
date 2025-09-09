let cart = [];
let currentId = 1;

class CartRepository {
  create(item) {
    const newItem = { id: currentId++, ...item };
    cart.push(newItem);
    return newItem;
  }

  findAll() {
    return cart;
  }

  findById(id) {
    return cart.find(item => item.id === id);
  }

  update(id, updatedItem) {
    const index = cart.findIndex(item => item.id === id);
    if (index !== -1) {
      cart[index] = { ...cart[index], ...updatedItem, id };
      return cart[index];
    }
    return null;
  }

  delete(id) {
    const initialLength = cart.length;
    cart = cart.filter(item => item.id !== id);
    return cart.length < initialLength; // true se deletou
  }
}

module.exports = new CartRepository();