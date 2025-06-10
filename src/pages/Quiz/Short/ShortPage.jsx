import React, { useState, useEffect, useRef } from 'react';
import { Container } from 'react-bootstrap';
import { useLocation, useNavigate } from 'react-router-dom';
import ShortQuiz from '../../../components/Quiz/ShortQuiz';
import { isMobile } from 'react-device-detect';

const ShortPage = () => {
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

    return (
        <Container className="mt-5">
            <h2 className="text-center mb-5 fontW-600">단답형 문제</h2>
            {quizData && (
                <div className="quiz-container">
                    <ShortQuiz quizData={quizData} />
                </div>
            )}
            {isMobile ? (
                <div ref={scriptElement} className='d-flex justify-content-center mb-4'>
                <ins className="kakao_ad_area" style={{ display: "none" }}
                data-ad-unit = "DAN-24yPwur0MNgxUL0k"
                data-ad-width = "320"
                data-ad-height = "100"/>
                </div>
            ) : (
                <div ref={scriptElement} className='d-flex justify-content-center mb-4'>
                <ins
                    className="kakao_ad_area"
                    style={{ display: "none" }}
                    data-ad-unit="DAN-yoiGVtX9oxfYA6N0"
                    data-ad-width="728"
                    data-ad-height="90"
                />
            </div>
            )}

        </Container>
    );
};

export default ShortPage;
