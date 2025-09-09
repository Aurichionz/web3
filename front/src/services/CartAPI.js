import axios from "axios";

const API_URL = "http://localhost:3000/api/cart";

export const CartAPI = {
  getItems: () => axios.get(API_URL),
  addItem: (item) => axios.post(API_URL, item),
  updateItem: (id, item) => axios.put(`${API_URL}/${id}`, item),
  deleteItem: (id) => axios.delete(`${API_URL}/${id}`)
};
