import styled from 'styled-components';

export const Form = styled.form`
  background-color: white;
  padding: 30px;
  border-radius: 10px;
  box-shadow: 0 4px 10px rgba(0,0,0,0.1);
  display: flex;
  flex-direction: column;
  gap: 10px;
  width: 100%;
  max-width: 500px;
  margin: 61px auto;
  text-align: center;

  h2 {
    color: rgb(32, 43, 93);
  }

  h4 {
    color: rgb(32, 43, 93);
  }
`;


export const Input = styled.input`
  padding: 12px 15px;
  border: 1px solid #ccc;
  border-radius: 6px;
  font-size: 1rem;
`;

export const Button = styled.button`
  padding: 12px;
  background-color: rgb(14, 29, 97);
  color: white;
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
  font-size: 1rem;
  border: none;
  border-radius: 6px;
  cursor: pointer;

  &:hover {
    background-color: rgb(32, 43, 93);
  }
`;