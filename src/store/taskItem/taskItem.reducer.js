import { TASK_ACTION_TYPES } from './taskItem.types';

const INITIAL_STATE = {
  tasks: {
    quadrant1: [],
    quadrant2: [],
    quadrant3: [],
    quadrant4: []
  },
  isLoading: false,
  error: null,
};

export const TaskItemReducer = (state = INITIAL_STATE, action) => {
  const { type, payload } = action;

  switch (type) {
    case TASK_ACTION_TYPES.CREATE_TASK_START:
      return {
        ...state,
        isLoading: true,
        error: null,
      };

    case TASK_ACTION_TYPES.CREATE_TASK_SUCCESS:
      const { quadrant, task } = payload;
      const quadrantKey = `quadrant${quadrant}`;
      return {
        ...state,
        isLoading: false,
        tasks: {
          ...state.tasks,
          [quadrantKey]: [...state.tasks[quadrantKey], task]
        },
        error: null,
      };

    case TASK_ACTION_TYPES.CREATE_TASK_FAILED:
      return {
        ...state,
        isLoading: false,
        error: payload,
      };

    default:
      return state;
  }
};