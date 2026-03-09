import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slices/authSlice";
import boardReducer from "./slices/boardSlice";

const loadState = () => {
  try {
    const serializedState = localStorage.getItem("trello_board");
    if (serializedState === null) return undefined;
    return JSON.parse(serializedState);
  } catch (err) {
    return undefined;
  }
};

const saveState = (state) => {
  try {
    const serializedState = JSON.stringify(state);
    localStorage.setItem("trello_board", serializedState);
  } catch {}
};

export const store = configureStore({
  reducer: {
    auth: authReducer,
    board: boardReducer,
  },
  preloadedState: {
    board: loadState(),
  },
});

store.subscribe(() => {
  saveState(store.getState().board);
});
