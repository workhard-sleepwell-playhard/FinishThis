import styled from 'styled-components';

export const TaskItemContainer = styled.div`
  background: white;
  border-radius: 8px;
  padding: 12px;
  margin: 8px 0;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  border-left: 4px solid #007bff;
  transition: transform 0.2s ease, box-shadow 0.2s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
  }
`;

export const TaskItemTitle = styled.h4`
  margin: 0 0 8px 0;
  font-size: 16px;
  font-weight: 600;
  color: #333;
`;

export const TaskItemDescription = styled.p`
  margin: 0 0 8px 0;
  font-size: 14px;
  color: #666;
  line-height: 1.4;
`;

export const TaskItemPriority = styled.span`
  display: inline-block;
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
  text-transform: uppercase;
  background: ${props => {
    switch (props.priority) {
      case 'urgent': return '#ff4757';
      case 'high': return '#ff6b35';
      case 'medium': return '#ffa502';
      case 'low': return '#2ed573';
      default: return '#747d8c';
    }
  }};
  color: white;
`;

export const TaskItemDate = styled.span`
  display: block;
  margin-top: 8px;
  font-size: 12px;
  color: #888;
`;
