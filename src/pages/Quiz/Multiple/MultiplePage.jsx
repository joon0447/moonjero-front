import React, { useState, useEffect, useRef } from 'react';
import { Container, Row, Col, Card, Image } from 'react-bootstrap';
import { useLocation, useNavigate } from 'react-router-dom';
import MultpleQuiz from '../../../components/Quiz/MultipleQuiz';

const MultiplePage = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const [quizData, setQuizData] = useState(location.state?.quizData || null);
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
            navigate('/', { replace: true });
        } else {
            setQuizData(location.state.quizData);
        }
    }, [location.state, navigate]);
    console.log(quizData);

    return (
        <Container className="mt-5">
            <h2 className="text-center fontW-600 mb-5">객관식 문제</h2>
            {quizData && (
                <div className="quiz-container">
                    <MultpleQuiz quizData={quizData} />
                </div>
            )}
            <div ref={scriptElement} className='d-flex justify-content-center mb-4'>
                <ins
                    className="kakao_ad_area"
                    style={{ display: "none" }}
                    data-ad-unit="DAN-PqaquU6EF64uVLsw"
                    data-ad-width="728"
                    data-ad-height="90"
                />
            </div>
        </Container>
    );
};

export default MultiplePage;
