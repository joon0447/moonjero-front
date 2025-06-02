import './LoginPage.css';
import Logo from '../../assets/logo/logo-icon.svg';
import { kakaoUrl, naverUrl, googleUrl } from '../../function/url';
import KakaoIcon from '../../assets/icons/login/kakao_icon.svg';
import NaverIcon from '../../assets/icons/login/naver.svg';
import GoogleIcon from '../../assets/icons/login/google_icon.svg';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import { Card } from 'react-bootstrap';

const LoginPage = () => {
    const navigate = useNavigate();

    useEffect(() => {
        // localStorage에서 토큰 확인
        const token = localStorage.getItem('access_token');
        if (token) {
            navigate('/');
        }
    }, [navigate]);

    // 카카오 로그인
    let KAKAO_REST_API_KEY = import.meta.env.VITE_KAKAO_REST_API_KEY;
    let KAKAO_REDIRECT_URI = kakaoUrl;
    const kakaoToken = `https://kauth.kakao.com/oauth/authorize?response_type=code&client_id=${KAKAO_REST_API_KEY}&redirect_uri=${KAKAO_REDIRECT_URI}`;

    // 네이버 로그인
    let NAVER_CLIENT_ID = import.meta.env.VITE_NAVER_CLIENT_ID;
    let NAVER_REDIRECT_URI = naverUrl;
    const generateState = () => {
        return Math.random().toString(36).substring(2, 15);
    };
    const state = generateState();
    const naverToken = `https://nid.naver.com/oauth2.0/authorize?response_type=code&client_id=${NAVER_CLIENT_ID}&state=${state}&redirect_uri=${NAVER_REDIRECT_URI}`;

    // 구글 로그인
    let GOOGLE_REDIRECT_URI = googleUrl;
    const googleToken = `https://accounts.google.com/o/oauth2/v2/auth?client_id=${import.meta.env.VITE_GOOGLE_CLIENT_ID}&redirect_uri=${GOOGLE_REDIRECT_URI}&response_type=code&scope=email+profile`;

    return (
        <div className="login-container d-flex flex-column justify-content-center align-items-center">
            <Card className='p-5'>
                <div className="d-flex flex-column justify-content-center align-items-center">    
                    <img src={Logo} alt="logo" className="logo" onClick={() => navigate('/')}/>
                    <h2 className='fontS-24 fontW-600 C-blue'>로그인</h2>
                    <span className='fontS-14 fontW-400 C-80'>소셜 계정으로 간편하게 로그인 하세요.</span>
                </div>
                <div className="d-flex flex-column justify-content-center align-items-center gap-3 mt-3">
                    <button className="login-button kakao-button px-5" onClick={() => window.location.href = kakaoToken}>
                            <img src={KakaoIcon} alt="카카오 로그인" style={{ width: '24px', height: '24px' }}/>
                            <span className='fontS-12'>카카오로 시작하기</span>
                    </button>
                    <button className="login-button naver-button px-5" onClick={() => window.location.href = naverToken} >
                        <img src={NaverIcon} alt="네이버 로그인" style={{ width: '16px', height: '16px' }}/>
                        <span className='fontS-12'>네이버로 시작하기</span>
                    </button>
                    <button className="login-button google-button px-5" onClick={() => window.location.href = googleToken}>
                        <img src={GoogleIcon} alt="구글 로그인" style={{ width: '24px', height: '24px' }}/>
                        <span className='fontS-12'>구글로 시작하기</span>
                    </button>
                    <p className='fontS-12 C-80'>로그인 시 <a href="https://sheer-mimosa-20f.notion.site/1ff58b8d8e6c80d8833af830874fe068" target='_blank' rel='noopener noreferrer' className='C-blue'>개인정보처리방침</a>에 동의하는 것으로 간주합니다.</p>
                </div>
            </Card>
            
        </div>
    );
}

export default LoginPage;