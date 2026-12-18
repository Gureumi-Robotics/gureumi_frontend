import { useState, type SubmitEvent } from 'react';
import styled from '@emotion/styled';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { isAxiosError } from 'axios';
import { useNavigate } from 'react-router';
import { Button } from '@/components/Button/Button';
import { Checkbox } from '@/components/Checkbox/Checkbox';
import { Icon } from '@/components/Icon/Icon';
import { LAYOUT_MAX_WIDTH, LAYOUT_MIN_WIDTH } from '@/components/Layout/AppLayout';
import { TextField } from '@/components/TextField/TextField';
import { authKeys } from '@/domains/Auth/hooks/authQuery';
import { postLogin } from '@/domains/Auth/remotes/auth';
import { colors, fontWeight, space, typography } from '@/styles/tokens';

const REMEMBERED_USERNAME_KEY = 'gureumi.rememberedUsername';
const NETWORK_ERROR_MESSAGE = '네트워크 연결이 원활하지 않습니다. 잠시 후 다시 시도해 주세요.';

export function LoginPage() {
  const [username, setUsername] = useState(
    () => localStorage.getItem(REMEMBERED_USERNAME_KEY) ?? '',
  );
  const [password, setPassword] = useState('');
  const [rememberId, setRememberId] = useState(
    () => localStorage.getItem(REMEMBERED_USERNAME_KEY) !== null,
  );
  const [showPassword, setShowPassword] = useState(false);
  const [usernameError, setUsernameError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [formError, setFormError] = useState('');

  const navigate = useNavigate();

  const queryClient = useQueryClient();
  const login = useMutation({
    mutationFn: postLogin,
    onSuccess: (user) => queryClient.setQueryData(authKeys.me, user),
  });

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    setUsernameError('');
    setPasswordError('');
    setFormError('');

    let hasFieldError = false;
    if (!username) {
      setUsernameError('아이디를 입력해 주세요.');
      hasFieldError = true;
    }
    if (!password) {
      setPasswordError('비밀번호를 입력해 주세요.');
      hasFieldError = true;
    }
    if (hasFieldError) return;

    try {
      await login.mutateAsync({ username, password });
      if (rememberId) localStorage.setItem(REMEMBERED_USERNAME_KEY, username);
      else localStorage.removeItem(REMEMBERED_USERNAME_KEY);
      navigate('/', { replace: true });
    } catch (error) {
      if (isAxiosError(error) && error.response) {
        if (error.response.status === 401) {
          setFormError('아이디 또는 비밀번호가 올바르지 않습니다. 입력한 정보를 다시 확인해 주세요.');
        } else if (error.response.status === 403) {
          setFormError('로그인 시도 횟수 초과로 계정이 잠금되었습니다. 하단 관리자 문의를 통해 잠금을 해제해 주세요.');
        } else {
          const detail = error.response.data?.detail;
          setFormError(typeof detail === 'string' ? detail : '로그인에 실패했습니다.');
        }
      } else {
        setFormError(NETWORK_ERROR_MESSAGE);
      }
    }
  };

  return (
    <Screen>
      <BrandPanel />
      <FormSection>
        <Form onSubmit={handleSubmit}>
          <Header>
            <Title>로그인</Title>
            <Subtitle>등록된 계정 정보를 입력해 주세요.</Subtitle>
          </Header>

          <InputGroup>
            <TextField
              name="username"
              autoComplete="username"
              placeholder="아이디"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              error={usernameError || Boolean(formError)}
            />
            <TextField
              name="password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              placeholder="비밀번호"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              error={passwordError || Boolean(formError)}
              trailingIcon={
                <PasswordToggle
                  type="button"
                  aria-label={showPassword ? '비밀번호 숨기기' : '비밀번호 보기'}
                  onClick={() => setShowPassword((prev) => !prev)}
                >
                  <Icon name={showPassword ? 'eye' : 'eyeOff'} />
                </PasswordToggle>
              }
            />
            {formError && <FormMessage role="alert">{formError}</FormMessage>}
            <RememberRow>
              <Checkbox checked={rememberId} onChange={setRememberId} aria-label="아이디 저장" />
              아이디 저장
            </RememberRow>
          </InputGroup>

          <ActionGroup>
            <Button type="submit" variant="primary" size="large" loading={login.isPending}>
              로그인
            </Button>
            <HelperRow>
              <span>비밀번호를 분실하셨나요?</span>
              <AdminLink>관리자 문의</AdminLink>
            </HelperRow>
          </ActionGroup>
        </Form>
      </FormSection>
    </Screen>
  );
}

const Screen = styled.main`
  display: flex;
  min-width: ${LAYOUT_MIN_WIDTH}px;
  max-width: ${LAYOUT_MAX_WIDTH}px;
  min-height: 100dvh;
  margin-inline: auto;
  padding: ${space[16]}px;
  background: ${colors.bg.surface};
`;

const BrandPanel = styled.div`
  flex: 1 0 0;
  min-width: 0;
  border-radius: 32px;
  padding: 32px;
  background: center / cover no-repeat url('/images/login-brand-panel.png');
`;

const FormSection = styled.div`
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 140px;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 48px;
  width: 350px;
`;

// 폼 헤더
const Header = styled.div`
  display: grid;
  gap: ${space[12]}px;
`;

// 피그마에서 이 제목만 36px로 지정돼 있고 이 화면에서만 쓰여서 토큰화하지 않고 그대로 둠
const Title = styled.h1`
  margin: 0;
  font-size: 36px;
  line-height: 36px;
  font-weight: ${fontWeight.semibold};
  color: ${colors.text.primary};
`;

const Subtitle = styled.p`
  margin: 0;
  ${typography.bodyMd};
  color: ${colors.text.secondary};
`;

// 입력 영역
const InputGroup = styled.div`
  display: grid;
  gap: ${space[16]}px;
`;

const PasswordToggle = styled.button`
  display: flex;
  flex-shrink: 0;
  padding: 0;
  border: 0;
  background: transparent;
  color: ${colors.text.secondary};
  cursor: pointer;
`;

const RememberRow = styled.label`
  display: flex;
  align-items: center;
  gap: ${space[8]}px;
  ${typography.bodyMd};
  color: ${colors.text.secondary};
  cursor: pointer;
`;

const FormMessage = styled.p`
  margin: 0;
  font-size: 13px;
  line-height: 20px;
  color: ${colors.error.fg};
`;

const ActionGroup = styled.div`
  display: grid;
  gap: 32px;
  justify-items: center;

  & > button {
    width: 100%;
  }
`;

const HelperRow = styled.div`
  display: flex;
  align-items: center;
  gap: ${space[8]}px;
  font-size: 13px;
  font-weight: 500;
  color: ${colors.text.secondary};
`;

const AdminLink = styled.span`
  padding: ${space[6]}px ${space[8]}px;
  ${typography.bodyMd};
  font-weight: 500;
  color: ${colors.brand.primary};
`;
