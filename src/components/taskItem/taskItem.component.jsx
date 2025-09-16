import React from 'react';
import {
  TaskItemContainer,
  TaskItemTitle,
  TaskItemDescription,
  TaskItemPriority,
  TaskItemDate
} from './taskItem.styled.components';

const TaskItem = ({ task }) => {
  // Safety check - if no task or no title, don't render
  if (!task || !task.title) {
    return null;
  }

  return (
    <TaskItemContainer>
      <TaskItemTitle>{task.title}</TaskItemTitle>
      {task.description && (
        <TaskItemDescription>{task.description}</TaskItemDescription>
      )}
      <TaskItemPriority priority={task.priority || 'medium'}>
        {task.priority || 'medium'}
      </TaskItemPriority>
      {task.dueDate && (
        <TaskItemDate>
          Due: {new Date(task.dueDate).toLocaleDateString()}
        </TaskItemDate>
      )}
    </TaskItemContainer>
  );
};

export default TaskItem;