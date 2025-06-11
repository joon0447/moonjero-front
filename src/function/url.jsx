// 배포용
// export const url = 'https://moonjero-vercel-backend.vercel.app', header = {"Content-Type" : "application/json"}
// 개발용
export const url = 'http://localhost:3000', header = {"Content-Type" : "application/json"}


// 카카오 로그인
export const kakaoUrl = `${url}/api/oauth/kakao`;

//네이버 로그인
export const naverUrl = `${url}/api/oauth/naver`;

//구글 로그인
export const googleUrl = `${url}/api/oauth/google`;
