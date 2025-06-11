import './Footer.css';
import logo from '../../../assets/logo/logo-icon.svg';
import { BsThreadsFill } from "react-icons/bs";
import { isMobile } from 'react-device-detect';

const Footer = () => {
    return (
        <>
            {isMobile ? (
                <footer className="w-100 mt-5">
                <div className="container-fluid py-3 bg-footer d-flex flex-column justify-content-center align-items-center">
                    <img src={logo} alt="logo" className="logo" />
                    <span className="fontS-10 fontW-400 text-white">tkd6822@gmail.com</span>
                    <span className="fontS-10 fontW-400 text-white">© 2025 문제로. All rights reserved.</span>
                    <a href="https://sheer-mimosa-20f.notion.site/1ff58b8d8e6c80d8833af830874fe068" target="_blank" rel="noopener noreferrer" className="text-decoration-none">
                            <span className="fontS-10 fontW-400 text-white">개인정보처리방침</span>
                        </a>
                </div>
                </footer>
            ) : (
                <footer className="w-100 mt-5">
                <div className="container-fluid py-3 bg-footer d-flex justify-content-between align-items-center">
                    <div className="d-flex flex-column justify-content-center align-items-start" style={{ width: '33%' }}>
                        <img src={logo} alt="logo" className="logo" />
                        <span className="fontS-10 fontW-400 text-white">tkd6822@gmail.com</span>
                        <span className="fontS-10 fontW-400 text-white">© 2025 문제로. All rights reserved.</span>
                    </div>
                    <div className="d-flex justify-content-center align-items-center" style={{ width: '33%' }}>
                        <a href="https://sheer-mimosa-20f.notion.site/1ff58b8d8e6c80d8833af830874fe068" target="_blank" rel="noopener noreferrer" className="text-decoration-none">
                            <span className="fontS-10 fontW-400 text-white">개인정보처리방침</span>
                        </a>
                    </div>
                    <div className="d-flex flex-column justify-content-center align-items-end" style={{ width: '33%' }}>
                        {/* <a href="https://www.threads.com/@dev_sangjun1" target="_blank" rel="noopener noreferrer">
                            <button className="border-0 bg-transparent">
                                <BsThreadsFill className="text-white" size={24} />
                            </button>
                        </a> */}
                    </div>
                </div>
            </footer>
            )}
        </>
    );
}

export default Footer;