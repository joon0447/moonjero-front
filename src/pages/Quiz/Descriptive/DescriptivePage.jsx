import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { useLocation, useNavigate } from 'react-router-dom';
import DescriptiveQuiz from '../../../components/Quiz/DescriptiveQuiz';

const DescriptivePage = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const [quizData, setQuizData] = useState(location.state?.quizData || null);
    const [userAnswers, setUserAnswers] = useState([]);
    const [showResults, setShowResults] = useState(false);

    useEffect(() => {   
        if (!location.state?.quizData) {
            navigate('/quiz', { replace: true });
        } else {
            console.log(location.state.quizData);
            setQuizData(location.state.quizData);
            setUserAnswers(new Array(location.state.quizData.length).fill(''));
        }
    }, [location.state, navigate]);


    return (
        <Container className="mt-5">
            <h2 className="text-center mb-4 fontW-600">서술형 문제</h2>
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
        </Container>
    );
};

export default DescriptivePage;
