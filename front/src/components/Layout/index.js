import styled from 'styled-components';
import React, { useState } from 'react';
import { Outlet, Link } from 'react-router-dom';
import { FaInstagram } from 'react-icons/fa';
import {Header, Title, Logo, Nav, Hamburger, Overlay, Main, Footer, ContactInfo, Bar} from './style';

export default function Layout() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <Header>
        <Logo src="/image/logo.jpeg" alt="Logo da loja" />
        <Title>PAHDELICIAS</Title>

          <Nav open={menuOpen}>
        <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
        <Link to="/cart" onClick={() => setMenuOpen(false)}>Carrinho</Link>

        <a
            href="https://www.instagram.com/pahdelicias?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
            target="_blank"
            rel="pahdelicias"
            style={{
            display: 'flex',
            alignItems: 'center',
            color: '#202B5D',
            gap: '10px',
            textDecoration: 'none',
            padding: '10px 0'
            }}
        >
            <FaInstagram size={20} />
            <span>Instagram</span>
        </a>

        <ContactInfo>
            <h4>Contato</h4>
            <p>Email: pahdelicias@gmail.com</p>
            <p>Telefone: (47) 99242-2472</p>
            <h4>Localização</h4>
            <p>Silfredo Veiga, 10</p>
            <p>Jardim Araça - PR</p>
        </ContactInfo>
        </Nav>


        <Hamburger onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
          <Bar open={menuOpen} />
          <Bar open={menuOpen} />
          <Bar open={menuOpen} />
        </Hamburger>

        {menuOpen && <Overlay onClick={() => setMenuOpen(false)} />} {/* Overlay tela que cobre o conteudo quando o menu esta aberto */}
      </Header>

      <Main>
        <Outlet />
      </Main>

  <Footer>
    <p>© 2023 Pahdelicias - Todos os direitos reservados</p>
  </Footer>
  </>

  );
}