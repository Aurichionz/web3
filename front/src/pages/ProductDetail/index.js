import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { products } from '../../data/products';
import {PageContainer, DetailContainer, ProductImage, InfoContainer, Title, Description, Price, ButtonContainer, AddButton, BackButton} from './style';

export default function ProductDetail() {
  const navigate = useNavigate();
  const { id } = useParams();
  const product = products.find(p => p.id === parseInt(id));

  if (!product) {
    return <div>Produto não encontrado</div>;
  }

  return (
    <PageContainer>
      <DetailContainer>
        <ProductImage src={product.image} alt={product.name} />
        <InfoContainer>
          <Title>{product.name}</Title>
          <Description>{product.description}</Description>
          <Price>Preço: R$ {product.price.toFixed(2)}</Price>
          <ButtonContainer>
            <AddButton onClick={() => navigate(`/cart`)}>ADICIONAR AO CARRINHO</AddButton>
            <BackButton onClick={() => navigate(-1)}>VOLTAR</BackButton>
          </ButtonContainer>
        </InfoContainer>
      </DetailContainer>
    </PageContainer>
  );
}
