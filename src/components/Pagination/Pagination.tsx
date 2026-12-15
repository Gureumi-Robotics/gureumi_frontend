import styled from '@emotion/styled';
import { Select } from '@/components/Select/Select';
import {
  colors,
  controlHeight,
  focusRing,
  fontWeight,
  radius,
  space,
  strokeWeight,
  typography,
} from '@/styles/tokens';

const PAGE_BOX_SIZE = controlHeight.sm;

interface Props {
  page: number;
  pageCount: number;
  onPageChange: (page: number) => void;
  pageSize: number;
  pageSizeOptions: readonly number[];
  onPageSizeChange: (pageSize: number) => void;
}

export function Pagination({
  page,
  pageCount,
  onPageChange,
  pageSize,
  pageSizeOptions,
  onPageSizeChange,
}: Props) {
  const pages = Array.from({ length: pageCount }, (_, index) => index + 1);
  return (
    <Root aria-label="페이지">
      <PageBox
        type="button"
        aria-label="이전 페이지"
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
      >
        ‹
      </PageBox>
      {pages.map((value) => (
        <PageBox
          key={value}
          type="button"
          aria-current={value === page ? 'page' : undefined}
          onClick={() => onPageChange(value)}
        >
          {value}
        </PageBox>
      ))}
      <PageBox
        type="button"
        aria-label="다음 페이지"
        disabled={page >= pageCount}
        onClick={() => onPageChange(page + 1)}
      >
        ›
      </PageBox>
      <Select
        size="sm"
        aria-label="페이지당 개수"
        options={pageSizeOptions.map((size) => ({ value: String(size), label: `${size}개씩` }))}
        value={String(pageSize)}
        onChange={(value) => onPageSizeChange(Number(value))}
      />
    </Root>
  );
}

const Root = styled.nav`
  display: flex;
  align-items: center;
  gap: ${space[8]}px;
`;
const PageBox = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: ${PAGE_BOX_SIZE}px;
  height: ${PAGE_BOX_SIZE}px;
  padding: 0;
  border: ${strokeWeight[1]}px solid transparent;
  border-radius: ${radius.sm}px;
  background: ${colors.bg.surface};
  ${typography.bodyMd};
  color: ${colors.text.secondary};
  cursor: pointer;
  &:hover:not(:disabled) {
    background: ${colors.bg.page};
  }
  &[aria-current='page'] {
    border-color: ${colors.brand.primary};
    color: ${colors.brand.primary};
    font-weight: ${fontWeight.medium};
  }
  &:focus-visible {
    ${focusRing};
  }
  &:disabled {
    color: ${colors.text.disabled};
    cursor: not-allowed;
  }
`;
