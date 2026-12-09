import type { ReactNode } from 'react';
import styled from '@emotion/styled';
import { colors, space } from '@/styles/tokens';

export const LAYOUT_MIN_WIDTH = 1280;
export const LAYOUT_MAX_WIDTH = 1920;

interface Props {
  sidebar: ReactNode;
  topBar: ReactNode;
  children: ReactNode;
}

export function AppLayout({ sidebar, topBar, children }: Props) {
  return (
    <Root>
      <SidebarSlot>{sidebar}</SidebarSlot>
      <Main>
        {topBar}
        {children}
      </Main>
    </Root>
  );
}

const Root = styled.div`
  display: flex;
  min-width: ${LAYOUT_MIN_WIDTH}px;
  max-width: ${LAYOUT_MAX_WIDTH}px;
  min-height: 100vh;
  margin-inline: auto;
  background: ${colors.bg.page};
`;
const SidebarSlot = styled.div`
  position: sticky;
  top: 0;
  display: flex;
  height: 100vh;
  overflow-y: auto;
  flex-shrink: 0;
`;
const Main = styled.main`
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: ${space[12]}px;
  padding: ${space[16]}px;
`;
