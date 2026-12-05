import { useState, type SubmitEvent } from 'react';
import styled from '@emotion/styled';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { isAxiosError } from 'axios';
import { useNavigate } from 'react-router';
import { authKeys } from '@/domains/Auth/hooks/authQuery';
import { postLogin } from '@/domains/Auth/remotes/auth';

export function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const login = useMutation({
    mutationFn: postLogin,
    onSuccess: (user) => queryClient.setQueryData(authKeys.me, user),
  });

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage('');

    try {
      await login.mutateAsync({ username, password });
      navigate('/', { replace: true });
    } catch (error) {
      const detail = isAxiosError(error) ? error.response?.data?.detail : null;
      setErrorMessage(typeof detail === 'string' ? detail : '로그인에 실패했습니다.');
    }
  };

  return (
    <Screen>
      <Form onSubmit={handleSubmit}>
        <Title>로그인</Title>

        <Field>
          아이디
          <Input
            name="username"
            autoComplete="username"
            required
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            placeholder="아이디를 입력해주세요"
          />
        </Field>

        <Field>
          비밀번호
          <Input
            name="password"
            type="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="비밀번호를 입력해주세요"
          />
        </Field>

        {errorMessage && <ErrorText role="alert">{errorMessage}</ErrorText>}

        <SubmitButton type="submit" disabled={login.isPending}>
          {login.isPending ? '로그인 중...' : '로그인'}
        </SubmitButton>
      </Form>
    </Screen>
  );
}

const Screen = styled.main`
  min-height: 100%;
  display: grid;
  place-items: center;
  padding: 24px;
`;

const Form = styled.form`
  width: 100%;
  max-width: 400px;
  display: grid;
  gap: 16px;
  padding: 28px;
  border: 1px solid #e0e4e9;
  border-radius: 12px;
  background: white;
`;

const Title = styled.h1`
  margin: 0 0 8px;
  font-size: 22px;
`;

const Field = styled.label`
  display: grid;
  gap: 6px;
  font-size: 14px;
`;

const Input = styled.input`
  height: 44px;
  padding: 0 12px;
  border: 1px solid #d5dae1;
  border-radius: 8px;
  font-size: 16px;
`;

const ErrorText = styled.p`
  margin: 0;
  color: #e5484d;
  font-size: 14px;
`;

const SubmitButton = styled.button`
  height: 48px;
  margin-top: 8px;
  border: 0;
  border-radius: 8px;
  background: #242b34;
  color: white;
  cursor: pointer;

  &:disabled {
    opacity: 0.6;
    cursor: default;
  }
`;
