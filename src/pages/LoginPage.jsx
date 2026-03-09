import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import styled, { keyframes } from "styled-components";
import { loginUser, registerUser, clearError } from "../store/slices/authSlice";

export const LoginPage = () => {
  const [isRegister, setIsRegister] = useState(false);
  const { register, handleSubmit, reset } = useForm();
  const { isLoading, error, isAuth } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuth) navigate("/board");
  }, [isAuth, navigate]);

  const onSubmit = (data) => {
    const action = isRegister ? registerUser(data) : loginUser(data);
    dispatch(action);
  };

  const toggleMode = () => {
    setIsRegister(!isRegister);
    dispatch(clearError());
    reset();
  };

  return (
    <Container>
      <FormCard onSubmit={handleSubmit(onSubmit)}>
        <Title>{isRegister ? "Создать аккаунт" : "Вход"}</Title>
        
        {isRegister && <Input {...register("fullName")} placeholder="Имя Фамилия" required />}
        <Input {...register("email")} type="email" placeholder="Email" required />
        <Input {...register("password")} type="password" placeholder="Пароль" required />
        
        {error && <ErrorMessage>{error}</ErrorMessage>}
        
        <SubmitButton type="submit" disabled={isLoading}>
          {isLoading ? "Загрузка..." : isRegister ? "Зарегистрироваться" : "Войти"}
        </SubmitButton>

        <SwitchLink onClick={toggleMode}>
          {isRegister ? "Уже есть аккаунт? Войти" : "Нет аккаунта? Регистрация"}
        </SwitchLink>
      </FormCard>
    </Container>
  );
};

const Container = styled.div`
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(135deg, #1a6fb5 0%, #063a6e 100%);
`;

const FormCard = styled.form`
  background: rgba(255, 255, 255, 0.12);
  backdrop-filter: blur(40px);
  padding: 40px;
  border-radius: 28px;
  width: 360px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  display: flex;
  flex-direction: column;
  gap: 15px;
`;

const Title = styled.h2`
  color: white;
  text-align: center;
  margin: 0 0 10px;
`;

const Input = styled.input`
  padding: 12px;
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  background: rgba(255, 255, 255, 0.1);
  color: white;
  outline: none;
  &:focus { border-color: rgba(255, 255, 255, 0.5); }
`;

const ErrorMessage = styled.div`
  color: #ff8585;
  background: rgba(255, 133, 133, 0.1);
  padding: 10px;
  border-radius: 10px;
  font-size: 13px;
  text-align: center;
  border: 1px solid rgba(255, 133, 133, 0.2);
`;

const SubmitButton = styled.button`
  background: #5aac44;
  color: white;
  padding: 12px;
  border: none;
  border-radius: 12px;
  font-weight: bold;
  cursor: pointer;
  &:disabled { opacity: 0.6; }
`;

const SwitchLink = styled.p`
  color: rgba(255, 255, 255, 0.7);
  text-align: center;
  font-size: 14px;
  cursor: pointer;
  &:hover { text-decoration: underline; color: white; }
`;