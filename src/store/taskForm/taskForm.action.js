import { TASK_FORM_ACTION_TYPES } from './taskForm.types';

export const showTaskForm = (quadrantNumber) => ({
  type: TASK_FORM_ACTION_TYPES.SHOW_TASK_FORM,
  payload: quadrantNumber,
});

export const hideTaskForm = () => ({
  type: TASK_FORM_ACTION_TYPES.HIDE_TASK_FORM,
});

export const updateFormField = (fieldData) => ({
  type: TASK_FORM_ACTION_TYPES.UPDATE_FORM_FIELD,
  payload: processFormInput(fieldData),
});

export const resetForm = () => ({
  type: TASK_FORM_ACTION_TYPES.RESET_FORM,
});

export const setFormLoading = (isLoading) => ({
  type: TASK_FORM_ACTION_TYPES.SET_FORM_LOADING,
  payload: isLoading,
});

export const setFormError = (error) => ({
  type: TASK_FORM_ACTION_TYPES.SET_FORM_ERROR,
  payload: error,
});

// Helper function to process form input
const processFormInput = (inputData) => {
  const processedData = {};
  
  Object.keys(inputData).forEach(key => {
    let value = inputData[key];
    
    // Process different field types
    if (key === 'tags') {
      value = typeof value === 'string' 
        ? value.split(',').map(tag => tag.trim()).filter(tag => tag)
        : value;
    } else if (key === 'estimatedTime') {
      value = value ? parseInt(value) : null;
    } else if (key === 'dueDate' || key === 'reminderDate') {
      value = value ? new Date(value) : null;
    }
    
    processedData[key] = value;
  });
  
  return processedData;
};