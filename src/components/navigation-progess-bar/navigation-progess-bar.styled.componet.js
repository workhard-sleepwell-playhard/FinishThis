import styled from 'styled-components';


export const NavigationProgressBarContainer = styled.div`
  width: 100%;
  margin: 1rem 0;
`;

export const TitleContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.5rem;
  
  span:first-child {
    font-weight: 600;
    color: #666;
    font-size: 0.9rem;
  }
  
  span:last-child {
    font-weight: bold;
    font-size: 1rem;
  }
`;

export const ProgressBar = styled.div`
  width: 100%;
  height: 8px;
  background: #e9ecef;
  border-radius: 4px;
  overflow: hidden;
`;

export const ProgressCompleted = styled.div`
  height: 100%;
  border-radius: 4px;
  width: 65%;
`;