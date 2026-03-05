import { useState } from "react";
import styled from "styled-components";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../store/slices/authSlice";
import { Column } from "../components/Column";
import { CreateList } from "../components/CreateList";
import { CardModal } from "../components/CardModal";

const Container = styled.div`
  height: 100vh;
  background-image: url("https://7themes.su/_ph/27/507274575.jpg");
  background-size: cover;
  background-position: center;
  overflow: hidden;
`;

const Header = styled.header`
  background: rgba(0, 0, 0, 0.45);
  padding: 10px 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: white;
`;

const BoardContent = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 20px;
  overflow-x: auto;
  height: calc(100vh - 50px);
`;

export const BoardPage = () => {
  const dispatch = useDispatch();

  const lists = useSelector((state) => state.board.lists);

  const [selectedCard, setSelectedCard] = useState(null);

  return (
    <Container>
      <Header>
        <div style={{ fontWeight: "bold", fontSize: "1.2rem" }}>
          Trello Clone
        </div>
        <button
          onClick={() => dispatch(logout())}
          style={{
            background: "#eb5757",
            color: "white",
            border: "none",
            padding: "5px 15px",
            borderRadius: "3px",
            cursor: "pointer",
          }}
        >
          Выйти
        </button>
      </Header>

      <BoardContent>
        {lists.map((list) => (
          <Column key={list.id} list={list} />
        ))}

        <CreateList />
      </BoardContent>
      {selectedCard && (
        <CardModal card={selectedCard} onClose={() => setSelectedCard(null)} />
      )}
    </Container>
  );
};
