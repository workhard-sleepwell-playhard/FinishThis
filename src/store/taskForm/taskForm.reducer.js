import { TASK_FORM_ACTION_TYPES } from './taskForm.types';

const INITIAL_STATE = {
  isVisible: false,
  selectedQuadrant: null,
  formData: {
    title: '',
    description: '',
    priority: 'medium',
    category: 'general',
    dueDate: '',
    reminderDate: '',
    tags: '',
    estimatedTime: '',
  },
  isLoading: false,
  error: null,
};

export const taskFormReducer = (state = INITIAL_STATE, action) => {
  const { type, payload } = action;

  switch (type) {
    case TASK_FORM_ACTION_TYPES.SHOW_TASK_FORM:
      return {
        ...state,
        isVisible: true,
        selectedQuadrant: payload,
        error: null,
      };

    case TASK_FORM_ACTION_TYPES.HIDE_TASK_FORM:
      return {
        ...state,
        isVisible: false,
        selectedQuadrant: null,
        formData: INITIAL_STATE.formData, // Reset form when hiding
        error: null,
      };

    case TASK_FORM_ACTION_TYPES.UPDATE_FORM_FIELD:
      return {
        ...state,
        formData: {
          ...state.formData,
          ...payload,
        },
      };

    case TASK_FORM_ACTION_TYPES.RESET_FORM:
      return {
        ...state,
        formData: INITIAL_STATE.formData,
        error: null,
      };

    case TASK_FORM_ACTION_TYPES.SET_FORM_LOADING:
      return {
        ...state,
        isLoading: payload,
      };

    case TASK_FORM_ACTION_TYPES.SET_FORM_ERROR:
      return {
        ...state,
        error: payload,
        isLoading: false,
      };

    default:
      return state;
  }
};