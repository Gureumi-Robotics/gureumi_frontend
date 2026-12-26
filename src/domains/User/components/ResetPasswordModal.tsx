import { useId, useState, type SubmitEvent } from 'react';
import styled from '@emotion/styled';
import { useMutation } from '@tanstack/react-query';
import { Button } from '@/components/Button/Button';
import { FormField } from '@/components/FormField/FormField';
import { Modal } from '@/components/Modal/Modal';
import { TextField } from '@/components/TextField/TextField';
import { userMutation } from '@/domains/User/hooks/userMutation';
import type { UserDetail } from '@/domains/User/remotes/users';
import { getErrorMessage } from '@/remotes/getErrorMessage';
import { colors, space, typography } from '@/styles/tokens';

interface Props {
  user: Pick<UserDetail, 'id' | 'name'>;
  onClose: () => void;
}

export function ResetPasswordModal({ user, onClose }: Props) {
  const formId = useId();
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const resetPassword = useMutation(userMutation.resetPassword());

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage('');
    try {
      await resetPassword.mutateAsync({ id: user.id, password });
      onClose();
    } catch (error) {
      setErrorMessage(
        getErrorMessage(error, '비밀번호를 초기화하지 못했어요. 다시 시도해 주세요.'),
      );
    }
  };

  return (
    <Modal
      open
      title="비밀번호 초기화"
      onClose={onClose}
      footer={
        <>
          <Button onClick={onClose}>취소</Button>
          <Button variant="primary" type="submit" form={formId} disabled={resetPassword.isPending}>
            초기화
          </Button>
        </>
      }
    >
      <Form id={formId} onSubmit={handleSubmit}>
        <FormField label="임시 비밀번호">
          <TextField
            size="middle"
            required
            type="password"
            autoComplete="new-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
        </FormField>
        <Help>
          {user.name}님은 다음 로그인 때 이 비밀번호로 로그인한 뒤 새 비밀번호로 바꿔야 합니다. 접속
          중이면 로그아웃됩니다.
        </Help>
        {errorMessage && <ErrorMessage role="alert">{errorMessage}</ErrorMessage>}
      </Form>
    </Modal>
  );
}

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: ${space[12]}px;
`;
const Help = styled.p`
  margin: 0;
  ${typography.caption};
  color: ${colors.text.secondary};
`;
const ErrorMessage = styled.p`
  margin: 0;
  ${typography.caption};
  color: ${colors.error.fg};
`;
