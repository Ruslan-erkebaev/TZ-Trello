import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import styled, { keyframes } from "styled-components";
import {
  DndContext,
  closestCorners,
  PointerSensor,
  useSensor,
  useSensors,
  DragOverlay,
} from "@dnd-kit/core";
import {
  SortableContext,
  horizontalListSortingStrategy,
} from "@dnd-kit/sortable";
import { logout } from "../store/slices/authSlice";
import { moveCard, reorderLists } from "../store/slices/boardSlice";
import { Column } from "../components/Column";
import { CreateList } from "../components/CreateList";
import { CardModal } from "../components/CardModal";

export const BoardPage = () => {
  const dispatch = useDispatch();
  const lists = useSelector((state) => state.board.lists);
  const [selectedCard, setSelectedCard] = useState(null);
  const [activeItem, setActiveItem] = useState({ card: null, list: null });

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
  );

  const findListByCardId = (id) =>
    lists.find((l) => l.cards.some((c) => c.id === id));

  const handleDragStart = ({ active }) => {
    const type = active.data.current?.type;
    if (type === "card") {
      const list = findListByCardId(active.id);
      setActiveItem({
        card: list?.cards.find((c) => c.id === active.id),
        list: null,
      });
    } else {
      setActiveItem({
        card: null,
        list: lists.find((l) => `list-${l.id}` === active.id),
      });
    }
  };

  const handleDragEnd = ({ active, over }) => {
    setActiveItem({ card: null, list: null });
    if (!over || active.id === over.id) return;

    const type = active.data.current?.type;

    if (type === "list") {
      const oldIndex = lists.findIndex((l) => `list-${l.id}` === active.id);
      const newIndex = lists.findIndex((l) => `list-${l.id}` === over.id);
      dispatch(reorderLists({ fromIndex: oldIndex, toIndex: newIndex }));
    } else {
      const source = findListByCardId(active.id);
      let dest =
        findListByCardId(over.id) ||
        lists.find((l) => `col-${l.id}` === over.id);

      if (source && dest) {
        dispatch(
          moveCard({
            sourceListId: source.id,
            destListId: dest.id,
            cardId: active.id,
          }),
        );
      }
    }
  };

  return (
    <Container>
      <Header>
        <Logo>Trello Clone</Logo>
        <LogoutBtn onClick={() => dispatch(logout())}>Выйти</LogoutBtn>
      </Header>

      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        <SortableContext
          items={lists.map((l) => `list-${l.id}`)}
          strategy={horizontalListSortingStrategy}
        >
          <BoardContent>
            {lists.map((list) => (
              <Column
                key={list.id}
                list={list}
                onCardClick={(card) =>
                  setSelectedCard({ ...card, listId: list.id })
                }
              />
            ))}
            <CreateList />
          </BoardContent>
        </SortableContext>

        <DragOverlay dropAnimation={{ duration: 200, easing: "ease" }}>
          {activeItem.card && (
            <DragCardGhost>{activeItem.card.text}</DragCardGhost>
          )}
          {activeItem.list && (
            <DragListGhost>{activeItem.list.title}</DragListGhost>
          )}
        </DragOverlay>
      </DndContext>

      {selectedCard && (
        <CardModal
          card={selectedCard}
          listId={selectedCard.listId}
          onClose={() => setSelectedCard(null)}
        />
      )}
    </Container>
  );
};

const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(-10px); }
  to { opacity: 1; transform: translateY(0); }
`;

const Container = styled.div`
  height: 100vh;
  background-image: url("https://7themes.su/_ph/27/507274575.jpg");
  background-size: cover;
  background-position: center;
  overflow: hidden;
`;

const Header = styled.header`
  background: rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(30px) saturate(180%);
  border-bottom: 1px solid rgba(255, 255, 255, 0.15);
  padding: 10px 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  animation: ${fadeIn} 0.4s ease both;
`;

const Logo = styled.div`
  font-weight: 800;
  font-size: 1.2rem;
  color: rgba(255, 255, 255, 0.95);
  letter-spacing: 0.4px;
  text-shadow: 0 1px 4px rgba(0, 0, 0, 0.2);
`;

const LogoutBtn = styled.button`
  background: rgba(255, 80, 80, 0.25);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 120, 120, 0.3);
  border-radius: 12px;
  color: white;
  padding: 6px 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  &:hover {
    background: rgba(255, 80, 80, 0.4);
    transform: scale(1.03);
  }
`;

const BoardContent = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 20px;
  overflow-x: auto;
  height: calc(100vh - 55px);

  &::-webkit-scrollbar {
    height: 6px;
  }
  &::-webkit-scrollbar-thumb {
    background: rgba(255, 255, 255, 0.3);
    border-radius: 4px;
  }
`;

const DragCardGhost = styled.div`
  background: rgba(255, 255, 255, 0.3);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.4);
  border-radius: 16px;
  padding: 10px 13px;
  width: 248px;
  color: white;
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.3);
  transform: rotate(3deg);
`;

const DragListGhost = styled.div`
  background: rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(24px);
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 22px;
  width: 272px;
  padding: 12px 16px;
  color: white;
  font-weight: 700;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.3);
  transform: rotate(2deg);
`;
