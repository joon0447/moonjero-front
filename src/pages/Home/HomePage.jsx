import { Row, Col, Form, Image, Card, Container } from "react-bootstrap";
import './HomePage.css';
import pdfIcon from '../../assets/icons/pdf-icon.png';

const HomePage = () => {
    return (
        <div className="d-flex flex-column align-items-center justify-content-center mt-5">
            <div className="text-center mb-3">
                <h1 className="display-5 fw-bold C-blue">문제로</h1>
                <p className="C-80">PDF 분석으로 시험 문제를 쉽게 만들어보세요.</p>
            </div>
            <div className="border-dashed p-5 d-flex flex-column align-items-center justify-content-center mb-3"> 
                <Image src={pdfIcon} alt="PDF 아이콘" className="mb-3 pdf-icon"/>
                <p className="text-dark fontS-16 fontW-500">PDF 파일을 드래그하거나 클릭하여 업로드하세요.</p>
                <span className="C-80 fontS-12">지원 파일 형식 : PDF</span>
            </div>
            <span className="fontS-18 fontW-600">사용 방법</span>
            <Row className="mt-5">
                <Col md={4} className="d-flex flex-column align-items-center justify-content-center h-100">
                    <div className="d-flex flex-column align-items-center justify-content-center h-100">
                        <span className="number-box mb-3 fontS-14 fontW-400">1</span>
                        <span className="fontS-14 fontW-500">PDF 업로드</span>
                        <span className="fontS-12 C-80">학습 자료 PDF 파일을 업로드합니다.</span>
                    </div>
                </Col>
                <Col md={4} className="d-flex flex-column align-items-center justify-content-center h-100">
                    <div className="d-flex flex-column align-items-center justify-content-center h-100">
                        <span className="number-box mb-3 fontS-14 fontW-400">2</span>
                        <span className="fontS-14 fontW-500">AI 분석</span>
                        <span className="fontS-12 C-80">AI가 내용을 분석하고 핵심 개념을 추출합니다.</span>
                    </div>
                </Col>
                <Col md={4} className="d-flex flex-column align-items-center justify-content-center h-100">
                    <div className="d-flex flex-column align-items-center justify-content-center h-100">
                        <span className="number-box mb-3 fontS-14 fontW-400">3</span>
                        <span className="fontS-14 fontW-500">문제 생성</span>
                        <span className="fontS-12 C-80">다양한 유형의 문제가 자동으로 생성됩니다.</span>
                    </div>
                </Col>
            </Row>
            <div className="mt-5 d-flex flex-column align-items-center justify-content-center">
                <h3>'문제로' 로 학습 효율을 높이세요.</h3>
                <p>PDF 문서에서 시험문제를 자동으로 생성하여 학습 효율을 높이고 시간을 절약해보세요.</p>
            </div>

        </div>
    );
}

export default HomePage;