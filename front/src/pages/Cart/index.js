import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {WhiteContainer, ItemsContainer, CartItem, Total, ButtonContainer, BackButton, Button,} from "./style";
import { CartAPI } from '../../services/CartAPI';

function Cart() {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    CartAPI.getItems()
      .then((res) => setCartItems(res.data))
      .catch((err) => console.error("Erro ao buscar carrinho:", err));
  }, []);

  const handleUpdateQuantity = (id, newQty) => {
    if (newQty < 1) return;
    CartAPI.updateItem(id, { quantity: newQty })
      .then((res) => {
        setCartItems((prev) =>
          prev.map((item) => (item.id === id ? res.data : item))
        );
      })
      .catch((err) => console.error("Erro ao atualizar item:", err));
  };

  const handleDelete = (id) => {
    CartAPI.deleteItem(id)
      .then(() => {
        setCartItems((prev) => prev.filter((item) => item.id !== id));
      })
      .catch((err) => console.error("Erro ao deletar item:", err));
  };

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <WhiteContainer>
      <h2>SEU CARRINHO</h2>
      <ItemsContainer>
        {cartItems.map((item) => (
          <CartItem key={item.id}>
            {item.quantity}x {item.name} - R${item.price.toFixed(2)}
            <div>
              <button onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}>+</button>
              <button onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}>-</button>
              <button onClick={() => handleDelete(item.id)}>Remover</button>
            </div>
          </CartItem>
        ))}
      </ItemsContainer>
      <Total>Total: R${total.toFixed(2)}</Total>
      <ButtonContainer>
        <BackButton onClick={() => navigate(-1)}>VOLTAR</BackButton>
        <Button onClick={() => navigate("/customerdata")}>CONTINUAR</Button>
      </ButtonContainer>
    </WhiteContainer>
  );
}

export default Cart;
