import React from 'react';
import KakaoIcon from '../../assets/icons/login/kakao_icon.svg';
import NaverIcon from '../../assets/icons/login/naver.svg';
import GoogleIcon from '../../assets/icons/login/google_icon.svg';
import Logo from '../../assets/logo/logo-icon.svg';
import './Login.css';

const Login = ({ onClose }) => {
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
                    <button className="login-button kakao-button">
                        <img src={KakaoIcon} alt="카카오 로그인" style={{ width: '24px', height: '24px' }}/>
                        <span className='fontS-12'>카카오로 시작하기</span>
                    </button>
                    <button className="login-button naver-button">
                        <img src={NaverIcon} alt="네이버 로그인" style={{ width: '16px', height: '16px' }}/>
                        <span className='fontS-12'>네이버로 시작하기</span>
                    </button>
                    
                    <button className="login-button google-button">
                        <img src={GoogleIcon} alt="구글 로그인" style={{ width: '24px', height: '24px' }}/>
                        <span className='fontS-12'>구글로 시작하기</span>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Login;
