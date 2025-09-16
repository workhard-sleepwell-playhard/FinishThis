import { useSelector, useDispatch } from 'react-redux';
import { 
  TaskContainer, 
  MatrixContainer, 
  QuardentOne, 
  QuardentTwo, 
  QuardentThree, 
  QuardentFour 
} from './task.styled.components';
import TaskForm from '../../components/createTaskForm/createTaskForm.component';
import TaskItem from '../../components/taskItem/taskItem.component';
import { showTaskForm } from '../../store/taskForm/taskForm.action';
import { selectIsFormVisible } from '../../store/taskForm/taskForm.selection';
import { selectAllTasks } from '../../store/taskItem/taskItem.selection';

 const Task = () => {
  const dispatch = useDispatch();
  const isFormVisible = useSelector(selectIsFormVisible);
  
  // Get all tasks from Redux store
  const allTasks = useSelector(selectAllTasks);
  
  // Replace with actual user ID from your auth state
  const userId = "user123";

  const handleQuadrantClick = (quadrantNumber) => {
    dispatch(showTaskForm(quadrantNumber));
  };

  const renderTasks = (quadrantKey) => {
    const tasks = allTasks[quadrantKey] || [];
    
    // If no tasks, just show the "Add Task" button
    if (tasks.length === 0) {
      return <span>+ Add Task</span>;
    }
    
    // If there are tasks, render them
    return (
      <div>
        {tasks.map((task) => {
          // Only render TaskItem if task exists and has required properties
          if (task && task.title) {
            return <TaskItem key={task.id || `temp-${Date.now()}`} task={task} />;
          }
          return null; // Skip invalid tasks
        })}
        <span style={{ cursor: 'pointer', color: '#007bff' }}>+ Add More</span>
      </div>
    );
  };

  return (
    <TaskContainer>
      <MatrixContainer>
        <QuardentOne onClick={() => handleQuadrantClick(1)}>
          {renderTasks('quadrant1')}
        </QuardentOne>
        <QuardentTwo onClick={() => handleQuadrantClick(2)}>
          {renderTasks('quadrant2')}
        </QuardentTwo>
        <QuardentThree onClick={() => handleQuadrantClick(3)}>
          {renderTasks('quadrant3')}
        </QuardentThree>
        <QuardentFour onClick={() => handleQuadrantClick(4)}>
          {renderTasks('quadrant4')}
        </QuardentFour>
      </MatrixContainer>

      {isFormVisible && <TaskForm userId={userId} />}
    </TaskContainer>
  );
};

// Add this line at the end
export default Task;