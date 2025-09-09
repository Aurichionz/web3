import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Form, Input, Button, BackButton} from './style';

export default function CustomerData() {
  const [form, setForm] = useState({ name: '', phone: '', email: '' });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate('/Checkout');
  };

  return (
      <Form onSubmit={handleSubmit}>
         <h2>SEUS DADOS</h2>
         <h4>Por favor, preencha suas informações</h4>
        <Input
          type="text"
          name="name"
          placeholder="Nome completo"
          value={form.name}
          onChange={handleChange}
          required
        />
        <Input
          type="tel"
          name="phone"
          placeholder="Telefone"
          value={form.phone}
          onChange={handleChange}
          required
        />
        <Input
          type="email"
          name="email"
          placeholder="E-mail"
          value={form.email}
          onChange={handleChange}
          required
        />
        <Button type="submit">CONTINUAR</Button>
        <BackButton onClick={() => navigate(-1)}>VOLTAR</BackButton>
      </Form>
  );
}
