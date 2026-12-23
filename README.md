# 문제로 웹

강의 자료 PDF를 올리면 AI가 내용을 바탕으로 예상 시험 문제를 만듭니다. 같은 자료로 객관식 문제를 풀고, 서술형으로 바꿔 개념을 직접 설명해 볼 수 있습니다.

[웹에서 시작하기](https://moonjero.vercel.app) | [Android 저장소](https://github.com/joon0447/android-moonjero)

## 사용 방법

1. 홈 화면에 PDF를 끌어다 놓거나 클릭해서 파일을 선택합니다.
2. **문제 생성하기**를 누르면 서버가 PDF에서 텍스트를 추출합니다.
3. 객관식, 단답형, 서술형, OX 중 원하는 유형을 선택합니다.
4. 생성된 문제를 풀고 정답과 해설을 확인합니다.

로그인하면 마이페이지의 **내 문제 보관함**에서 이전에 만든 문제를 다시 열 수 있습니다.

## 로컬 실행

Node.js 22와 npm을 권장합니다.

```bash
git clone https://github.com/joon0447/moonjero-front.git
cd moonjero-front
npm ci
npm run dev
```

터미널에 표시된 주소를 브라우저에서 엽니다. Vite의 기본 주소는 `http://localhost:5173`입니다.

> **PDF를 업로드하기 전에**
> 로컬에서 실행해도 기본 설정에서는 PDF가 배포 서버로 전송됩니다. 로컬 백엔드를 사용하려면 [src/function/url.jsx](src/function/url.jsx)에서 배포용 선언을 주석 처리하고 개발용 선언을 활성화하세요. 개발용 주소는 `http://localhost:3000`입니다.

### 소셜 로그인 설정

저장소 루트에 `.env.local`을 만들고 사용할 서비스의 앱 정보를 입력한 뒤 개발 서버를 다시 시작합니다.

```dotenv
VITE_KAKAO_REST_API_KEY=
VITE_NAVER_CLIENT_ID=
VITE_GOOGLE_CLIENT_ID=
```

각 서비스의 개발자 콘솔에 백엔드 주소와 아래 경로를 합친 리디렉션 URI를 등록합니다. 예를 들어 로컬 카카오 로그인 URI는 `http://localhost:3000/api/oauth/kakao`입니다.

| 서비스 | 리디렉션 경로 |
| --- | --- |
| 카카오 | `/api/oauth/kakao` |
| 네이버 | `/api/oauth/naver` |
| Google | `/api/oauth/google` |

로그인 처리는 백엔드에서 완료합니다. `VITE_` 변수는 브라우저에 노출되므로 클라이언트 시크릿은 넣지 마세요.

### 개발 명령어

| 명령어 | 용도 |
| --- | --- |
| `npm run dev` | 개발 서버 실행 |
| `npm run lint` | ESLint 검사 |
| `npm run build` | 배포용 파일을 `dist/`에 생성 |
| `npm run preview` | 빌드 결과를 로컬에서 확인 |

## 코드 안내

React 19와 Vite 6을 사용합니다. React Router 7로 화면 이동을 관리하고 React Bootstrap으로 UI를 구성합니다.

| 작업 | 관련 코드 |
| --- | --- |
| PDF 업로드와 텍스트 추출 | [홈 화면](src/pages/Home/HomePage.jsx), [텍스트 추출 요청](src/function/parse/parseText.jsx) |
| 문제 유형 선택과 생성 | [유형 선택 화면](src/pages/Result/ResultPage.jsx), [유형별 API 요청](src/function/generate/) |
| 문제 풀이 | [풀이 화면](src/pages/Quiz/), [유형별 컴포넌트](src/components/Quiz/) |
| 로그인과 문제 보관함 | [인증 상태](src/context/AuthContext.jsx), [마이페이지](src/pages/Mypage/MyPage.jsx) |
