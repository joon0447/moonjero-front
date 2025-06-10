import React, { useEffect, useState, useRef} from 'react';
import { Container, Row, Col, Card, Image, Form } from 'react-bootstrap';
import { useNavigate, useLocation } from 'react-router-dom';
import './ResultPage.css';
import pdfIcon from '../../assets/icons/pdf-icon.png';
import Spinner from "../../assets/spinner.gif";
import { url } from '../../function/url';
import { generateMultiple } from '../../function/generate/multiple';
import { generateDescriptive } from '../../function/generate/descriptive';
import { generateShort } from '../../function/generate/short';
import { generateOx } from '../../function/generate/ox';
import { isMobile } from 'react-device-detect';

const ResultPage = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [fileData, setFileData] = useState(location.state?.fileData || null);
    const [selectedType, setSelectedType] = useState('객관식');
    const [isLoading, setIsLoading] = useState(false);
    const scriptElement = useRef(null);

    useEffect(() => {
        const script = document.createElement('script');
        script.setAttribute('src', 'https://t1.daumcdn.net/kas/static/ba.min.js');
        script.setAttribute('charst', 'utf-8');
        script.setAttribute('async', 'true');
        scriptElement.current?.appendChild(script);
    }, []);

    const questionTypes = [
        { id: 'type-objective', value: '객관식', label: '객관식' },
        { id: 'type-descriptive', value: '서술형', label: '서술형' },
        { id: 'type-ox', value: 'OX', label: 'OX' },
        { id: 'type-short', value: '단답형', label: '단답형' }
    ];

    useEffect(() => {
        // 텍스트 파싱 데이터
        // location.state.fileData
        if (!location.state?.fileData) {
            navigate('/', { replace: true });
        }else{
            setFileData(location.state.fileData);
        }

    }, [location.state, navigate]);

    const handleTypeChange = (e) => {
        setSelectedType(e.target.value);
    };
    
    const generateQuiz = async () => {
        try {
            setIsLoading(true);
            let result;
            switch (selectedType) {
                case '객관식':
                    result = await generateMultiple(fileData.text, fileData);
                    navigate('/quiz/multiple', { state: { quizData: result } });
                    break;
                case '서술형':
                    result = await generateDescriptive(fileData.text, fileData);
                    navigate('/quiz/descriptive', { state: { quizData: result } });
                    break;
                case 'OX':
                    result = await generateOx(fileData.text, fileData);
                    navigate('/quiz/ox', { state: { quizData: result } });
                    break;
                case '단답형':
                    result = await generateShort(fileData.text, fileData);
                    navigate('/quiz/short', { state: { quizData: result } });
                    break;
                default:
                    throw new Error('지원하지 않는 문제 유형입니다.');
            }

            
        } catch (error) {
            alert('문제 생성 중 오류가 발생했습니다.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <>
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
                    <span className="fontS-18 fontW-600 C-white">문제 생성 중...</span>
                </div>
            )}
            <Container className="mt-5">
                <h2 className="text-center mb-2 fontW-600">PDF 분석이 완료되었습니다</h2>
                <p className="text-center mb-4 fontW-400 C-80">아래 절차를 진행해주세요.</p>
                {isMobile ? (
                    <div ref={scriptElement} className='d-flex justify-content-center mb-4'>
                        <ins className="kakao_ad_area" style={{ display: "none" }}
                        data-ad-unit = "DAN-oT5a29WIJGSufJ2i"
                        data-ad-width = "320"
                        data-ad-height = "100"/>
                    </div>
                ) : (
                    <div ref={scriptElement} className='d-flex justify-content-center mb-4'>
                    <ins
                        className="kakao_ad_area"
                        style={{ display: "none" }}
                        data-ad-unit="DAN-sezlJzR0lHBw46hj"
                        data-ad-width="728"
                        data-ad-height="90"
                        />
                </div>
                )}
                <div className="info-card p-4 mb-5">
                    <div className="d-flex align-items-center">
                        <Image src={pdfIcon} alt="PDF 아이콘" className="mb-3 pdf-icon me-3"/>
                        <div className="d-flex flex-column">
                            <h5 className="fontW-600 mb-2">{fileData.fileName}</h5>
                            <span className="fontS-12 C-80">파일 크기 : {(fileData.fileSize / 1024 / 1024).toFixed(2)} MB</span>
                            <span className="fontS-12 C-80">페이지 수 : {fileData.pageCount} 페이지</span>
                        </div>
                    </div>
                </div>
                <div className="problem-card d-flex flex-column justify-content-start p-4">
                    <div className="d-flex flex-column align-items-start w-100">
                        <span className="fontW-600 mb-2 fontS-16">문제 유형 선택</span>
                        <p className="fontS-12 mb-2 C-80">생성하려는 문제 유형을 선택해주세요</p>
                        <p className='fontS-12 mb-2 C-red fontW-500'>* 비로그인으로 사용 시, 문제 생성 기록이 저장되지 않습니다.</p>
                        <Form className='w-100 mt-4'>
                            <div className="d-flex flex-column gap-2">
                                {questionTypes.map((type) => (
                                    <Form.Check
                                        key={type.id}
                                        type="radio"
                                        id={type.id}
                                        name="questionType"
                                        label={type.label}
                                        value={type.value}
                                        checked={selectedType === type.value}
                                        onChange={handleTypeChange}
                                        className="custom-radio"
                                    />
                                ))}
                            </div>
                        </Form>
                    </div>
                    <div className="d-flex justify-content-center mt-4">
                        <button className='btn-blue' type="button" onClick={generateQuiz}>
                            생성하기
                        </button>   
                    </div> 
                </div>
            </Container>
        </>
    );
};

export default ResultPage;
