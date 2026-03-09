import { useState } from "react";
import { useDispatch } from "react-redux";
import styled, { keyframes } from "styled-components";
import { updateCard } from "../store/slices/boardSlice"; 

export const CardModal = ({ card, listId, onClose }) => {
  const [desc, setDesc] = useState(card?.description || "");
  const dispatch = useDispatch();

  if (!card) return null;

  const handleSave = () => {
    dispatch(updateCard({ 
      listId, 
      cardId: card.id, 
      updates: { description: desc } 
    }));
    onClose(); 
  };

  return (
    <Overlay onClick={onClose}>
      <ModalContent onClick={(e) => e.stopPropagation()}>
        <CloseButton onClick={onClose}>✕</CloseButton>
        
        <HeaderSection>
          <Title>{card.text}</Title>
          <Subtitle>в колонке: {listId}</Subtitle>
        </HeaderSection>

        <SectionContainer>
          <SectionTitle>Описание</SectionTitle>
          <DescTextarea 
            value={desc} 
            onChange={(e) => setDesc(e.target.value)} 
            placeholder="Добавьте более подробное описание..."
          />
          
          <ActionRow>
            <SaveBtn onClick={handleSave}>Сохранить</SaveBtn>
            <CancelBtn onClick={onClose}>Отмена</CancelBtn>
            {desc !== (card.description || "") && <InfoText>Есть несохраненные изменения</InfoText>}
          </ActionRow>
        </SectionContainer>
      </ModalContent>
    </Overlay>
  );
};

const modalIn = keyframes`
  from { opacity: 0; transform: translateY(20px) scale(0.95); }
  to { opacity: 1; transform: translateY(0) scale(1); }
`;

const Overlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(8px);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 2000;
`;

const ModalContent = styled.div`
  background: rgba(255, 255, 255, 0.12);
  backdrop-filter: blur(40px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 28px;
  width: 580px;
  padding: 35px;
  position: relative;
  animation: ${modalIn} 0.3s ease-out both;
`;

const HeaderSection = styled.div`
  margin-bottom: 24px;
`;

const Title = styled.h2`
  color: white;
  margin: 0;
  font-size: 22px;
  font-weight: 700;
`;

const Subtitle = styled.p`
  color: rgba(255, 255, 255, 0.5);
  font-size: 14px;
  margin: 6px 0 0;
`;

const SectionContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const SectionTitle = styled.h4`
  color: rgba(255, 255, 255, 0.7);
  font-size: 13px;
  margin: 0;
  text-transform: uppercase;
  letter-spacing: 1.2px;
`;

const DescTextarea = styled.textarea`
  width: 100%;
  min-height: 140px;
  background: rgba(255, 255, 255, 0.07);
  border: 1px solid rgba(255, 255, 255, 0.15);
  border-radius: 16px;
  padding: 16px;
  color: white;
  font-size: 15px;
  line-height: 1.6;
  outline: none;
  resize: none;
  transition: all 0.2s;
  &:focus { 
    border-color: rgba(255, 255, 255, 0.4); 
    background: rgba(255, 255, 255, 0.1); 
  }
`;

const ActionRow = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 10px;
`;

const SaveBtn = styled.button`
  background: #5aac44;
  color: white;
  border: none;
  padding: 10px 22px;
  border-radius: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
  &:hover { background: #61bd4f; transform: translateY(-1px); }
  &:active { transform: translateY(0); }
`;

const CancelBtn = styled.button`
  background: rgba(255, 255, 255, 0.1);
  color: white;
  border: 1px solid rgba(255, 255, 255, 0.1);
  padding: 10px 22px;
  border-radius: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
  &:hover { background: rgba(255, 255, 255, 0.2); }
`;

const InfoText = styled.span`
  color: #ffca28;
  font-size: 12px;
  margin-left: auto;
`;

const CloseButton = styled.button`
  position: absolute;
  top: 25px;
  right: 25px;
  background: transparent;
  border: none;
  color: rgba(255, 255, 255, 0.5);
  font-size: 22px;
  cursor: pointer;
  transition: color 0.2s;
  &:hover { color: white; }
`;