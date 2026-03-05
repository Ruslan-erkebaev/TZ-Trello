import { useState } from "react";
import styled from "styled-components";
import { useDispatch, useSelector } from "react-redux";
import {
  addCard,
  deleteCard,
  moveCard,
  deleteList,
} from "../store/slices/boardSlice";

const ColumnWrapper = styled.div`
  background-color: #ebecf0;
  border-radius: 3px;
  width: 272px;
  padding: 8px;
  display: flex;
  flex-direction: column;
  max-height: 100%;
  flex-shrink: 0;
`;

const Card = styled.div`
  background-color: white;
  border-radius: 3px;
  padding: 8px 12px;
  margin-bottom: 8px;
  box-shadow: 0 1px 0 rgba(9, 30, 66, 0.25);
  cursor: pointer;
  &:hover {
    background: #f4f5f7;
  }
`;

const AddCardButton = styled.button`
  text-align: left;
  background: none;
  border: none;
  padding: 8px;
  cursor: pointer;
  color: #5e6c84;
  border-radius: 3px;
  &:hover {
    background-color: rgba(9, 30, 66, 0.08);
    color: #172b4d;
  }
`;

const TextArea = styled.textarea`
  width: 100%;
  border: none;
  border-radius: 3px;
  padding: 8px;
  resize: none;
  box-shadow: 0 1px 0 rgba(9, 30, 66, 0.25);
  font-family: inherit;
  outline: none;
`;

export const Column = ({ list, onCardClick }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [text, setText] = useState("");
  const dispatch = useDispatch();
  const lists = useSelector((state) => state.board.lists);

  const handleAddCard = () => {
    if (text.trim()) {
      dispatch(addCard({ listId: list.id, text }));
      setText("");
      setIsEditing(false);
    }
  };

  // индекс текущего списка и id следующего списка для перемещения
  const currentIndex = lists.findIndex((l) => l.id === list.id);
  const nextListId =
    currentIndex < lists.length - 1 ? lists[currentIndex + 1].id : null;

  return (
    <ColumnWrapper>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h4 style={{ margin: "0 0 10px 5px", fontWeight: "bold" }}>
          {list.title}
        </h4>
        <button onClick={() => dispatch(deleteList(list.id))}>🗑️</button>
      </div>

      <div style={{ overflowY: "auto" }}>
        {list.cards.map((card) => (
          <Card key={card.id}>
            <div onClick={() => onCardClick(card)}>{card.text}</div>
            <div style={{ marginTop: "4px" }}>
              <button
                onClick={() =>
                  dispatch(deleteCard({ listId: list.id, cardId: card.id }))
                }
                style={{ marginRight: "4px" }}
              >
                ❌
              </button>
              {nextListId && (
                <button
                  onClick={() =>
                    dispatch(
                      moveCard({
                        sourceListId: list.id,
                        destListId: nextListId,
                        cardId: card.id,
                      }),
                    )
                  }
                >
                  ➡️
                </button>
              )}
              {currentIndex > 0 && (
                <button
                  onClick={() =>
                    dispatch(
                      moveCard({
                        sourceListId: list.id,
                        destListId: lists[currentIndex - 1].id,
                        cardId: card.id,
                      }),
                    )
                  }
                >
                  ⬅️
                </button>
              )}
            </div>
          </Card>
        ))}
      </div>

      {isEditing ? (
        <div>
          <TextArea
            autoFocus
            rows="3"
            placeholder="Введите заголовок для этой карточки..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <div
            style={{
              marginTop: "5px",
              display: "flex",
              alignItems: "center",
              gap: "5px",
            }}
          >
            <button
              onClick={handleAddCard}
              style={{
                background: "#5aac44",
                color: "white",
                border: "none",
                padding: "6px 12px",
                borderRadius: "3px",
                cursor: "pointer",
              }}
            >
              Добавить карточку
            </button>
            <button
              onClick={() => setIsEditing(false)}
              style={{
                background: "none",
                border: "none",
                fontSize: "20px",
                cursor: "pointer",
              }}
            >
              ✕
            </button>
          </div>
        </div>
      ) : (
        <AddCardButton onClick={() => setIsEditing(true)}>
          + Добавить карточку
        </AddCardButton>
      )}
    </ColumnWrapper>
  );
};
