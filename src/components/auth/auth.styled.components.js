import styled from 'styled-components';

export const AuthWrapper = styled.div`
  position: absolute;
  top: 0;
  left: 250px;  // Account for navigation width
  right: 0;
  bottom: 0;
  background: #ffffff;
  padding: 2rem;
  overflow-y: auto;
  width: calc(100vw - 250px);
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
`;

export const AuthContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  width: 100%;
  max-width: 400px;
`;

export const ToggleButton = styled.button`
  background: transparent;
  border: none;
  color: #007bff;
  cursor: pointer;
  font-size: 0.9rem;
  text-decoration: underline;
  padding: 0.5rem;
  transition: color 0.2s ease;
  
  &:hover {
    color: #0056b3;
  }
  
  &:focus {
    outline: none;
    color: #0056b3;
  }
`;
