import React from 'react';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';
import { products } from '../data/products';
import { CartAPI } from '../services/CartAPI';

export default function Home() {
  const navigate = useNavigate();

  return (
    <Container>
      {products.map(product => (
        <Card key={product.id}>
          <ProductImage src={product.image} alt={product.name} />
            <ProductTitle>{product.name}</ProductTitle>
          <ProductPrice>R$ {product.price.toFixed(2)}</ProductPrice>
        <ButtonGroup>
          <Button onClick={() => navigate(`/product/${product.id}`)}>Detalhar</Button>
          <Button
            onClick={() =>
              CartAPI.addItem({ id: product.id, name: product.name, price: product.price, quantity: 1 })
                .then(() => alert("Produto adicionado ao carrinho!"))
                .catch((err) => console.error("Erro ao adicionar:", err))
            }
          >
            Comprar
          </Button>
        </ButtonGroup>
        </Card>
      ))}
    </Container>
  );
}

const ButtonGroup = styled.div`
  display: flex;
  justify-content: center;
  gap: 10px;
  margin-top: 1rem;
`;

export const Container = styled.div`
  max-width: 900px;
  margin: 0 auto;
  padding: 1rem 15px;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
  box-sizing: border-box;

  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`;


export const Card = styled.div`
  background: white;
  border-radius: 8px;
  padding: 0.75rem;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  text-align: center;
  width: 250px;
  margin: 8px;
  font-size: 0.85rem;
`;

export const ProductImage = styled.img`
  width: 100%;
  height: 200px;
  object-fit: cover;
  border-radius: 6px;
  margin-bottom: 0.8rem;
  box-shadow: 0 0 10px rgba(135, 206, 250, 0.6);
`;


const ProductPrice = styled.p`
  font-size: 1.4rem;
  color: #333;
`;

const ProductTitle = styled.h3`
  font-size: 1.4rem;
  color: rgb(14, 29, 97);
  font-weight: bold;
  text-align: center;
  margin-top: 10px;
  margin-bottom: 10px;
`;

export const Button = styled.button`
  padding: 0.4rem 1rem;
  font-size: 0.85rem;
  border-radius: 5px;
  border: none;
  cursor: pointer;
  background-color: rgb(14, 29, 97);
  color: white;
  gap: 10px;
  justify-content: center;

  &:hover {
    background-color: rgb(32, 43, 93);
  }
`;

