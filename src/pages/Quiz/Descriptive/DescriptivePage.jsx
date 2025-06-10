import React, { useEffect, useState, useRef } from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { useLocation, useNavigate } from 'react-router-dom';
import DescriptiveQuiz from '../../../components/Quiz/DescriptiveQuiz';
import { isMobile } from 'react-device-detect';

const DescriptivePage = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const [quizData, setQuizData] = useState(location.state?.quizData || null);
    const [userAnswers, setUserAnswers] = useState([]);
    const [showResults, setShowResults] = useState(false);
    const scriptElement = useRef(null);

    useEffect(() => {
        const script = document.createElement('script');
        script.setAttribute('src', 'https://t1.daumcdn.net/kas/static/ba.min.js');
        script.setAttribute('charst', 'utf-8');
        script.setAttribute('async', 'true');
        scriptElement.current?.appendChild(script);
    }, []);

    useEffect(() => {   
        if (!location.state?.quizData) {
            navigate('/quiz', { replace: true });
        } else {
            setQuizData(location.state.quizData);
            setUserAnswers(new Array(location.state.quizData.length).fill(''));
        }
    }, [location.state, navigate]);

    return (
        <Container className="mt-5">
            <h2 className="text-center mb-5 fontW-600">서술형 문제</h2>
            {!showResults ? (
                <div>
                    <DescriptiveQuiz quizData={quizData} />
                </div>
            ) : (
                <div>
                    <h3 className="text-center mb-4">답안 제출이 완료되었습니다</h3>
                    <div className="text-center">
                        <Button variant="primary" onClick={() => navigate('/')}>
                            홈으로 돌아가기
                        </Button>
                    </div>
                </div>
            )}
            {isMobile ? (
                <div ref={scriptElement} className='d-flex justify-content-center mb-4'>
                    <ins className="kakao_ad_area" style={{ display: "none" }}
                    data-ad-unit = "DAN-h1LYy2CGxZaVo1L9"
                    data-ad-width = "320"
                    data-ad-height = "100"/>
                </div>
            ) : (
                <div ref={scriptElement} className='d-flex justify-content-center mb-4'>
                <ins
                    className="kakao_ad_area"
                    style={{ display: "none" }}
                    data-ad-unit="DAN-zJghHGwOdZXBE7d8"
                    data-ad-width="728"
                    data-ad-height="90"
                />
            </div>
            )}

        </Container>
    );
};

export default DescriptivePage;
