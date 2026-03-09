import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useSortable, SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { useDroppable } from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";
import styled, { keyframes } from "styled-components";
import { addCard, deleteCard, moveCard, deleteList } from "../store/slices/boardSlice";

const SortableCard = ({ card, listId, currentIndex, lists, dispatch, onCardClick }) => {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: card.id,
    data: { type: "card", cardId: card.id, listId },
  });

  const style = { transform: CSS.Transform.toString(transform), transition };
  const nextListId = lists[currentIndex + 1]?.id;

  return (
    <CardWrapper ref={setNodeRef} style={style} $isDragging={isDragging}>
      <CardText onClick={() => onCardClick(card)} {...listeners} {...attributes}>
        {card.text}
      </CardText>
      <CardActions>
        <DeleteBtn onClick={() => dispatch(deleteCard({ listId, cardId: card.id }))}>✕</DeleteBtn>
        {currentIndex > 0 && (
          <GlassBtn onClick={() => dispatch(moveCard({ sourceListId: listId, destListId: lists[currentIndex - 1].id, cardId: card.id }))}>
            ←
          </GlassBtn>
        )}
        {nextListId && (
          <GlassBtn onClick={() => dispatch(moveCard({ sourceListId: listId, destListId: nextListId, cardId: card.id }))}>
            →
          </GlassBtn>
        )}
      </CardActions>
    </CardWrapper>
  );
};

export const Column = ({ list, onCardClick }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [text, setText] = useState("");
  const dispatch = useDispatch();
  const lists = useSelector((state) => state.board.lists);
  const currentIndex = lists.findIndex((l) => l.id === list.id);

  const { setNodeRef: setDropRef, isOver } = useDroppable({ id: `col-${list.id}` });
  const { setNodeRef: setColRef, transform, transition, isDragging, listeners, attributes } = useSortable({
    id: `list-${list.id}`,
    data: { type: "list", listId: list.id },
  });

  const handleAddCard = () => {
    if (!text.trim()) return;
    dispatch(addCard({ listId: list.id, text }));
    setText("");
    setIsEditing(false);
  };

  return (
    <div ref={setColRef} style={{ transform: CSS.Transform.toString(transform), transition }}>
      <ColumnWrapper $over={isOver} $isDragging={isDragging}>
        <HeaderRow>
          <DragHandle {...listeners} {...attributes}>
            <DragDots>⠿</DragDots>
            <ColumnTitle>{list.title}</ColumnTitle>
          </DragHandle>
          <DeleteListBtn onClick={() => dispatch(deleteList(list.id))}>🗑️</DeleteListBtn>
        </HeaderRow>

        <SortableContext items={list.cards.map((c) => c.id)} strategy={verticalListSortingStrategy}>
          <CardsList ref={setDropRef}>
            {list.cards.map((card) => (
              <SortableCard 
                key={card.id} 
                card={card} 
                listId={list.id} 
                currentIndex={currentIndex} 
                lists={lists} 
                dispatch={dispatch} 
                onCardClick={onCardClick} 
              />
            ))}
          </CardsList>
        </SortableContext>

        {isEditing ? (
          <EditBox>
            <TextArea
              autoFocus
              placeholder="Введите текст..."
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); handleAddCard(); }
                if (e.key === "Escape") setIsEditing(false);
              }}
            />
            <ControlRow>
              <SubmitBtn onClick={handleAddCard}>Добавить</SubmitBtn>
              <CloseSmall onClick={() => setIsEditing(false)}>✕</CloseSmall>
            </ControlRow>
          </EditBox>
        ) : (
          <AddCardButton onClick={() => setIsEditing(true)}>+ Добавить карточку</AddCardButton>
        )}
      </ColumnWrapper>
    </div>
  );
};


const popIn = keyframes`
  from { opacity: 0; transform: scale(0.96) translateY(10px); }
  to { opacity: 1; transform: scale(1) translateY(0); }
`;

const ColumnWrapper = styled.div`
  background: ${p => p.$over ? "rgba(255,255,255,0.2)" : "rgba(255,255,255,0.12)"};
  backdrop-filter: blur(24px) saturate(180%);
  border: 1px solid rgba(255, 255, 255, 0.25);
  border-radius: 22px;
  width: 272px;
  padding: 12px;
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  animation: ${popIn} 0.3s ease both;
  opacity: ${p => p.$isDragging ? 0.4 : 1};
`;

const HeaderRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
`;

const DragHandle = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: grab;
  flex: 1;
`;

const DragDots = styled.span`
  color: rgba(255, 255, 255, 0.4);
  font-size: 18px;
`;

const ColumnTitle = styled.h3`
  margin: 0;
  font-size: 14px;
  font-weight: 700;
  color: white;
`;

const DeleteListBtn = styled.button`
  background: transparent;
  border: none;
  cursor: pointer;
  font-size: 14px;
  opacity: 0.6;
  transition: opacity 0.2s;
  &:hover { opacity: 1; }
`;

const CardsList = styled.div`
  min-height: 20px;
`;

const CardWrapper = styled.div`
  background: rgba(255, 255, 255, 0.15);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 14px;
  padding: 10px;
  margin-bottom: 8px;
  opacity: ${p => p.$isDragging ? 0.3 : 1};
`;

const CardText = styled.div`
  color: white;
  font-size: 14px;
  cursor: pointer;
`;

const CardActions = styled.div`
  display: flex;
  gap: 6px;
  margin-top: 8px;
`;

const DeleteBtn = styled.button`
  background: rgba(255, 255, 255, 0.1);
  border: none;
  border-radius: 6px;
  color: white;
  cursor: pointer;
  padding: 2px 6px;
`;

const GlassBtn = styled.button`
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 6px;
  color: white;
  font-size: 10px;
  padding: 2px 8px;
  cursor: pointer;
`;

const AddCardButton = styled.button`
  background: transparent;
  border: none;
  color: rgba(255, 255, 255, 0.7);
  padding: 10px;
  text-align: left;
  cursor: pointer;
  border-radius: 10px;
  &:hover { background: rgba(255, 255, 255, 0.05); color: white; }
`;

const EditBox = styled.div`
  background: rgba(255, 255, 255, 0.1);
  padding: 8px;
  border-radius: 12px;
`;

const TextArea = styled.textarea`
  width: 100%;
  background: transparent;
  border: none;
  color: white;
  resize: none;
  outline: none;
`;

const ControlRow = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 8px;
`;

const SubmitBtn = styled.button`
  background: rgba(90, 172, 68, 0.8);
  border: none;
  border-radius: 8px;
  color: white;
  padding: 6px 12px;
  cursor: pointer;
`;

const CloseSmall = styled.button`
  background: transparent;
  border: none;
  color: white;
  font-size: 18px;
  cursor: pointer;
`;