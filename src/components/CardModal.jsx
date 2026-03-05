import styled from "styled-components";

const Overlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.6);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
`;

const ModalContent = styled.div`
  background: #f4f5f7;
  width: 600px;
  padding: 20px;
  border-radius: 8px;
  position: relative;
`;

const CloseButton = styled.button`
  position: absolute;
  top: 10px;
  right: 10px;
  background: none;
  border: none;
  font-size: 20px;
  cursor: pointer;
`;

export const CardModal = ({ card, onClose }) => {
  if (!card) return null;

  return (
    <Overlay onClick={onClose}>
      <ModalContent onClick={(e) => e.stopPropagation()}>
        <CloseButton onClick={onClose}>✕</CloseButton>
        <h2 style={{ marginBottom: "10px" }}>{card.text}</h2>
        <p style={{ color: "#5e6c84" }}>в колонке: (название колонки)</p>

        <div style={{ marginTop: "20px" }}>
          <h4>Описание</h4>
          <textarea
            placeholder="Добавьте более подробное описание..."
            style={{
              width: "100%",
              height: "100px",
              marginTop: "10px",
              padding: "10px",
            }}
          />
        </div>
      </ModalContent>
    </Overlay>
  );
};
