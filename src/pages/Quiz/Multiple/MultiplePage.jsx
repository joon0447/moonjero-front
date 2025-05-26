import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Image } from 'react-bootstrap';
import { useLocation, useNavigate } from 'react-router-dom';
import MultpleQuiz from '../../../components/Quiz/MultipleQuiz';

const MultiplePage = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const [quizData, setQuizData] = useState(location.state?.quizData || null);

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
        </Container>
    );
};

export default MultiplePage;
