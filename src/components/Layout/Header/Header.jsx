import './Header.css';
import { useNavigate } from 'react-router-dom';
import logo from '../../../assets/logo/home-logo.png';
import { useState } from 'react';
import Login from '../../Login/Login';

const Header = () => {
    const navigate = useNavigate();
    const [showLogin, setShowLogin] = useState(false);

    return (
        <>
            <header className="position-sticky top-0 z-3 w-100 border-bottom bg-light bg-opacity-95 header">
                <div className="container-fluid d-flex align-items-center justify-content-between header px-5 py-3">
                    <span 
                        className="fontS-18 fontW-600 text-white cursor-pointer" 
                        onClick={() => navigate('/')}
                    >
                        <img src={logo} alt="logo" className="logo" />
                    </span>
                    <button
                        className="login-btn fontS-12 fontW-600"
                        onClick={() => setShowLogin(true)}
                    >
                        로그인
                    </button>
                </div>
            </header>
            {showLogin && <Login onClose={() => setShowLogin(false)} />}
        </>
    );
}

export default Header;
