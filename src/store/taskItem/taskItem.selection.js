import { createSelector } from 'reselect';

const selectTaskItemReducer = (state) => state.taskItem;

export const selectAllTasks = createSelector(
  [selectTaskItemReducer],
  (taskItem) => taskItem.tasks
);

export const selectTaskIsLoading = createSelector(
  [selectTaskItemReducer],
  (taskItem) => taskItem.isLoading
);

export const selectTaskError = createSelector(
  [selectTaskItemReducer],
  (taskItem) => taskItem.error
);

export const selectQuadrantTasks = (quadrantNumber) => createSelector(
  [selectAllTasks],
  (tasks) => tasks[`quadrant${quadrantNumber}`]
);