// store/slices/boardSlice.js
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  lists: [],
};

const boardSlice = createSlice({
  name: "board",
  initialState,
  reducers: {
    addList: (state, action) => {
      state.lists.push({ id: Date.now().toString(), title: action.payload, cards: [] });
    },
    addCard: (state, action) => {
      const { listId, text } = action.payload;
      const list = state.lists.find((l) => l.id === listId);
      if (list) list.cards.push({ id: Date.now().toString(), text });
    },
    deleteCard: (state, action) => {
      const { listId, cardId } = action.payload;
      const list = state.lists.find((l) => l.id === listId);
      if (list) list.cards = list.cards.filter((c) => c.id !== cardId);
    },
    deleteList: (state, action) => {
      const listId = action.payload;
      state.lists = state.lists.filter((l) => l.id !== listId);
    },
    moveCard: (state, action) => {
      const { sourceListId, destListId, cardId } = action.payload;
      const sourceList = state.lists.find((l) => l.id === sourceListId);
      const destList = state.lists.find((l) => l.id === destListId);
      if (!sourceList || !destList) return;
      const cardIndex = sourceList.cards.findIndex((c) => c.id === cardId);
      if (cardIndex === -1) return;
      const [movedCard] = sourceList.cards.splice(cardIndex, 1);
      destList.cards.push(movedCard);
    },
  },
});

export const { addList, addCard, deleteCard, deleteList, moveCard } = boardSlice.actions;
export default boardSlice.reducer;