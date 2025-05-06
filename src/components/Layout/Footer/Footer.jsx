import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer position-fixed bottom-0 w-100">
            <div className="container-fluid py-3 bg-light d-flex justify-content-between align-items-center">
                <span className="fontS-10 fontW-400 text-black">© 2025 문제로. All rights reserved.</span>
                <span className="fontS-10 fontW-400 text-black">문의 : tkd6822@gmail.com</span>
            </div>
        </footer>
    );
}

export default Footer;