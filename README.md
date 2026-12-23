# gureumi_frontend

React + Vite + TypeScript / Emotion / TanStack Query + Zustand

## 시작하기

```bash
brew install node
npm install --global pnpm@10.33.4
```

```bash
pnpm install
```

개발 서버를 실행합니다.

```bash
pnpm dev:local
```

| 스크립트               | 설명                         |
| ---------------------- | ---------------------------- |
| `pnpm dev:local`       | 로컬 BE에 연결하는 개발 서버 |
| `pnpm run dev`         | 개발 서버 (.env 필요)        |
| `pnpm run build`       | 타입 체크 + 프로덕션 빌드    |
| `pnpm run typecheck`   | 타입 체크만                  |
| `pnpm run lint`        | ESLint                       |
| `pnpm storybook`       | Storybook 개발 서버 (6006)   |
| `pnpm build-storybook` | Storybook 정적 빌드          |

## 폴더 구조

```
src/
├─ pages/        # 라우터에 연결되는 페이지, 도메인 컴포넌트 조합
├─ components/   # 전체 프로젝트에서 쓰는 공통 컴포넌트
├─ hooks/        # 전체 프로젝트에서 쓰는 공통 Hook
├─ providers/    # QueryClientProvider 등 앱 전역 Provider
├─ styles/       # Emotion 전역 스타일
└─ domains/      # 도메인별 코드
   └─ <Domain>/  # 해당 도메인에서만 쓰는 코드
      ├─ components/
      ├─ hooks/      # React Query 훅
      ├─ remotes/    # 도메인 API 함수
      └─ stores/     # Zustand store
```

- 경로 alias: `@/` → `src/`
- 특정 도메인에서만 쓰는 코드는 `domains/<Domain>/` 아래에 함께 둔다. 기능을 지울 때 폴더 하나를 지우면 끝나야 한다.
- 도메인 폴더 안의 하위 폴더(`containers`, `constants`, `utils` 등)는 코드가 생길 때 만든다.
- 다른 도메인 폴더를 깊은 상대 경로로 import하지 않는다.
- 서버 상태는 TanStack Query, 클라이언트 상태는 Zustand로 관리한다. Zustand store는 책임 단위로 나눈다.

## 폰트

Pretendard v1.3.9의 공식 가변 다이나믹 서브셋을 프로젝트에서 직접 제공한다.
`src/styles/pretendard.css`의 `unicode-range`에 따라 화면에 필요한 서브셋만 요청한다.
폰트 파일은 `public/design-system/fonts/woff2-dynamic-subset/`, 라이선스는 같은 폰트 폴더의 `OFL.txt`에 있다.
기존 `Pretendard` CSS 이름과 타이포그래피 토큰은 유지한다.

- 원본: https://github.com/orioncactus/pretendard/tree/v1.3.9/packages/pretendard/dist/web/variable
