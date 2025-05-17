import './Footer.css';
import logo from '../../../assets/logo/logo-icon.svg';
import { BsThreadsFill } from "react-icons/bs";

const Footer = () => {
    return (
        <footer className="w-100 mt-5">
            <div className="container-fluid py-3 bg-footer d-flex justify-content-between align-items-center">
                <div className="d-flex flex-column justify-content-center align-items-start">
                    <img src={logo} alt="logo" className="logo" />
                    <span className="fontS-10 fontW-400 text-white">tkd6822@gmail.com</span>
                    <span className="fontS-10 fontW-400 text-white">© 2025 문제로. All rights reserved.</span>
                </div>
                <div className="d-flex flex-column justify-content-center align-items-end">
                    <a href="https://www.threads.com/@dev_sangjun1" target="_blank" rel="noopener noreferrer">
                        <button className="border-0 bg-transparent">
                            <BsThreadsFill className="text-white" size={24} />
                        </button>
                    </a>
                </div>
            </div>
        </footer>
    );
}

export default Footer;