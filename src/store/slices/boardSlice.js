import { createSlice } from "@reduxjs/toolkit";

const boardSlice = createSlice({
  name: "board",
  initialState: { lists: [] },
  reducers: {
    addList: (state, { payload }) => {
      state.lists.push({
        id: Date.now().toString(),
        title: payload,
        cards: [],
      });
    },
    addCard: (state, { payload: { listId, text } }) => {
      state.lists
        .find((l) => l.id === listId)
        ?.cards.push({
          id: Date.now().toString(),
          text,
          description: "",
        });
    },
    updateCard: (state, { payload: { listId, cardId, updates } }) => {
      const list = state.lists.find((l) => l.id === listId);
      if (list) {
        const card = list.cards.find((c) => c.id === cardId);
        if (card) {
          Object.assign(card, updates);
        }
      }
    },
    deleteCard: (state, { payload: { listId, cardId } }) => {
      const list = state.lists.find((l) => l.id === listId);
      if (list) list.cards = list.cards.filter((c) => c.id !== cardId);
    },
    deleteList: (state, { payload }) => {
      state.lists = state.lists.filter((l) => l.id !== payload);
    },
    moveCard: (state, { payload: { sourceListId, destListId, cardId } }) => {
      const src = state.lists.find((l) => l.id === sourceListId);
      const dst = state.lists.find((l) => l.id === destListId);
      const index = src?.cards.findIndex((c) => c.id === cardId);
      if (src && dst && index !== undefined && index !== -1) {
        const [card] = src.cards.splice(index, 1);
        dst.cards.push(card);
      }
    },
    reorderLists: (state, { payload: { fromIndex, toIndex } }) => {
      const [removed] = state.lists.splice(fromIndex, 1);
      state.lists.splice(toIndex, 0, removed);
    },
  },
});

export const {
  addList,
  addCard,
  updateCard,
  deleteCard,
  deleteList,
  moveCard,
  reorderLists,
} = boardSlice.actions;

export default boardSlice.reducer;
