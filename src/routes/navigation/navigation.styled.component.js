import styled from 'styled-components';

import {  NavLink as RouterNavLink } from 'react-router-dom';

export const NavContainer = styled.nav`
  background: #ffffff;
  box-shadow: 2px 0 8px rgba(0, 0, 0, 0.1);
  padding: 1rem 2rem;
  position: fixed;
  left: 0;
  top: 0;
  height: 100vh;
  width: 250px;
  z-index: 1000;
`;

export const NavContent = styled.div`
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
  padding-top: 2rem;
  padding-left: 1rem;
`;

export const Logo = styled.div`
  font-size: 1.5rem;
  font-weight: bold;
  color: #333;
  cursor: pointer;
  margin-bottom: 3rem;
  align-self: flex-start;
  
  &:hover {
    color: #007bff;
  }
`;

export const NavLinks = styled.ul`
  display: flex;
  flex-direction: column;
  list-style: none;
  margin: 0;
  padding: 0;
  gap: 1.5rem;
  width: 100%;
`;

export const NavLink = styled(RouterNavLink)`
  width: 100%;
  text-align: left;
  color: #666;
  font-weight: 500;
  transition: color 0.2s ease;
  display: block;
  padding: 0.75rem 1rem;
  border-radius: 5px;
  cursor: pointer;
 text-decoration: none;
  
  &:hover {
    color: rgb(32, 33, 34);
    background: #f8f9fa;
  }
  
  &.active {
    color: rgb(241, 247, 253);
    background: rgb(24, 25, 26);
  }
`;

export const NavButton = styled.button`
  background: rgb(34, 36, 37);
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 5px;
  cursor: pointer;
  font-weight: 500;
  transition: background-color 0.2s ease;
  margin-top: 2rem;
  width: 80%;
  align-self: flex-start;
  
  &:hover {
    background: #0056b3;
  }
`;
