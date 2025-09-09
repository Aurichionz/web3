
import styled from 'styled-components';

export const Header = styled.header`
  position: relative;
  background-color: white;
  color: rgb(14, 29, 97);
  padding: 1rem 1.5rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

export const Title = styled.h1`
  font-size: 1.5rem;
  margin: 0;
`;

export const Logo = styled.img`
  width: 50px;
  height: 50px;
  border-radius: 50%;
  margin-right: 10px;
  object-fit: cover;
`;

export const Nav = styled.nav` /*abre e fecha o menu sanduiche*/
  position: fixed;
  top: 0;
  right: ${({ open }) => (open ? '0' : '-100%')};
  height: 100vh;
  width: 280px;
  background: white;
  color: #333;
  padding: 2rem 1.5rem;
  box-shadow: -3px 0 6px rgba(0,0,0,0.2);
  display: flex;
  flex-direction: column;
  gap: 1rem;
  transition: right 0.3s ease;
  z-index: 1001;

  a {
    color: rgb(14, 29, 97);
    font-weight: 600;
    text-decoration: none;
    font-size: 1.1rem;
  }

  a:hover {
    color: rgb(135, 206, 250);
  }
`;

export const ContactInfo = styled.div`
  margin-top: 2rem;
  h4 {
    margin-bottom: 0.3rem;
    color: rgb(14, 29, 97);
  }
  p {
    margin: 0 0 0.5rem 0;
    font-size: 0.9rem;
  }
`;

export const Hamburger = styled.button`
  width: 30px;
  height: 24px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  background: none;
  border: none;
  cursor: pointer;
  padding: 0;
  z-index: 1100;

  &:focus {
    outline: 2px solid rgb(135, 206, 250);
  }
`;

export const Bar = styled.span`
  display: block;
  height: 3px;
  width: 100%;
  background-color: rgb(14, 29, 97);
  border-radius: 2px;
  transition: all 0.3s ease;
  transform-origin: center;

  &:nth-child(1) {
    transform: ${({ open }) => open ? 'rotate(45deg) translate(10px, 5px)' : 'none'};
  }

  &:nth-child(2) {
    opacity: ${({ open }) => open ? '0' : '1'};
  }

  &:nth-child(3) {
    transform: ${({ open }) => open ? 'rotate(-45deg) translate(10px, -10px)' : 'none'};
  }
`;

export const Overlay = styled.div` /*tela transparente que cobre o conteudo quando o menu esta aberto */
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.4);
  z-index: 1000;
`;

export const Main = styled.main`
  padding: 2rem;
  background-color: rgba(14, 29, 97, 1);
  min-height: 80vh;
`;

export const Footer = styled.footer`
  text-align: center;
  padding: 1rem;
  background-color: #f8f9fa;
  border-top: 1px solid #eee;
  font-size: 0.9rem;
  color: #555;
`;