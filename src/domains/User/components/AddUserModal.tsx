import { useId, useState, type SubmitEvent } from 'react';
import styled from '@emotion/styled';
import { useMutation } from '@tanstack/react-query';
import { isAxiosError } from 'axios';
import { Button } from '@/components/Button/Button';
import { FormField } from '@/components/FormField/FormField';
import { Modal } from '@/components/Modal/Modal';
import { Segmented } from '@/components/Segmented/Segmented';
import { TextField } from '@/components/TextField/TextField';
import { roleLabels } from '@/domains/Auth/constants/role';
import { roles, type Role } from '@/domains/Auth/remotes/auth';
import { userMutation } from '@/domains/User/hooks/userMutation';
import type { PostUserParams } from '@/domains/User/remotes/users';
import { colors, fontWeight, space, typography } from '@/styles/tokens';

const roleOptions = roles.map((role) => ({ value: role, label: roleLabels[role] }));

const initialDraft: PostUserParams = { name: '', username: '', role: 'operator', password: '' };

function getErrorMessage(error: unknown) {
  if (!isAxiosError(error)) return '사용자를 추가하지 못했어요. 다시 시도해 주세요.';
  if (!error.response) return '서버에 연결할 수 없어요. 연결 상태를 확인해 주세요.';
  const detail = error.response.data?.detail;
  return typeof detail === 'string' ? detail : '입력한 정보를 다시 확인해 주세요.';
}

interface Props {
  onClose: () => void;
  onAdd: (id: number) => void;
}

export function AddUserModal({ onClose, onAdd }: Props) {
  const formId = useId();
  const [draft, setDraft] = useState(initialDraft);
  const [errorMessage, setErrorMessage] = useState('');
  const createUser = useMutation(userMutation.create());

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage('');
    try {
      const user = await createUser.mutateAsync(draft);
      onAdd(user.id);
      onClose();
    } catch (error) {
      setErrorMessage(getErrorMessage(error));
    }
  };

  return (
    <Modal
      open
      title="사용자 추가"
      onClose={onClose}
      footer={
        <>
          <Button onClick={onClose}>취소</Button>
          <Button variant="primary" type="submit" form={formId} disabled={createUser.isPending}>
            추가
          </Button>
        </>
      }
    >
      <Form id={formId} onSubmit={handleSubmit}>
        <Row>
          <FormField label="이름">
            <TextField
              size="middle"
              required
              maxLength={30}
              placeholder="이름 입력"
              value={draft.name}
              onChange={(event) => setDraft({ ...draft, name: event.target.value })}
            />
          </FormField>
          <FormField label="아이디">
            {/* 백엔드 규칙: 4~20자 영문·숫자·밑줄 */}
            <TextField
              size="middle"
              required
              minLength={4}
              maxLength={20}
              pattern="[A-Za-z0-9_]+"
              autoComplete="off"
              placeholder="영문·숫자"
              value={draft.username}
              onChange={(event) => setDraft({ ...draft, username: event.target.value })}
            />
          </FormField>
        </Row>
        <RoleField>
          <span>역할</span>
          <RoleSegmented
            label="역할"
            value={draft.role}
            options={roleOptions}
            onChange={(role) => setDraft({ ...draft, role })}
          />
        </RoleField>
        <FormField label="첫 비밀번호">
          <TextField
            size="middle"
            required
            type="password"
            autoComplete="new-password"
            value={draft.password}
            onChange={(event) => setDraft({ ...draft, password: event.target.value })}
          />
        </FormField>
        <Help>
          첫 로그인 때 비밀번호를 바꾸도록 안내합니다. 호기 권한은 추가 후 상세에서 지정합니다.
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
const Row = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: ${space[12]}px;
`;
const RoleField = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${space[8]}px;
  > span {
    ${typography.caption};
    font-weight: ${fontWeight.medium};
    color: ${colors.text.secondary};
  }
`;
// 세 역할이 같은 폭으로 나눠 가짐
const RoleSegmented = styled(Segmented<Role>)`
  display: flex;
  gap: ${space[4]}px;
  padding: ${space[4]}px;
  > label {
    flex: 1;
    text-align: center;
  }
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
