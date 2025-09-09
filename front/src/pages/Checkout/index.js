import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Form, Input, Button, BackButton } from './style';

export default function Checkout() {
  const [form, setForm] = useState({ cep: '', endereco: '', numero: '' });
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Compra finalizada com sucesso!');
    navigate('/');
  };

  return (
    <Form onSubmit={handleSubmit}>
      <h2>FINALIZAÇÃO DE DADOS</h2>

      <Input
        type="text"
        name="cep"
        placeholder="Cep"
        value={form.cep}
        onChange={handleChange}
        required
      />

      <Input
        type="text"
        name="endereco"
        placeholder="Endereço"
        value={form.endereco}
        onChange={handleChange}
        required
      />

      <Input
        type="text"
        name="numero"
        placeholder="Número"
        value={form.numero}
        onChange={handleChange}
        required
      />

      <select
        name="pagamento"
        style={{
          padding: '12px 15px',
          border: '1px solid #ccc',
          borderRadius: '6px',
          fontSize: '1rem'
        }}
        required
      >
        <option value="">Forma de pagamento</option>
        <option value="cartao">Cartão</option>
        <option value="boleto">Boleto</option>
        <option value="pix">Pix</option>
      </select>

      <Button type="submit">FINALIZAR COMPRA</Button>
      <BackButton type="button" onClick={() => navigate(-1)}>VOLTAR</BackButton>
    </Form>
  );
}
