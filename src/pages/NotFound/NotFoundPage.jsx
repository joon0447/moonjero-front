import NotFoundImage from "../../assets/images/404.svg";
import { Image } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const NotFoundPage = () => {
    const navigate = useNavigate();

    const handleGoHome = () => {
        navigate('/');
    };

    return (
        <div className="d-flex flex-column justify-content-center align-items-center" style={{ height: "100vh" }}>
            <Image src={NotFoundImage} alt="404" />
            <h3 className="fontW-600 fontS-18">페이지를 찾을 수 없습니다</h3>
            <p className="fontS-12 C-80">죄송합니다. 요청하신 페이지가 존재하지 않거나, 이동되었거나 일시적으로 사용할 수 없습니다.</p>
            <button className="btn btn-primary" onClick={handleGoHome}>홈으로 돌아가기</button>
        </div>
    )
}

export default NotFoundPage;