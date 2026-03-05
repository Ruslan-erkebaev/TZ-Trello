import { useState } from "react";
import styled from "styled-components";
import { useDispatch } from "react-redux";
import { addList } from "../store/slices/boardSlice";

const CreateWrapper = styled.div`
  background-color: ${(props) =>
    props.isEditing ? "#ebecf0" : "rgba(255, 255, 255, 0.24)"};
  border-radius: 3px;
  width: 272px;
  padding: 4px;
  transition: background 0.2s;
  cursor: pointer;
  &:hover {
    background-color: ${(props) =>
      props.isEditing ? "#ebecf0" : "rgba(255, 255, 255, 0.32)"};
  }
`;

const Input = styled.input`
  width: 100%;
  padding: 8px 12px;
  border: 2px solid #0079bf;
  border-radius: 3px;
  outline: none;
`;

export const CreateList = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState("");
  const dispatch = useDispatch();

  const handleAdd = () => {
    if (title.trim()) {
      dispatch(addList(title));
      setTitle("");
      setIsEditing(false);
    }
  };

  if (!isEditing) {
    return (
      <CreateWrapper onClick={() => setIsEditing(true)}>
        <span style={{ color: "white", fontWeight: "bold" }}>
          + Добавить список
        </span>
      </CreateWrapper>
    );
  }

  return (
    <CreateWrapper isEditing>
      <Input
        autoFocus
        placeholder="Ввести заголовок списка"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <div
        style={{
          marginTop: "8px",
          display: "flex",
          alignItems: "center",
          gap: "8px",
        }}
      >
        <button
          onClick={handleAdd}
          style={{
            background: "#5aac44",
            color: "white",
            border: "none",
            padding: "6px 12px",
            borderRadius: "3px",
            cursor: "pointer",
          }}
        >
          Добавить список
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
    </CreateWrapper>
  );
};
