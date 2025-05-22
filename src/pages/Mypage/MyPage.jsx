import { Container } from "react-bootstrap";
import { Card } from "react-bootstrap";
import { useAuth } from "../../context/AuthContext";
import NaverIcon from "../../assets/icons/header-login/naver-icon.svg";
import GoogleIcon from "../../assets/icons/header-login/google-icon.svg";
import KaKaoIcon from "../../assets/icons/header-login/kakao-icon.png";
import "./MyPage.css";
import { useNavigate } from "react-router-dom";

const MyPage = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    return (
        <Container>
            <h2 className="fontW-600 mt-4 mb-4">내 정보</h2>
            {/* 계정 정보 */}
            <span className="fontS-12 fontW-500 mt-2 C-80">내 계정 정보</span>
            <Card className="mt-3 p-3 gap-2 mb-3">
                <div className="d-flex align-items-center">
                    {user.platform === 'naver' && (
                        <div className="d-flex align-items-center">
                            <img src={NaverIcon} alt="naver" className="me-2" style={{ width: '20px', height: '20px' }} />
                            <span className="me-3 C-naver fontW-500">네이버 로그인</span>
                        </div>
                    )}
                    {user.platform === 'google' && (
                        <div className="d-flex align-items-center">
                            <img src={GoogleIcon} alt="google" className="me-2" style={{ width: '20px', height: '20px' }} />
                            <span className="me-3 C-google fontW-500">구글 로그인</span>
                        </div>
                    )}
                    {user.platform === 'kakao' && (
                        <div className="d-flex align-items-center">
                            <img src={KaKaoIcon} alt="kakao" className="me-2" style={{ width: '20px', height: '20px' }} />
                            <span className="me-3 C-kakao fontW-600">카카오 로그인</span>
                        </div>
                    )}
                </div>
                <div className="d-flex flex-column mt-3">
                    <span className="fontS-12 fontW-500 C-80">이메일</span>
                    <span className="fontS-14 fontW-500">{user.email}</span>
                </div>
                <button className="logout-button py-2 px-3 fontS-12 fontW-500" onClick={() => {
                    logout();
                    navigate('/');
                }}>로그아웃</button>
            </Card>
            {/* 구독 정보 */}
            <span className="fontS-12 fontW-500 mt-2 C-80">내 구독 정보</span>
            <Card className="mt-3 p-3 gap-2 mb-3">
            <span className="fontS-12 fontW-500 C-80">준비중입니다..</span>
            </Card>
            {/* 문제 보관함 */}
            <span className="fontS-12 fontW-500 mt-2 C-80">내 문제 보관함</span>
            <Card className="mt-3 p-3 gap-2 mb-3">
            <span className="fontS-12 fontW-500 C-80">준비중입니다..</span>
            </Card>
        </Container>
    )
}

export default MyPage;