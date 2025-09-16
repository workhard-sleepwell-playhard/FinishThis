import { combineReducers } from 'redux';
import { TaskItemReducer } from './taskItem/taskItem.reducer';
import { taskFormReducer } from './taskForm/taskForm.reducer';

export const rootReducer = combineReducers({
  taskItem: TaskItemReducer,
  taskForm: taskFormReducer,
});