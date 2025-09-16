import styled from 'styled-components';

export const TaskContainer = styled.div`
  position: absolute;
  top: 0;
  left: 320px;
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

export const MatrixContainer = styled.div`
  width: 80%;
  height: 90%;
  background: #f8f9fa;
  border: 1px solid #e9ecef;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  position: relative;
`;

export const QuardentOne = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 50%;
  height: 50%;
  background: #ffffff;
  border: 1px solid #e9ecef;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.2rem;
  font-weight: 500;
  color: #333;
  border-top-left-radius: 8px;
  transition: background-color 0.8s ease;
  
  &:hover {
    background: rgba(255, 51, 0, 0.1);
    cursor: pointer;
  }
`;

export const QuardentTwo = styled.div`
  position: absolute;
  top: 0;
  right: 0;
  width: 50%;
  height: 50%;
  background: #ffffff;
  border: 1px solid #e9ecef;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.2rem;
  font-weight: 500;
  color: #333;
  border-top-right-radius: 8px;
  transition: background-color 0.8s ease;
  
  &:hover {
    background: rgba(240, 173, 30, 0.1);
    cursor: pointer;
  }
`;

export const QuardentThree = styled.div`
  position: absolute;
  bottom: 0;
  left: 0;
  width: 50%;
  height: 50%;
  background: #ffffff;
  border: 1px solid #e9ecef;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.2rem;
  font-weight: 500;
  color: #333;
  border-bottom-left-radius: 8px;
  transition: background-color 0.8s ease;
  
  &:hover {
    background: rgba(23, 197, 241, 0.1);
    cursor: pointer;
  }
`;

export const QuardentFour = styled.div`
  position: absolute;
  bottom: 0;
  right: 0;
  width: 50%;
  height: 50%;
  background: #ffffff;
  border: 1px solid #e9ecef;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.2rem;
  font-weight: 500;
  color: #333;
  border-bottom-right-radius: 8px;
  transition: background-color 0.8s ease;
  
  &:hover {
    background: rgba(37, 253, 17, 0.1);
    cursor: pointer;
  }
`;