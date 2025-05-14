import './Header.css';
import { useNavigate } from 'react-router-dom';
import logo from '../../../assets/logo/home-logo.png';

const Header = () => {
    const navigate = useNavigate();

    return (
        <header className="position-sticky top-0 z-3 w-100 border-bottom bg-light bg-opacity-95 header">
            <div className="container-fluid flex h-24 w-100 items-center justify-between header px-5 py-3">
                <span 
                    className="fontS-18 fontW-600 text-white cursor-pointer" 
                    onClick={() => navigate('/')}
                >
                    <img src={logo} alt="logo" className="logo" />
                </span>
            </div>
        </header>
    );
}

export default Header;
