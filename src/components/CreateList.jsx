import { useState } from "react";
import { useDispatch } from "react-redux";
import styled, { keyframes } from "styled-components";
import { addList } from "../store/slices/boardSlice";

export const CreateList = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState("");
  const dispatch = useDispatch();

  const handleAdd = () => {
    if (!title.trim()) return;
    dispatch(addList(title));
    setTitle("");
    setIsEditing(false);
  };

  return (
    <CreateWrapper $isEditing={isEditing} onClick={() => !isEditing && setIsEditing(true)}>
      {!isEditing ? (
        <PlaceholderText>+ Добавить список</PlaceholderText>
      ) : (
        <>
          <Input
            autoFocus
            placeholder="Заголовок списка..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onKeyDown={(e) => (e.key === "Enter" ? handleAdd() : e.key === "Escape" && setIsEditing(false))}
          />
          <ActionRow>
            <AddBtn onClick={handleAdd}>Добавить список</AddBtn>
            <CancelBtn onClick={() => setIsEditing(false)}>✕</CancelBtn>
          </ActionRow>
        </>
      )}
    </CreateWrapper>
  );
};

const fadeSlide = keyframes`
  from { opacity: 0; transform: translateY(-6px); }
  to { opacity: 1; transform: translateY(0); }
`;

const CreateWrapper = styled.div`
  background: ${p => p.$isEditing ? "rgba(255, 255, 255, 0.14)" : "rgba(255, 255, 255, 0.12)"};
  backdrop-filter: blur(24px);
  border: 1px solid rgba(255, 255, 255, 0.25);
  border-radius: 22px;
  width: 272px;
  padding: 10px;
  flex-shrink: 0;
  cursor: ${p => p.$isEditing ? "default" : "pointer"};
  transition: all 0.2s ease;
  &:hover { background: rgba(255, 255, 255, 0.2); }
`;

const PlaceholderText = styled.span`
  color: rgba(255, 255, 255, 0.85);
  font-weight: 600;
  font-size: 14px;
  padding-left: 4px;
`;

const Input = styled.input`
  width: 100%;
  background: rgba(255, 255, 255, 0.15);
  border: 1px solid rgba(255, 255, 255, 0.35);
  border-radius: 14px;
  padding: 9px 12px;
  color: white;
  outline: none;
  animation: ${fadeSlide} 0.2s ease both;
`;

const ActionRow = styled.div`
  margin-top: 8px;
  display: flex;
  gap: 8px;
  align-items: center;
`;

const AddBtn = styled.button`
  background: rgba(90, 172, 68, 0.7);
  color: white;
  padding: 7px 14px;
  border-radius: 12px;
  font-weight: 600;
  cursor: pointer;
  border: none;
`;

const CancelBtn = styled.button`
  background: transparent;
  color: rgba(255, 255, 255, 0.7);
  font-size: 18px;
  cursor: pointer;
  border: none;
`;