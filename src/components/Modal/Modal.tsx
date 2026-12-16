import { useEffect, useId, useRef, type ReactNode } from 'react';
import styled from '@emotion/styled';
import { colors, fontWeight, radius, shadow, space, typography } from '@/styles/tokens';

const MODAL_WIDTH = 440;
// 모달 뒤 화면을 어둡게 가리는 막 (AntD Modal mask와 같은 농도)
const BACKDROP_COLOR = 'rgb(0 0 0 / 45%)';

interface Props {
  open: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
  // 아래 오른쪽 버튼 영역
  footer?: ReactNode;
}

// 브라우저 dialog로 배경 가리기, 포커스 가두기, Esc 닫기를 처리함
export function Modal({ open, title, onClose, children, footer }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <Dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onCancel={(event) => {
        // Esc로 닫힐 때 열림 상태를 쓰는 쪽이 정하도록 기본 닫기를 막음
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        // 바깥 어두운 영역을 누르면 닫힘
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <Content>
        <Title id={titleId}>{title}</Title>
        {children}
        {footer && <Footer>{footer}</Footer>}
      </Content>
    </Dialog>
  );
}

const Dialog = styled.dialog`
  width: ${MODAL_WIDTH}px;
  max-width: calc(100vw - ${space[24] * 2}px);
  padding: 0;
  border: none;
  border-radius: ${radius.lg}px;
  background: ${colors.bg.surface};
  box-shadow: ${shadow.md};
  color: ${colors.text.primary};
  &::backdrop {
    background: ${BACKDROP_COLOR};
  }
`;
const Content = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${space[12]}px;
  padding: ${space[24]}px;
`;
const Title = styled.h2`
  margin: 0;
  ${typography.bodyLg};
  font-weight: ${fontWeight.semibold};
`;
const Footer = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: ${space[8]}px;
`;
