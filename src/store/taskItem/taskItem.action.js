import { TASK_ACTION_TYPES } from "./taskItem.types";
import { createTaskDocument } from "../../utils/firebase/firebase.utils";
import { hideTaskForm, resetForm, setFormLoading, setFormError } from "../taskForm/taskForm.action";

export const createTaskStart = () => ({
  type: TASK_ACTION_TYPES.CREATE_TASK_START,
});

export const createTaskSuccess = (quadrant, task) => ({
  type: TASK_ACTION_TYPES.CREATE_TASK_SUCCESS,
  payload: { quadrant, task },
});

export const createTaskFailed = (error) => ({
  type: TASK_ACTION_TYPES.CREATE_TASK_FAILED,
  payload: error,
});

// Main Action - Create Task from Form Data
export const createTaskFromForm = (userId, quadrantNumber) => {
  return async (dispatch, getState) => {
    dispatch(setFormLoading(true));
    
    try {
      const { formData } = getState().taskForm;
      
      // Validate required fields
      if (!formData.title || !formData.title.trim()) {
        throw new Error('Task title is required');
      }

      // Structure the task data for Firebase
      const taskData = {
        title: formData.title.trim(),
        description: formData.description || "",
        quadrant: quadrantNumber,
        completed: false,
        priority: formData.priority || "medium",
        category: formData.category || "general",
        dueDate: formData.dueDate,
        reminderDate: formData.reminderDate,
        tags: Array.isArray(formData.tags) ? formData.tags : [],
        estimatedTime: formData.estimatedTime,
        status: "pending",
      };

      // Create task in Firebase
      const taskId = await createTaskDocument(userId, taskData);
      
      // Create complete task object for Redux
      const newTask = {
        id: taskId,
        ...taskData,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      // Update task state
      dispatch(createTaskSuccess(quadrantNumber, newTask));
      
      // Hide form and reset
      dispatch(hideTaskForm());
      dispatch(resetForm());
      
      return taskId;
      
    } catch (error) {
      dispatch(setFormError(error.message));
      throw error;
    }
  };
};