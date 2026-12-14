import { css, Global } from '@emotion/react';
import { colors, fontFamily, strokeWeight } from './tokens';
import './pretendard.css';

const globalStyles = css`
  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  html,
  body,
  #root {
    height: 100%;
  }

  body {
    margin: 0;
    background: ${colors.bg.page};
    color: ${colors.text.primary};
    font-family: ${fontFamily};
    letter-spacing: 0;
    -webkit-font-smoothing: antialiased;
  }

  button,
  input,
  select,
  textarea {
    font: inherit;
  }

  button:focus-visible,
  a:focus-visible {
    outline: ${strokeWeight[2]}px solid ${colors.brand.primary};
    outline-offset: 3px;
  }
`;

export function GlobalStyle() {
  return <Global styles={globalStyles} />;
}
