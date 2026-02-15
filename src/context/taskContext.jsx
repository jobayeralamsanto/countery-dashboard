/* eslint-disable react/prop-types */
import { createContext, useReducer } from "react";
import taskReducer from "../reduser/taskReducer";
import defaultTask from "../data/DefaultTask";

const initialState = {
  taskToUpdate: {},
  showModal: false,
  defaultData: defaultTask,
  tasks: defaultTask,
  searchTasks: [],
  searchItem: "",
};

export const TaskContext = createContext();

const TaskProvider = ({ children }) => {
  const [state, dispatch] = useReducer(taskReducer, initialState);

  const modalOnOFf = () => {
    dispatch({ type: "MODAT_ON_OFF" });
  };

  const searchTesk = (text) => {
    dispatch({ type: "SEARCH_TASK", payload: text });
  };

  const addToFevorite = (id) => {
    dispatch({ type: "ADD_TO_FAVORITE", payload: id });
  };

  const addTask = (data) => {
    dispatch({ type: "ADD_TASK", payload: data });
  };

  const editTask = (data) => {
    dispatch({ type: "EDIT_TASK", payload: data });
  };

  const updateTask = (data) => {
    dispatch({ type: "UPDATE_TASK", payload: data });
  };

  const deleteTask = (id) => {
    dispatch({ type: "DELETE_TASK", payload: id });
  };

  const deleteTasks = () => {
    dispatch({ type: "DELETE_TASKS" });
  };

  return <TaskContext.Provider value={{ ...state, editTask, deleteTask, deleteTasks, addTask, modalOnOFf, updateTask, addToFevorite, searchTesk }}>{children}</TaskContext.Provider>;
};

export default TaskProvider;
