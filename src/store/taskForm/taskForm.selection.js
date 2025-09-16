import { createSelector } from 'reselect';

const selectTaskFormReducer = (state) => state.taskForm;

export const selectIsFormVisible = createSelector(
  [selectTaskFormReducer],
  (taskForm) => taskForm.isVisible
);

export const selectSelectedQuadrant = createSelector(
  [selectTaskFormReducer],
  (taskForm) => taskForm.selectedQuadrant
);

export const selectFormData = createSelector(
  [selectTaskFormReducer],
  (taskForm) => taskForm.formData
);

export const selectFormIsLoading = createSelector(
  [selectTaskFormReducer],
  (taskForm) => taskForm.isLoading
);

export const selectFormError = createSelector(
  [selectTaskFormReducer],
  (taskForm) => taskForm.error
);