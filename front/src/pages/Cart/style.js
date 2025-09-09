import styled from 'styled-components';

export const WhiteContainer = styled.div`
  background-color: white;
  border-radius: 10px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  padding: 30px;
  width: 100%;
  max-width: 500px;
  margin: 61px auto;
  text-align: center;

  h2 {
    color: rgb(32, 43, 93);
    text-align: center;
    margin-bottom: 20px;
  }
`;

export const ItemsContainer = styled.div`
  margin: 20px 0;
`;

export const CartItem = styled.div`
  display: flex;
  justify-content: space-between;
  margin: 10px 0;
  background-color: rgb(32, 43, 93);
  color: white;
  padding: 15px 10px;
  border-bottom: 1px solid;
  font-size: 1rem;
`;

export const Total = styled.div`
  font-size: 1.2rem;
  text-align: right;
  margin: 20px 0;
  padding-top: 15px;
  border-top: 1px solid #000;
  font-weight: bold;
  color: rgb(32, 43, 93);
`;

export const ButtonContainer = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: 30px;
`;

export const BackButton = styled.button`
  background-color: rgb(32, 43, 93);
  color: white;
  border: none;
  padding: 0.75rem 1.8rem;
  border-radius: 6px;
  cursor: pointer;
  flex: 1;
  font-size: 1rem;
  transition: background-color 0.3s;

  &:hover {
    background-color: rgb(20, 30, 70);
  }
`;

export const Button = styled.button`
  padding: 0.75rem 1.8rem;
  background-color: rgb(32, 43, 93);
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  flex: 1;
  font-size: 1rem;
  transition: background-color 0.3s;

  &:hover {
    background-color: rgb(20, 30, 70);
  }
`;
