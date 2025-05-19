import './Header.css';
import { useNavigate } from 'react-router-dom';
import logo from '../../../assets/logo/home-logo.png';

const Header = () => {
    const navigate = useNavigate();

    return (
        <header className="position-sticky top-0 z-3 w-100 border-bottom bg-light bg-opacity-95 header">
            <div className="container-fluid d-flex align-items-center justify-content-between header px-5 py-3">
                <span 
                    className="fontS-18 fontW-600 text-white cursor-pointer" 
                    onClick={() => navigate('/')}
                >
                    <img src={logo} alt="logo" className="logo" />
                </span>
                <button
                    className="login-btn fontS-14 fontW-600"
                    onClick={() => navigate('/login')}
                >
                    로그인
                </button>
            </div>
        </header>
    );
}

export default Header;
