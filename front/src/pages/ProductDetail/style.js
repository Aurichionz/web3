import styled from 'styled-components';

export const PageContainer = styled.div`
  padding: 30px;
  width: 100%;
  max-width: 500px;
  margin: 61px auto;
  display: flex;
  justify-content: center;
  align-items: center;
`;

export const DetailContainer = styled.div`
  background: white;
  border-radius: 10px;
  box-shadow: 0 4px 10px rgba(0,0,0,0.1);
  display: flex;
  gap: 1.5rem;
  align-items: flex-start;
  padding: 1.5rem;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: center;
    padding: 1rem;
  }
`;

export const ProductImage = styled.img`
  width: 280px;
  height: 280px;
  object-fit: cover;
  border-radius: 8px;
  box-shadow: 0 0 10px rgba(135, 206, 250, 0.6);

  @media (max-width: 768px) {
    width: 100%;
    height: auto;
  }
`;

export const InfoContainer = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
`;

export const Title = styled.h2`
  margin-bottom: 1rem;
  color: rgb(14, 29, 97);
  font-weight: bold;
`;

export const Description = styled.p`
  font-size: 1.1rem;
  color: #555;
  margin-bottom: 1.5rem;
`;

export const Price = styled.h3`
  color: rgb(14, 29, 97);
  margin-bottom: 2rem;
`;

export const ButtonContainer = styled.div`
  display: flex;
  gap: 1rem;
`;

export const AddButton = styled.button`
  padding: 12px;
  background-color: rgb(14, 29, 97);
  color: white;
  white-space: nowrap;
  font-size: 1rem;
  border: none;
  border-radius: 6px;
  cursor: pointer;

  &:hover {
    background-color: rgb(32, 43, 93);
  }
`;

export const BackButton = styled.button`
  padding: 12px;
  background-color: rgb(14, 29, 97);
  color: white;
  white-space: nowrap;
  font-size: 1rem;
  border: none;
  border-radius: 6px;
  cursor: pointer;

  &:hover {
    background-color: rgb(32, 43, 93);
  }
`;
