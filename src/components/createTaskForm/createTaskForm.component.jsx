import { useSelector, useDispatch } from 'react-redux';
import { 
  selectFormData, 
  selectFormIsLoading, 
  selectFormError, 
  selectSelectedQuadrant 
} from '../../store/taskForm/taskForm.selection';

import { 
  updateFormField, 
  hideTaskForm, 
  resetForm 
} from '../../store/taskForm/taskForm.action';

import { createTaskFromForm } from '../../store/taskItem/taskItem.action';
import {
  TaskFormOverlay,
  TaskFormContainer,
  TaskFormTitle,
  TaskForm as StyledTaskForm,
  FormGroup,
  FormRow,
  FormLabel,
  FormInput,
  FormTextarea,
  FormSelect,
  ButtonGroup,
  SubmitButton,
  CancelButton,
  ErrorMessage
} from './createTaskForm.styled.components';

const TaskForm = ({ userId }) => {
  const dispatch = useDispatch();
  const formData = useSelector(selectFormData);
  const isLoading = useSelector(selectFormIsLoading);
  const error = useSelector(selectFormError);
  const selectedQuadrant = useSelector(selectSelectedQuadrant);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    dispatch(updateFormField({ [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(createTaskFromForm(userId, selectedQuadrant));
  };

  const handleCancel = () => {
    dispatch(resetForm());
    dispatch(hideTaskForm());
  };

  return (
    <TaskFormOverlay>
      <TaskFormContainer>
        <TaskFormTitle>Create New Task - Quadrant {selectedQuadrant}</TaskFormTitle>
        
        {error && <ErrorMessage>{error}</ErrorMessage>}
        
        <StyledTaskForm onSubmit={handleSubmit}>
          <FormGroup>
            <FormLabel htmlFor="title">Task Title *</FormLabel>
            <FormInput
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              required
              placeholder="Enter task title"
              disabled={isLoading}
            />
          </FormGroup>

          <FormGroup>
            <FormLabel htmlFor="description">Description</FormLabel>
            <FormTextarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              placeholder="Enter task description"
              rows="3"
              disabled={isLoading}
            />
          </FormGroup>

          <FormRow>
            <FormGroup>
              <FormLabel htmlFor="priority">Priority</FormLabel>
              <FormSelect 
                id="priority"
                name="priority" 
                value={formData.priority} 
                onChange={handleInputChange}
                disabled={isLoading}
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
                <option value="urgent">Urgent</option>
              </FormSelect>
            </FormGroup>

            <FormGroup>
              <FormLabel htmlFor="category">Category</FormLabel>
              <FormSelect 
                id="category"
                name="category" 
                value={formData.category} 
                onChange={handleInputChange}
                disabled={isLoading}
              >
                <option value="general">General</option>
                <option value="work">Work</option>
                <option value="personal">Personal</option>
                <option value="health">Health</option>
                <option value="finance">Finance</option>
                <option value="education">Education</option>
              </FormSelect>
            </FormGroup>
          </FormRow>

          <FormRow>
            <FormGroup>
              <FormLabel htmlFor="dueDate">Due Date</FormLabel>
              <FormInput
                type="date"
                id="dueDate"
                name="dueDate"
                value={formData.dueDate}
                onChange={handleInputChange}
                disabled={isLoading}
              />
            </FormGroup>

            <FormGroup>
              <FormLabel htmlFor="reminderDate">Reminder Date</FormLabel>
              <FormInput
                type="date"
                id="reminderDate"
                name="reminderDate"
                value={formData.reminderDate}
                onChange={handleInputChange}
                disabled={isLoading}
              />
            </FormGroup>
          </FormRow>

          <FormRow>
            <FormGroup>
              <FormLabel htmlFor="tags">Tags (comma separated)</FormLabel>
              <FormInput
                type="text"
                id="tags"
                name="tags"
                value={formData.tags}
                onChange={handleInputChange}
                placeholder="urgent, important, deadline"
                disabled={isLoading}
              />
            </FormGroup>

            <FormGroup>
              <FormLabel htmlFor="estimatedTime">Estimated Time (minutes)</FormLabel>
              <FormInput
                type="number"
                id="estimatedTime"
                name="estimatedTime"
                value={formData.estimatedTime || ''}
                onChange={handleInputChange}
                placeholder="60"
                min="1"
                disabled={isLoading}
              />
            </FormGroup>
          </FormRow>

          <ButtonGroup>
            <SubmitButton 
              type="submit" 
              disabled={isLoading || !formData.title?.trim()}
            >
              {isLoading ? 'Creating...' : 'Create Task'}
            </SubmitButton>
            <CancelButton 
              type="button" 
              onClick={handleCancel} 
              disabled={isLoading}
            >
              Cancel
            </CancelButton>
          </ButtonGroup>
        </StyledTaskForm>
      </TaskFormContainer>
    </TaskFormOverlay>
  );
};

export default TaskForm;