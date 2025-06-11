import './Header.css';
import { useNavigate } from 'react-router-dom';
import logo from '../../../assets/logo/home-logo.png';
import { useState, useEffect, useRef } from 'react';
import Login from '../../Login/Login';
import { useAuth } from '../../../context/AuthContext';
import KaKaoIcon from "../../../assets/icons/header-login/kakao-icon.png";
import GoogleIcon from "../../../assets/icons/header-login/google-icon.svg";
import NaverIcon from "../../../assets/icons/header-login/naver-icon.svg";
import { isMobile } from 'react-device-detect';

const Header = () => {
    const navigate = useNavigate();
    const [showLogin, setShowLogin] = useState(false);
    const [showDropdown, setShowDropdown] = useState(false);
    const { isAuthenticated, user, logout } = useAuth();
    const dropdownRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setShowDropdown(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    return (
        <>
            <header className="position-sticky top-0 z-3 w-100  bg-light bg-opacity-95 header">
                <div className={`container-fluid d-flex align-items-center justify-content-between header ${isMobile ? 'px-1' : 'px-5'} py-3`}>
                    <span 
                        className="fontS-18 fontW-600 text-white cursor-pointer" 
                        onClick={() => navigate('/')}
                    >
                        <img src={logo} alt="logo" className="logo" />
                    </span>
                    <div className='d-flex align-items-center gap-4'>
                        <span className="pointer fontS-12 fontW-500 text-white" onClick={() => navigate('/notice')}>공지사항</span>
                        {isAuthenticated ? (
                            isMobile ? (
                                <div className="position-relative" ref={dropdownRef}>
                                    <div 
                                        className="d-flex align-items-center"
                                        role='button'
                                        onClick={() => setShowDropdown(!showDropdown)}
                                    >
                                        {user.platform === 'kakao' && (
                                            <img src={KaKaoIcon} alt="kakao" className="me-2" style={{ width: '20px', height: '20px' }} />
                                        )}
                                        {user.platform === 'google' && (
                                            <img src={GoogleIcon} alt="google" className="me-2" style={{ width: '20px', height: '20px' }} />
                                        )}
                                        {user.platform === 'naver' && (
                                            <img src={NaverIcon} alt="naver" className="me-2" style={{ width: '20px', height: '20px' }} />
                                        )}
                                    </div>
                                    {showDropdown && (
                                        <div className="dropdown-menu show position-absolute end-0 mt-2">
                                            <button
                                                className="dropdown-item fontS-12 fontW-600"
                                                onClick={() =>{
                                                    navigate('/mypage');
                                                    setShowDropdown(false);
                                                }}
                                            >
                                                내 정보
                                            </button>
                                            <button
                                                className="dropdown-item fontS-12 fontW-600"
                                                onClick={logout}
                                            >
                                                로그아웃
                                            </button>
                                        </div>
                                )}
                            </div>
                            ) : (
                                <div className="position-relative" ref={dropdownRef}>
                                <div 
                                    className="d-flex align-items-center"
                                    role='button'
                                    onClick={() => setShowDropdown(!showDropdown)}
                                >
                                    {user.platform === 'kakao' && (
                                        <img src={KaKaoIcon} alt="kakao" className="me-2" style={{ width: '20px', height: '20px' }} />
                                    )}
                                    {user.platform === 'google' && (
                                        <img src={GoogleIcon} alt="google" className="me-2" style={{ width: '20px', height: '20px' }} />
                                    )}
                                    {user.platform === 'naver' && (
                                        <img src={NaverIcon} alt="naver" className="me-2" style={{ width: '20px', height: '20px' }} />
                                    )}
                                    <span className="fontS-12 fontW-500 me-2">
                                        {user.email}
                                    </span>
                                </div>
                                {showDropdown && (
                                    <div className="dropdown-menu show position-absolute end-0 mt-2">
                                        <button
                                            className="dropdown-item fontS-12 fontW-600"
                                            onClick={() =>{
                                                navigate('/mypage');
                                                setShowDropdown(false);
                                            }}
                                        >
                                            내 정보
                                        </button>
                                        <button
                                            className="dropdown-item fontS-12 fontW-600"
                                            onClick={logout}
                                        >
                                            로그아웃
                                        </button>
                                    </div>
                                )}
                            </div>
                            )
                        ) : (
                            <button
                                className="login-btn fontS-12 fontW-600"
                                onClick={() => navigate('/login')}
                            >
                                로그인
                            </button>
                        )}
                    </div>
                </div>
            </header>
            {showLogin && <Login onClose={() => setShowLogin(false)} />}
        </>
    );
}

export default Header;
