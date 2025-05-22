import React from 'react';
import KakaoIcon from '../../assets/icons/login/kakao_icon.svg';
import NaverIcon from '../../assets/icons/login/naver.svg';
import GoogleIcon from '../../assets/icons/login/google_icon.svg';
import Logo from '../../assets/logo/logo-icon.svg';
import { kakaoUrl, naverUrl, googleUrl } from '../../function/url';
import './Login.css';


const Login = ({ onClose }) => {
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
        <div className="login-wrapper" onClick={onClose}>
            <div className="login-box" onClick={(e) => e.stopPropagation()}>
                <div className="d-flex justify-content-end">
                    <button 
                        className="btn-close" 
                        onClick={onClose}
                        aria-label="Close"
                    />
                </div>
                <div className="d-flex justify-content-center">
                    <img src={Logo} alt="문제로" style={{ width: '34px', height: '34px' }}/>
                    <h1 className="C-blue fontS-18 fontW-600">문제로</h1>
                </div>
                <p className='C-80 fontS-12 mb-5'>로그인 후 더 많은 기능을 사용해보세요.</p>
                <div className="button-wrapper">
                    <button className="login-button kakao-button" onClick={() => window.location.href = kakaoToken}>
                        <img src={KakaoIcon} alt="카카오 로그인" style={{ width: '24px', height: '24px' }}/>
                        <span className='fontS-12'>카카오로 시작하기</span>
                    </button>
                    <button className="login-button naver-button" onClick={() => window.location.href = naverToken} >
                        <img src={NaverIcon} alt="네이버 로그인" style={{ width: '16px', height: '16px' }}/>
                        <span className='fontS-12'>네이버로 시작하기</span>
                    </button>
                    
                    <button className="login-button google-button" onClick={() => window.location.href = googleToken}>
                        <img src={GoogleIcon} alt="구글 로그인" style={{ width: '24px', height: '24px' }}/>
                        <span className='fontS-12'>구글로 시작하기</span>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Login;
