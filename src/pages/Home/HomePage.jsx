import { Row, Col, Form, Image, Card, Container, Button } from "react-bootstrap";
import './HomePage.css';
import pdfIcon from '../../assets/icons/pdf-icon.png';
import quizImage from "../../assets/images/home-quiz.svg";
import quizImage2 from "../../assets/images/home-quiz2.svg";
import { useState, useCallback, useEffect, useRef } from 'react';
import { parseText } from '../../function/parse/parseText';
import Spinner from "../../assets/spinner.gif";
import { useNavigate } from 'react-router-dom';
import { RiRobot3Fill } from "react-icons/ri";
import { FaRegNoteSticky } from "react-icons/fa6"
import { IoTimeOutline } from "react-icons/io5";
import { IoClose } from "react-icons/io5";
import { isMobile } from 'react-device-detect';


const HomePage = () => {
    const [isDragging, setIsDragging] = useState(false);
    const [selectedFile, setSelectedFile] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [showNotice, setShowNotice] = useState(true);
    const navigate = useNavigate();
    const scriptElement = useRef(null);

    useEffect(() => {
        const script = document.createElement('script');
        script.setAttribute('src', 'https://t1.daumcdn.net/kas/static/ba.min.js');
        script.setAttribute('charst', 'utf-8');
        script.setAttribute('async', 'true');
        scriptElement.current?.appendChild(script);
    }, []);

    const handleDragOver = useCallback((e) => {
        e.preventDefault();
        setIsDragging(true);
    }, []);

    const handleDragLeave = useCallback((e) => {
        e.preventDefault();
        setIsDragging(false);
    }, []);

    const handleDrop = useCallback((e) => {
        e.preventDefault();
        setIsDragging(false);
        
        const file = e.dataTransfer.files[0];
        if (file && file.type === 'application/pdf') {
            setSelectedFile(file);
        } else {
            alert('PDF 파일만 업로드 가능합니다.');
        }
    }, []);

    // 파일 업로드  
    const handleFileSelect = useCallback((e) => {
        const file = e.target.files[0];
        if (file && file.type === 'application/pdf') {
            setSelectedFile(file);
        } else {
            alert('PDF 파일만 업로드 가능합니다.');
        }
    }, []);

    // 문제 생성하기 버튼 클릭 시 
    const handleGenerateQuestions = useCallback(async (e) => {
        e.stopPropagation();
        if (!selectedFile) return;

        try {
            setIsLoading(true);
            const result = await parseText(selectedFile);
            navigate(`/quiz`, { state: { fileData: result.data } });
        } catch (error) {
            alert(`문제 생성 중 오류가 발생했습니다. 다시 시도해주세요. ${error}`);
        } finally {
            setIsLoading(false);
        }
    }, [selectedFile, navigate]);

    // 개선하기 구글 폼 
    const handleNoticeClick = useCallback(() => {
        window.open('https://docs.google.com/forms/d/e/1FAIpQLSco5Yd3V_onkqmUAmGtyVFEqoi149hllz_LovFCuBeZOn2DUw/viewform?usp=header', '_blank');
    }, []);

    const handleCloseNotice = useCallback((e) => {
        e.stopPropagation();
        setShowNotice(false);
    }, []);

    return (
        <>
            {showNotice && (
                <div 
                    className="notice-bar d-flex align-items-center justify-content-center position-relative"
                    onClick={handleNoticeClick}
                >
                    
                    {!isMobile && (
                        <>
                            <span className={"fontW-500 fontS-14"} style={{ color: 'white' }}>✍️ 더 나은 문제로를 위해 여기를 눌러 설문조사에 참여해주세요!</span>
                            <IoClose 
                                className="position-absolute" 
                                style={{ right: '20px', color: 'white' }}
                                onClick={handleCloseNotice}
                                size={20}
                            />
                        </>
                    )}
                    {isMobile && (
                        <>
                        <span className={"fontW-400 fontS-12 text-center"} style={{ color: 'white' }}>✍️ 더 나은 문제로를 위해 여기를 눌러 <br/>설문조사에 참여해주세요!</span>
                        <IoClose 
                            className="position-absolute" 
                            style={{ right: '20px', bottom: '10px', color: 'white' }}
                            onClick={handleCloseNotice}
                            size={20}
                        />
                        </>
                    )}
                </div>
            )}
            {isLoading && (
                <div 
                    style={{
                        position: 'fixed',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        backgroundColor: 'rgba(0, 0, 0, 0.3)',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                        alignItems: 'center',
                        zIndex: 1000,
                        cursor: 'not-allowed'
                    }}
                >
                    <img src={Spinner} alt="로딩 중..." style={{ width: '100px', height: '100px' }} />
                    <span className="fontS-18 fontW-600 C-white">분석 중...</span>
                </div>
            )}
            {isMobile ? (
                <>
                    <div className="d-flex flex-column align-items-center justify-content-center mt-5">
                        <div className="text-center mb-3 px-4">
                            <h1 className="display-5 fw-bold">PDF를 분석하고 <br/>문제를 만들어 드립니다</h1>
                            <p className="C-80"><span className="C-blue fontW-600">문제로</span>는 AI 기반 학습 도우미입니다. <br/>효율적인 학습을 지금 바로 시작하세요.</p>
                        </div>
                        <div ref={scriptElement} className='d-flex justify-content-center mb-4'>
                            <ins className="kakao_ad_area" style={{display: "none"}}
                            data-ad-unit = "DAN-63lrlJT6q781OeOw"
                            data-ad-width = "320"
                            data-ad-height = "100"/>
                        </div>
                        <div 
                    className={"border-dashed p-1 d-flex flex-column align-items-center justify-content-center mb-3"}
                    onClick={() => document.getElementById('fileInput').click()}
                > 
                    <input
                        type="file"
                        id="fileInput"
                        accept=".pdf"
                        onChange={handleFileSelect}
                        style={{ display: 'none' }}
                    />
                    <Image src={pdfIcon} alt="PDF 아이콘" className="mb-3 pdf-icon"/>
                    <p className="text-dark fontS-12 fontW-600">
                        {selectedFile ? selectedFile.name : '터치하여 PDF 파일 업로드'}
                    </p>
                    {selectedFile && (
                    <Button 
                        variant="primary" 
                        className="mt-3 fontS-14 fontW-500"
                        onClick={handleGenerateQuestions}
                        disabled={isLoading}
                    >
                        {isLoading ? '문제 생성 중...' : '문제 생성하기'}
                    </Button>
                    )}
                    </div>
                    <div className="d-flex flex-column align-items-center justify-content-center mt-5 px-5">
                        <h2 className="fontS-24 fontW-600">시험 준비, 이제 AI와 함께</h2>
                        <p className="fontS-12 fontW-400 C-80">AI로 생성된 예상 시험 문제를 풀며 효율적으로 시험을 준비하세요.</p>
                        <Image 
                            src={quizImage} 
                            alt="PDF 아이콘" 
                            className="mb-3"
                            style={{
                                width: '100%',
                                height: 'auto'
                            }}
                        />
                    </div>
                    <div className="mt-5 justify-content-center align-items-center p-5">
                        <h2 className="fontS-24 fontW-600">빠르게 만드는 시험문제</h2>
                        <p className="fontS-12 fontW-400 C-80">PDF 자료를 업로드하면 AI가 내용을 분석하여
                        시험에 나올만한 다양한 유형의 문제를 생성합니다.
                        시간을 절약하고 효율적인 학습 효과를 경험하세요.</p>
                        <Image src={quizImage2} alt="PDF 아이콘" className="mb-3"
                        style={{
                            width: '100%',
                            maxWidth: '500px',
                            height: 'auto'
                        }}
                        />
                    </div>
                    <div className="d-flex flex-column align-items-center justify-content-center mt-5">
                        <h2 className="fontS-24 fontW-600">이용 방법</h2>
                        <p className="fontS-12 fontW-400 C-80">몇 번의 클릭으로 시험 문제를 생성할 수 있습니다.</p>
                    </div>
                    <div className="d-flex flex-column mt-5 justify-content-center align-items-center px-5">
                        <div className="mb-3">
                            <div className="rounded-circle bg-blue d-flex align-items-center justify-content-center mx-auto" style={{width: '60px', height: '60px'}}>
                                <span className="text-white fontS-16 fontW-500">1</span>
                            </div>
                        </div>
                        <span className="fontS-12 fontW-500">PDF 파일 업로드</span>
                        <p className="fontS-12 C-80">교재, 논문 학습자료 등 PDF 파일을 업로드합니다.</p>
                        <div className="mb-3">
                            <div className="rounded-circle bg-blue d-flex align-items-center justify-content-center mx-auto" style={{width: '60px', height: '60px'}}>
                                <span className="text-white fontS-16 fontW-500">2</span>
                            </div>
                        </div>
                        <span className="fontS-12 fontW-500">PDF 분석</span>
                        <p className="fontS-12 C-80">AI가 파일을 분석하고, 핵심 내용을 추출합니다.</p>
                        <div className="mb-3">
                            <div className="rounded-circle bg-blue d-flex align-items-center justify-content-center mx-auto" style={{width: '60px', height: '60px'}}>
                                <span className="text-white fontS-16 fontW-500">3</span>
                            </div>
                        </div>
                        <span className="fontS-12 fontW-500">문제 유형 선택</span>
                        <p className="fontS-12 C-80">객관식, 단답형, 서술형, OX 유형 중 한가지 유형을 선택합니다.</p>

                        <div className="mb-3">
                            <div className="rounded-circle bg-blue d-flex align-items-center justify-content-center mx-auto" style={{width: '60px', height: '60px'}}>
                                <span className="text-white fontS-16 fontW-500">4</span>
                            </div>
                        </div>
                        <span className="fontS-12 fontW-500">문제 생성</span>
                        <p className="fontS-12 C-80">추출된 내용을 바탕으로 선택한 유형의 문제가 자동으로 생성됩니다.</p>
                        <div className="mb-3">
                            <div className="rounded-circle bg-blue d-flex align-items-center justify-content-center mx-auto" style={{width: '60px', height: '60px'}}>
                                <span className="text-white fontS-16 fontW-500">5</span>
                            </div>
                        </div>
                        <span className="fontS-12 fontW-500">문제 풀이</span>
                        <p className="fontS-12 C-80">생성된 문제를 풀고, 정답과 해설을 확인합니다.</p>
                    </div>
                    <div className="d-flex flex-column align-items-center justify-content-center mt-5 px-5">
                        <h2 className="fontS-24 fontW-600 mt-5">주요 기능</h2>
                        <p className="fontS-12 fontW-400 C-80">문제로는 AI를 활용하여 PDF 문서를 분석하고 다양한 유형의 시험문제를 자동으로 생성합니다.</p>
                        <Row className="d-flex align-items-center justify-content-center p-5">
                            <Col md={4}>
                                <div
                                    className="bg-white rounded-4 p-4 feature-card mb-4">
                                    <div className="d-flex align-items-center justify-content-center mb-3 rounded-circle bg-grey icon-box">
                                        <RiRobot3Fill className="text-blue feature-icon" size={32} />
                                    </div>
                                    <div className="fontS-16 fontW-600 mb-2" style={{color: "#222"}}>
                                        AI 문서 분석
                                    </div>
                                    <div className="fontS-12 fontW-400 C-80">
                                        AI가 PDF 문의 내용을 분석하여 중요 개념과 핵심 내용을 추출합니다.
                                    </div>
                                </div>
                            </Col>
                            <Col md={4}>
                                <div
                                    className="bg-white rounded-4 p-4 feature-card mb-4">
                                    <div className="d-flex align-items-center justify-content-center mb-3 rounded-circle bg-grey icon-box">
                                        <FaRegNoteSticky className="text-blue feature-icon" size={32} />
                                    </div>
                                    <div className="fontS-16 fontW-600 mb-2" style={{color: "#222"}}>
                                        다양한 문제 유형
                                    </div>
                                    <div className="fontS-12 fontW-400 C-80">
                                        객관식, 단답형, 서술형, OX 등 다양한 유형의 문제를 생성합니다.
                                    </div>
                                </div>
                            </Col>
                            <Col md={4}>
                                <div
                                    className="bg-white rounded-4 p-4 feature-card mb-4">
                                    <div className="d-flex align-items-center justify-content-center mb-3 rounded-circle bg-grey icon-box">
                                        <IoTimeOutline  className="text-blue feature-icon" size={32} />
                                    </div>
                                    <div className="fontS-16 fontW-600 mb-2" style={{color: "#222"}}>
                                        시간 절약
                                    </div>
                                    <div className="fontS-12 fontW-400 C-80">
                                        수동으로 문제를 만드는 시간을 절약하고 몇 초만에 수십개의 문제를 생성합니다.
                                    </div>
                                </div>
                            </Col>
                        </Row>
                    </div>
                    <div className="d-flex flex-column align-items-center justify-content-center mt-5 mb-5">
                        <h2 className="fontS-24 fontW-600">지금 바로 시작하세요</h2>
                        <p className="fontS-12 fontW-400 C-80">빠르게 생성되는 시험 문제를 지금 바로 만나보세요.</p>
                        <button
                            className="fontS-18 fontW-600 start-btn"
                            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                        >
                            무료로 시작하기
                        </button>
                    </div>
                    <div ref={scriptElement} className='d-flex justify-content-center mb-4'>
                        <ins className="kakao_ad_area" style={{display: "none"}}
                        data-ad-unit = "DAN-c4yx87tTyWBxmnqA"
                        data-ad-width = "320"
                        data-ad-height = "100"/>
                    </div>
                </div>
                </> 
            ) : (
                <>
                <div className="d-flex flex-column align-items-center justify-content-center mt-5">
                <div className="text-center mb-3 px-4">
                    <h1 className="display-5 fw-bold">PDF를 분석하고 문제를 만들어 드립니다</h1>
                    <p className="C-80"><span className="C-blue fontW-600">문제로</span>는 AI 기반 학습 도우미입니다. 효율적인 학습을 지금 바로 시작하세요.</p>
                </div>
                <div ref={scriptElement} className='d-flex justify-content-center mb-4'>
                    <ins
                        className="kakao_ad_area"
                        style={{ display: "none" }}
                        data-ad-unit="DAN-aSizef3gff6jc0W3"
                        data-ad-width="728"
                        data-ad-height="90"
                        />
                </div>
                <div 
                    className={`border-dashed p-5 d-flex flex-column align-items-center justify-content-center mb-3 ${isDragging ? 'dragging' : ''}`}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    onClick={() => document.getElementById('fileInput').click()}
                > 
                    <input
                        type="file"
                        id="fileInput"
                        accept=".pdf"
                        onChange={handleFileSelect}
                        style={{ display: 'none' }}
                    />
                    <Image src={pdfIcon} alt="PDF 아이콘" className="mb-3 pdf-icon"/>
                    <p className="text-dark fontS-16 fontW-600">
                        {selectedFile ? selectedFile.name : 'PDF 파일을 드래그하거나 클릭하여 업로드하세요.'}
                    </p>
                    {selectedFile && (
                    <Button 
                        variant="primary" 
                        className="mt-3 fontS-14 fontW-500"
                        onClick={handleGenerateQuestions}
                        disabled={isLoading}
                    >
                        {isLoading ? '문제 생성 중...' : '문제 생성하기'}
                    </Button>
                    )}
                </div>
            </div>
            <div className="d-flex flex-column align-items-center justify-content-center mt-5 px-5">
                <h2 className="fontS-24 fontW-600">시험 준비, 이제 AI와 함께</h2>
                <p className="fontS-12 fontW-400 C-80">AI로 생성된 예상 시험 문제를 풀며 효율적으로 시험을 준비하세요.</p>
                <Image 
                    src={quizImage} 
                    alt="PDF 아이콘" 
                    className="mb-3"
                    style={{
                        width: '100%',
                        maxWidth: '800px',
                        height: 'auto'
                    }}
                />
            </div>
            <Row className="mt-5 justify-content-center">
                <Col md={3}></Col>
                <Col md={3} className="px-5">
                    <h2 className="fontS-24 fontW-600">빠르게 만드는 시험문제</h2>
                    <p className="fontS-12 fontW-400 C-80">PDF 자료를 업로드하면 AI가 내용을 분석하여<br/>
                    시험에 나올만한 다양한 유형의 문제를 생성합니다.<br/>
                    시간을 절약하고 효율적인 학습 효과를 경험하세요.</p>
                </Col>
                <Col md={6}>
                    <Image src={quizImage2} alt="PDF 아이콘" className="mb-3"
                    style={{
                        width: '100%',
                        maxWidth: '500px',
                        height: 'auto'
                    }}
                    />
                </Col>
            </Row>
            <div className="d-flex flex-column align-items-center justify-content-center mt-5">
                <h2 className="fontS-24 fontW-600">이용 방법</h2>
                <p className="fontS-12 fontW-400 C-80">몇 번의 클릭으로 시험 문제를 생성할 수 있습니다.</p>
            </div>
            <Row className="mt-5 justify-content-center">
                <Col md={2} className="text-center">
                    <div className="mb-3">
                        <div className="rounded-circle bg-blue d-flex align-items-center justify-content-center mx-auto" style={{width: '60px', height: '60px'}}>
                            <span className="text-white fontS-16 fontW-500">1</span>
                        </div>
                    </div>
                    <span className="fontS-12 fontW-500">PDF 파일 업로드</span>
                    <p className="fontS-12 C-80">교재, 논문 학습자료 등 PDF 파일을 업로드합니다.</p>
                </Col>
                <Col md={2} className="text-center">
                    <div className="mb-3">
                        <div className="rounded-circle bg-blue d-flex align-items-center justify-content-center mx-auto" style={{width: '60px', height: '60px'}}>
                            <span className="text-white fontS-16 fontW-500">2</span>
                        </div>
                    </div>
                    <span className="fontS-12 fontW-500">PDF 분석</span>
                    <p className="fontS-12 C-80">AI가 파일을 분석하고, 핵심 내용을 추출합니다.</p>
                </Col>
                <Col md={2} className="text-center">
                    <div className="mb-3">
                        <div className="rounded-circle bg-blue d-flex align-items-center justify-content-center mx-auto" style={{width: '60px', height: '60px'}}>
                            <span className="text-white fontS-16 fontW-500">3</span>
                        </div>
                    </div>
                    <span className="fontS-12 fontW-500">문제 유형 선택</span>
                    <p className="fontS-12 C-80">객관식, 단답형, 서술형, OX 유형 중 한가지 유형을 선택합니다.</p>
                </Col>
                <Col md={2} className="text-center">
                    <div className="mb-3">
                        <div className="rounded-circle bg-blue d-flex align-items-center justify-content-center mx-auto" style={{width: '60px', height: '60px'}}>
                            <span className="text-white fontS-16 fontW-500">4</span>
                        </div>
                    </div>
                    <span className="fontS-12 fontW-500">문제 생성</span>
                    <p className="fontS-12 C-80">추출된 내용을 바탕으로 선택한 유형의 문제가 자동으로 생성됩니다.</p>
                </Col>
                <Col md={2} className="text-center">
                    <div className="mb-3">
                        <div className="rounded-circle bg-blue d-flex align-items-center justify-content-center mx-auto" style={{width: '60px', height: '60px'}}>
                            <span className="text-white fontS-16 fontW-500">5</span>
                        </div>
                    </div>
                    <span className="fontS-12 fontW-500">문제 풀이</span>
                    <p className="fontS-12 C-80">생성된 문제를 풀고, 정답과 해설을 확인합니다.</p>
                </Col>
            </Row>
            <div className="d-flex flex-column align-items-center justify-content-center mt-5 px-5">
                <h2 className="fontS-24 fontW-600 mt-5">주요 기능</h2>
                <p className="fontS-12 fontW-400 C-80">문제로는 AI를 활용하여 PDF 문서를 분석하고 다양한 유형의 시험문제를 자동으로 생성합니다.</p>
                <Row className="d-flex align-items-center justify-content-center p-5">
                    <Col md={4}>
                        <div
                            className="bg-white rounded-4 p-4 feature-card mb-4">
                            <div className="d-flex align-items-center justify-content-center mb-3 rounded-circle bg-grey icon-box">
                                <RiRobot3Fill className="text-blue feature-icon" size={32} />
                            </div>
                            <div className="fontS-16 fontW-600 mb-2" style={{color: "#222"}}>
                                AI 문서 분석
                            </div>
                            <div className="fontS-12 fontW-400 C-80">
                                AI가 PDF 문의 내용을 분석하여 중요 개념과 핵심 내용을 추출합니다.
                            </div>
                        </div>
                    </Col>
                    <Col md={4}>
                        <div
                            className="bg-white rounded-4 p-4 feature-card mb-4">
                            <div className="d-flex align-items-center justify-content-center mb-3 rounded-circle bg-grey icon-box">
                                <FaRegNoteSticky className="text-blue feature-icon" size={32} />
                            </div>
                            <div className="fontS-16 fontW-600 mb-2" style={{color: "#222"}}>
                                다양한 문제 유형
                            </div>
                            <div className="fontS-12 fontW-400 C-80">
                                객관식, 단답형, 서술형, OX 등 다양한 유형의 문제를 생성합니다.
                            </div>
                        </div>
                    </Col>
                    <Col md={4}>
                        <div
                            className="bg-white rounded-4 p-4 feature-card mb-4">
                            <div className="d-flex align-items-center justify-content-center mb-3 rounded-circle bg-grey icon-box">
                                <IoTimeOutline  className="text-blue feature-icon" size={32} />
                            </div>
                            <div className="fontS-16 fontW-600 mb-2" style={{color: "#222"}}>
                                시간 절약
                            </div>
                            <div className="fontS-12 fontW-400 C-80">
                                수동으로 문제를 만드는 시간을 절약하고 몇 초만에 수십개의 문제를 생성합니다.
                            </div>
                        </div>
                    </Col>
                </Row>
            </div>
            <div className="d-flex flex-column align-items-center justify-content-center mt-5 mb-5">
                <h2 className="fontS-24 fontW-600">지금 바로 시작하세요</h2>
                <p className="fontS-12 fontW-400 C-80">빠르게 생성되는 시험 문제를 지금 바로 만나보세요.</p>
                <button
                    className="fontS-18 fontW-600 start-btn"
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                >
                    무료로 시작하기
                </button>
            </div>
            <div ref={scriptElement} className='d-flex justify-content-center'>
                    <ins
                        className="kakao_ad_area"
                        style={{ display: "none" }}
                        data-ad-unit="DAN-EVaa1R0pyKlR0QMY"
                        data-ad-width="728"
                        data-ad-height="90"
                        />
                </div>
                </>
            )}
            
        </>
    );
}

export default HomePage;