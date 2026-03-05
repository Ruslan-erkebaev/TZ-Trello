import styled from 'styled-components';
import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import { login } from '../store/slices/authSlice';
import { useNavigate } from 'react-router-dom';

const LoginContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background-color: #0079bf; 
`;

const FormCard = styled.form`
  background: #ffffff;
  padding: 30px;
  border-radius: 8px;
  box-shadow: 0 10px 25px rgba(0,0,0,0.2);
  width: 100%;
  max-width: 350px;
  display: flex;
  flex-direction: column;
  gap: 15px;
`;

const Input = styled.input`
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
`;

const Button = styled.button`
  background-color: #5aac44;
  color: white;
  border: none;
  padding: 12px;
  border-radius: 4px;
  font-weight: bold;
  cursor: pointer;
  &:hover { background-color: #61bd4f; }
`;

export const LoginPage = () => {
  const { register, handleSubmit } = useForm();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const onSubmit = (data) => {
    if (data.email === 'admin@gmail.com' && data.password === 'admin123') {
      dispatch(login());
      navigate('/board');
    } else {
      alert('Данные неверны!');
    }
  };

  return (
    <LoginContainer>
      <FormCard onSubmit={handleSubmit(onSubmit)}>
        <h2 style={{ textAlign: 'center', marginBottom: '10px' }}>Вход</h2>
        <Input {...register('email')} type="email" placeholder="Email" required />
        <Input {...register('password')} type="password" placeholder="Пароль" required />
        <Button type="submit">Войти</Button>
      </FormCard>
    </LoginContainer>
  );
};