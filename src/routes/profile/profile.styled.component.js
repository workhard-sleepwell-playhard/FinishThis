import styled from 'styled-components';

export const ProfileContainer = styled.div`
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